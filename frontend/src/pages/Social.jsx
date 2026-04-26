import React, { useState } from 'react';
import { Send, Users, Search, Hash, MoreHorizontal, Image, Paperclip } from 'lucide-react';
import { aiService } from '../services/api';

const Social = () => {
  const [activeGroup, setActiveGroup] = useState(1);

  const groups = [
    { id: 1, name: 'Math Study Group', members: 24, lastMsg: 'Does anyone have the notes for Ch 3?' },
    { id: 2, name: 'Physics Peer Help', members: 15, lastMsg: 'The midterm is postponed!' },
    { id: 3, name: 'CS Career Talk', members: 89, lastMsg: 'Internship applications are open.' },
  ];

  const [messages, setMessages] = useState([
    { id: 1, user: 'Alex', content: 'Hey everyone, struggling with the second problem on the worksheet.', time: '10:05 AM', self: false },
    { id: 2, user: 'Sarah', content: 'I think we need to use the substitution method there.', time: '10:12 AM', self: false },
    { id: 3, user: 'Me', content: 'I just uploaded a summary of that topic in the Notes section!', time: '10:15 AM', self: true },
    { id: 4, user: 'Alex', content: 'Life saver! Thanks a lot.', time: '10:16 AM', self: false },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleSendMessage = async () => {
      if (!inputValue.trim()) return;

      const newMsg = {
          id: Date.now(),
          user: 'Me',
          content: inputValue,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          self: true
      };

      setMessages([...messages, newMsg]);
      const query = inputValue;
      setInputValue('');

      if (query.toLowerCase().startsWith('/ai')) {
          setIsAiLoading(true);
          try {
              const res = await aiService.getHelp(query.replace('/ai', '').trim());
              const aiMsg = {
                  id: Date.now() + 1,
                  user: 'AI Assistant',
                  content: res.data.response,
                  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  self: false,
                  isAi: true
              };
              setMessages(prev => [...prev, aiMsg]);
          } catch (err) {
              console.error('AI Help failed', err);
          } finally {
              setIsAiLoading(false);
          }
      }
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex gap-6">
      {/* Groups Sidebar */}
      <div className="w-80 flex flex-col gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search groups..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 bg-white rounded-xl border border-slate-200 overflow-y-auto shadow-sm">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Study Groups</h3>
            <button className="text-primary-600 hover:bg-primary-50 p-1 rounded-lg transition-colors">
              <Users size={18} />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {groups.map((group) => (
              <div
                key={group.id}
                onClick={() => setActiveGroup(group.id)}
                className={`p-4 cursor-pointer transition-colors ${
                  activeGroup === group.id ? 'bg-primary-50' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-slate-900 text-sm">{group.name}</h4>
                  <span className="text-[10px] text-slate-400">10:16 AM</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{group.lastMsg}</p>
                <div className="flex items-center gap-1 mt-2">
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-5 h-5 rounded-full border-2 border-white bg-slate-200"></div>
                        ))}
                    </div>
                    <span className="text-[10px] text-slate-400 ml-1">{group.members} members</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center font-bold">
              <Hash size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Math Study Group</h3>
              <p className="text-xs text-green-500 font-medium">12 members online</p>
            </div>
          </div>
          <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
            <MoreHorizontal size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.self ? 'items-end' : 'items-start'}`}>
              <div className="flex items-center gap-2 mb-1 px-1">
                <span className={`text-xs font-bold ${msg.isAi ? 'text-purple-600 flex items-center gap-1' : 'text-slate-700'}`}>
                    {msg.isAi && <Sparkles size={12} />}
                    {msg.user}
                </span>
                <span className="text-[10px] text-slate-400">{msg.time}</span>
              </div>
              <div className={`max-w-[70%] px-4 py-3 rounded-2xl shadow-sm text-sm ${
                msg.self
                ? 'bg-primary-600 text-white rounded-tr-none'
                : msg.isAi
                ? 'bg-purple-600 text-white rounded-tl-none'
                : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isAiLoading && (
              <div className="flex flex-col items-start">
                  <div className="text-[10px] text-slate-400 mb-1">AI Assistant is thinking...</div>
                  <div className="bg-purple-100 w-12 h-8 rounded-xl flex items-center justify-center animate-pulse">
                      <Sparkles size={16} className="text-purple-400" />
                  </div>
              </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex items-center gap-2 bg-slate-50 rounded-xl p-2 border border-slate-200 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/10 transition-all">
            <button className="p-2 text-slate-400 hover:text-slate-600">
                <Paperclip size={20} />
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600">
                <Image size={20} />
            </button>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message (or /ai for help)..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-slate-700 py-2 px-2"
            />
            <button
                onClick={handleSendMessage}
                className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Social;
