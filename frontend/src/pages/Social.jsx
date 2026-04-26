import React, { useState, useEffect } from 'react';
import {
  MessageSquare, Users, Trophy, Search,
  Send, Hash, Plus, ArrowUpCircle, CheckCircle2,
  Filter, Sparkles, User, Clock, Bookmark
} from 'lucide-react';
import { socialService, aiService } from '../services/api';
import io from 'socket.io-client';

const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000');

const Social = () => {
  const [activeTab, setActiveTab] = useState('community'); // community, chat, leaderboard
  const [questions, setQuestions] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAskModal, setShowAskModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [newQuestion, setNewQuestion] = useState({ title: '', content: '', subject_id: '' });
  const [answers, setAnswers] = useState([]);
  const [newAnswer, setNewAnswer] = useState('');

  useEffect(() => {
    if (activeTab === 'community') {
      fetchQuestions();
    } else if (activeTab === 'leaderboard') {
      fetchLeaderboard();
    } else if (activeTab === 'chat') {
        socket.emit('join_group', 'global');
    }
  }, [activeTab]);

  useEffect(() => {
    socket.on('receive_message', (msg) => {
        setMessages(prev => [...prev, msg]);
    });
    return () => socket.off('receive_message');
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await socialService.getQuestions();
      setQuestions(res.data);
    } catch (err) {
      console.error('Failed to fetch questions', err);
    }
  };

  const fetchAnswers = async (qId) => {
      try {
          const res = await socialService.getAnswers(qId);
          setAnswers(res.data);
      } catch (err) {
          console.error('Failed to fetch answers', err);
      }
  };

  const handleCreateQuestion = async (e) => {
      e.preventDefault();
      try {
          await socialService.addQuestion(newQuestion);
          setShowAskModal(false);
          setNewQuestion({ title: '', content: '', subject_id: '' });
          fetchQuestions();
      } catch (err) {
          console.error('Failed to create question', err);
      }
  };

  const handlePostAnswer = async (e) => {
      e.preventDefault();
      if (!newAnswer.trim()) return;
      try {
          await socialService.addAnswer(selectedQuestion.id, { content: newAnswer });
          setNewAnswer('');
          fetchAnswers(selectedQuestion.id);
          fetchLeaderboard(); // Update points
      } catch (err) {
          console.error('Failed to post answer', err);
      }
  };

  const fetchLeaderboard = async () => {
    try {
      const res = await socialService.getLeaderboard();
      setLeaderboard(res.data);
    } catch (err) {
      console.error('Failed to fetch leaderboard', err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    if (newMessage.startsWith('/ai ')) {
        const topic = newMessage.replace('/ai ', '');
        setMessages(prev => [...prev, { text: newMessage, sender: 'You', type: 'user' }]);
        setNewMessage('');
        try {
            const res = await aiService.getHelp(topic);
            setMessages(prev => [...prev, { text: res.data.explanation, sender: 'AI Assistant', type: 'ai' }]);
        } catch (err) {
            console.error('AI call failed', err);
        }
    } else {
        const msgData = { group_id: 'global', text: newMessage, sender: 'You' };
        socket.emit('send_message', msgData);
        setNewMessage('');
    }
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex gap-6">
      {/* Sidebar Nav */}
      <div className="w-20 lg:w-64 flex flex-col gap-2">
        <button
          onClick={() => setActiveTab('community')}
          className={`flex items-center gap-4 p-4 rounded-2xl transition-all font-bold ${activeTab === 'community' ? 'bg-primary-600 text-white shadow-lg shadow-primary-100' : 'text-slate-500 hover:bg-slate-100'}`}
        >
          <MessageSquare size={24} />
          <span className="hidden lg:block">Q&A Community</span>
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex items-center gap-4 p-4 rounded-2xl transition-all font-bold ${activeTab === 'chat' ? 'bg-primary-600 text-white shadow-lg shadow-primary-100' : 'text-slate-500 hover:bg-slate-100'}`}
        >
          <Users size={24} />
          <span className="hidden lg:block">Study Groups</span>
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex items-center gap-4 p-4 rounded-2xl transition-all font-bold ${activeTab === 'leaderboard' ? 'bg-primary-600 text-white shadow-lg shadow-primary-100' : 'text-slate-500 hover:bg-slate-100'}`}
        >
          <Trophy size={24} />
          <span className="hidden lg:block">Leaderboard</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        {activeTab === 'community' && (
          <div className="flex flex-col h-full">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white">
              <div className="relative w-1/2">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search questions or topics..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-500/20 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button
                onClick={() => setShowAskModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-100"
              >
                <Plus size={20} /> Ask Question
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
              {selectedQuestion ? (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                      <button onClick={() => { setSelectedQuestion(null); setAnswers([]); }} className="flex items-center gap-2 text-slate-400 hover:text-primary-600 font-bold mb-6 transition-colors">
                          <ArrowUpCircle size={20} className="-rotate-90" /> Back to all questions
                      </button>
                      <div className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 mb-8">
                          <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-400 shadow-sm border border-slate-100">
                                    <User size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">{selectedQuestion.title}</h2>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{selectedQuestion.username} • {new Date(selectedQuestion.created_at).toLocaleString()}</p>
                                </div>
                          </div>
                          <p className="text-slate-700 leading-relaxed text-lg mb-6">{selectedQuestion.content}</p>
                          <div className="flex gap-2">
                              <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-lg text-xs font-black uppercase tracking-widest">{selectedQuestion.subject_name || 'General'}</span>
                          </div>
                      </div>

                      <div className="space-y-6">
                          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                              <MessageSquare size={24} className="text-primary-600" /> Answers ({answers.length})
                          </h3>
                          <div className="flex flex-col gap-4">
                              {answers.map(ans => (
                                  <div key={ans.id} className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm">
                                      <div className="flex justify-between items-start mb-4">
                                          <div className="flex items-center gap-2">
                                              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                                                  {ans.username.charAt(0).toUpperCase()}
                                              </div>
                                              <span className="text-sm font-bold text-slate-900">{ans.username}</span>
                                          </div>
                                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(ans.created_at).toLocaleDateString()}</span>
                                      </div>
                                      <p className="text-slate-600 text-sm leading-relaxed">{ans.content}</p>
                                  </div>
                              ))}
                          </div>

                          <form onSubmit={handlePostAnswer} className="mt-8 p-6 bg-white border-2 border-primary-100 rounded-3xl flex flex-col gap-4">
                              <textarea
                                placeholder="Write your helpful answer here..."
                                className="w-full bg-transparent border-none focus:ring-0 text-sm min-h-[100px] resize-none"
                                value={newAnswer}
                                onChange={(e) => setNewAnswer(e.target.value)}
                              ></textarea>
                              <div className="flex justify-end">
                                  <button type="submit" className="px-8 py-3 bg-primary-600 text-white rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-100">
                                      Post Answer
                                  </button>
                              </div>
                          </form>
                      </div>
                  </div>
              ) : (
                questions.map((q) => (
                    <div
                        key={q.id}
                        onClick={() => { setSelectedQuestion(q); fetchAnswers(q.id); }}
                        className="p-6 rounded-3xl border border-slate-100 hover:border-primary-100 hover:bg-primary-50/30 transition-all group cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                            <User size={20} />
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{q.title}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{q.username} • {new Date(q.created_at).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${q.status === 'open' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'}`}>
                          {q.status}
                        </span>
                      </div>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">{q.content}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        <div className="flex gap-4">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                            <MessageSquare size={14} className="text-slate-400" /> View Answers
                          </div>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                            <ArrowUpCircle size={14} className="text-slate-400" /> Upvote
                          </div>
                        </div>
                        <span className="text-[10px] font-black text-primary-600 bg-primary-50 px-2 py-1 rounded tracking-widest uppercase">{q.subject_name || 'General'}</span>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        )}

        {/* Ask Question Modal */}
        {showAskModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
                <div className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl animate-in zoom-in-95 duration-200">
                    <form onSubmit={handleCreateQuestion} className="p-10 flex flex-col gap-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Ask the Community</h2>
                            <button type="button" onClick={() => setShowAskModal(false)} className="text-slate-400 hover:text-slate-600">
                                <Plus size={24} className="rotate-45" />
                            </button>
                        </div>
                        <input
                            type="text"
                            placeholder="What is your question about?"
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-900 focus:ring-2 focus:ring-primary-500/20"
                            required
                            value={newQuestion.title}
                            onChange={(e) => setNewQuestion({...newQuestion, title: e.target.value})}
                        />
                        <textarea
                            placeholder="Provide more context or details..."
                            className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl text-slate-700 min-h-[150px] focus:ring-2 focus:ring-primary-500/20"
                            required
                            value={newQuestion.content}
                            onChange={(e) => setNewQuestion({...newQuestion, content: e.target.value})}
                        ></textarea>
                        <button type="submit" className="w-full py-4 bg-primary-600 text-white rounded-2xl font-black text-lg hover:bg-primary-700 transition-all shadow-xl shadow-primary-100">
                            Post Question
                        </button>
                    </form>
                </div>
            </div>
        )}

        {activeTab === 'chat' && (
          <div className="flex flex-col h-full bg-slate-50">
             <div className="p-6 bg-white border-b border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600">
                        <Hash size={24} />
                    </div>
                    <div>
                        <h3 className="font-black text-slate-900 tracking-tight">Global Study Group</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">1,204 Students Online</p>
                    </div>
                </div>
                <button className="p-3 text-slate-400 hover:bg-slate-50 rounded-xl">
                    <Filter size={20} />
                </button>
             </div>

             <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex flex-col ${msg.sender === 'You' ? 'items-end' : 'items-start'}`}>
                        <div className={`max-w-[70%] p-4 rounded-2xl shadow-sm text-sm ${
                            msg.type === 'ai' ? 'bg-purple-600 text-white' :
                            msg.sender === 'You' ? 'bg-primary-600 text-white' : 'bg-white text-slate-700'
                        }`}>
                            {msg.type === 'ai' && <div className="flex items-center gap-2 mb-2 font-black text-[10px] uppercase tracking-widest opacity-80"><Sparkles size={12}/> AI Insight</div>}
                            <p className="leading-relaxed">{msg.text}</p>
                        </div>
                        <span className="mt-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{msg.sender}</span>
                    </div>
                ))}
             </div>

             <div className="p-6 bg-white border-t border-slate-100">
                <form onSubmit={handleSendMessage} className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Type a message or use /ai to ask the assistant..."
                        className="flex-1 px-6 py-4 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary-500/20 transition-all"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <button type="submit" className="p-4 bg-primary-600 text-white rounded-2xl hover:bg-primary-700 shadow-lg shadow-primary-100 transition-all">
                        <Send size={24} />
                    </button>
                </form>
             </div>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div className="flex flex-col h-full">
            <div className="p-12 text-center bg-gradient-to-br from-primary-600 to-indigo-700 text-white">
                <Trophy size={64} className="mx-auto mb-6 text-yellow-400 drop-shadow-lg" />
                <h2 className="text-4xl font-black mb-2 tracking-tight">Community Top Performers</h2>
                <p className="opacity-80 font-bold uppercase tracking-widest text-xs">Earn points by helping others and staying productive</p>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
                <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm">
                    <table className="w-full border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-100 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <tr>
                                <th className="p-6">Rank</th>
                                <th className="p-6">Student</th>
                                <th className="p-6">Points</th>
                                <th className="p-6">Achievements</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {leaderboard.map((user, idx) => (
                                <tr key={user.id} className={idx < 3 ? 'bg-primary-50/30' : ''}>
                                    <td className="p-6">
                                        {idx === 0 ? <span className="text-2xl">🥇</span> :
                                         idx === 1 ? <span className="text-2xl">🥈</span> :
                                         idx === 2 ? <span className="text-2xl">🥉</span> :
                                         <span className="font-bold text-slate-400">#{idx + 1}</span>}
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                                                {user.username.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="font-bold text-slate-900">{user.username}</span>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="px-4 py-1.5 bg-white border border-slate-200 rounded-full text-sm font-black text-primary-600 shadow-sm">
                                            {user.points.toLocaleString()}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex gap-2">
                                            <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center text-yellow-600" title="Top Contributor"><CheckCircle2 size={16}/></div>
                                            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600" title="Notes Expert"><Bookmark size={16}/></div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Social;
