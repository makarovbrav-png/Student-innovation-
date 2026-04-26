import React, { useState, useEffect } from 'react';
import { Search, Plus, MoreVertical, Tag, Folder, Sparkles } from 'lucide-react';
import { notesService, aiService } from '../services/api';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiSummary, setAiSummary] = useState('');

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await notesService.getNotes();
      setNotes(res.data);
      if (res.data.length > 0 && !selectedNote) {
        setSelectedNote(res.data[0]);
      }
    } catch (err) {
      console.error('Failed to fetch notes', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async () => {
    if (!selectedNote) return;
    try {
        const res = await aiService.summarizeNote(selectedNote.id);
        setAiSummary(res.data.summary);
    } catch (err) {
        console.error('AI Summarization failed', err);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading notes...</div>;

  return (
    <div className="h-[calc(100vh-10rem)] flex gap-6">
      {/* Sidebar / List */}
      <div className="w-1/3 flex flex-col gap-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            />
          </div>
          <button className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Plus size={20} />
          </button>
        </div>

        <div className="flex-1 bg-white rounded-xl border border-slate-200 overflow-y-auto shadow-sm">
          <div className="divide-y divide-slate-100">
            {notes.map((note) => (
              <div
                key={note.id}
                onClick={() => {
                    setSelectedNote(note);
                    setAiSummary('');
                }}
                className={`p-4 cursor-pointer transition-colors ${
                  selectedNote?.id === note.id ? 'bg-primary-50' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-primary-600 uppercase tracking-wider">{note.subject_name || 'General'}</span>
                  <span className="text-[10px] text-slate-400">{new Date(note.updated_at).toLocaleDateString()}</span>
                </div>
                <h4 className="font-bold text-slate-900 mb-1">{note.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{note.content}</p>
              </div>
            ))}
            {notes.length === 0 && (
                <p className="p-8 text-center text-slate-400 text-sm">No notes found. Create your first note!</p>
            )}
          </div>
        </div>
      </div>

      {/* Editor / Content */}
      <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
        {selectedNote ? (
          <>
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{selectedNote.title}</h2>
                <div className="flex gap-3 mt-2">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Folder size={14} /> {selectedNote.subject_name || 'General'}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Tag size={14} /> {selectedNote.tags || 'No tags'}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                    onClick={handleSummarize}
                    className="flex items-center gap-2 px-3 py-2 bg-purple-50 text-purple-600 rounded-lg text-sm font-bold hover:bg-purple-100 transition-colors"
                >
                    <Sparkles size={16} /> Summarize
                </button>
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors">
                    <MoreVertical size={20} />
                </button>
              </div>
            </div>
            <div className="p-8 flex-1 overflow-y-auto">
              {aiSummary && (
                <div className="mb-6 p-4 bg-purple-50 rounded-xl border border-purple-100 text-purple-800 text-sm leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-2 font-bold mb-1">
                        <Sparkles size={14} /> AI Summary
                    </div>
                    {aiSummary}
                </div>
              )}
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                {selectedNote.content}
              </p>
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3">
                <button className="px-4 py-2 text-slate-600 font-medium hover:bg-white rounded-lg transition-colors border border-transparent hover:border-slate-200">
                    Share
                </button>
                <button className="px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
                    Edit Note
                </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-4">
            <Folder size={48} className="opacity-20" />
            <p>Select a note or create a new one to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;
