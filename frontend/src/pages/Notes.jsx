import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {
    Search, Plus, MoreVertical, Tag, Folder,
    Sparkles, Trash2, Save, Share2, Layers,
    ChevronLeft, Edit3, X
} from 'lucide-react';
import { notesService, aiService, flashcardService } from '../services/api';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiSummary, setAiSummary] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await notesService.getNotes();
      setNotes(res.data);
      if (res.data.length > 0 && !selectedNote) {
        setSelectedNote(res.data[0]);
        setContent(res.data[0].content || '');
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

  const handleConvertToFlashcard = async () => {
      if (!selectedNote) return;
      // In real scenario, AI would extract Q&A from content
      try {
          await flashcardService.addFlashcard({
              subject_id: selectedNote.subject_id,
              front: `What are the key points from "${selectedNote.title}"?`,
              back: selectedNote.content.substring(0, 100) + '...'
          });
          alert('Note converted to Flashcard!');
      } catch (err) {
          console.error('Conversion failed', err);
      }
  };

  const handleDelete = async () => {
      if (!selectedNote || selectedNote.id === 'new') {
          setSelectedNote(null);
          return;
      }
      if (window.confirm('Are you sure you want to delete this note?')) {
          try {
              await notesService.deleteNote(selectedNote.id);
              setSelectedNote(null);
              fetchNotes();
          } catch (err) {
              console.error('Delete failed', err);
          }
      }
  };

  const handleSave = async () => {
      try {
          if (selectedNote.id === 'new') {
            const res = await notesService.addNote({
                title: selectedNote.title,
                content: content,
                subject_id: selectedNote.subject_id,
                tags: selectedNote.tags
            });
            setIsEditing(false);
            fetchNotes();
          } else {
            await notesService.updateNote(selectedNote.id, {
                ...selectedNote,
                content: content
            });
            setIsEditing(false);
            fetchNotes();
          }
      } catch (err) {
          console.error('Save failed', err);
      }
  };

  const handleCreateNew = () => {
      const newNote = {
          id: 'new',
          title: 'Untitled Note',
          content: '',
          subject_id: null,
          tags: '',
          updated_at: new Date().toISOString()
      };
      setSelectedNote(newNote);
      setContent('');
      setIsEditing(true);
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image'],
      ['clean']
    ],
  };

  if (loading) return <div className="p-12 text-center text-slate-500 font-medium">Opening your notebook...</div>;

  return (
    <div className="h-[calc(100vh-10rem)] flex gap-6">
      {/* Sidebar / List */}
      <div className="w-1/3 flex flex-col gap-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search in notes..."
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all shadow-sm"
            />
          </div>
          <button
            onClick={handleCreateNew}
            className="p-3 bg-primary-600 text-white rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-100 flex-shrink-0"
          >
            <Plus size={24} />
          </button>
        </div>

        <div className="flex-1 bg-white rounded-[2rem] border border-slate-200 overflow-y-auto shadow-sm">
          <div className="divide-y divide-slate-100">
            {notes.map((note) => (
              <div
                key={note.id}
                onClick={() => {
                    setSelectedNote(note);
                    setContent(note.content || '');
                    setAiSummary('');
                    setIsEditing(false);
                }}
                className={`p-6 cursor-pointer transition-all border-l-4 ${
                  selectedNote?.id === note.id ? 'bg-primary-50 border-primary-600 shadow-inner' : 'hover:bg-slate-50 border-transparent'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest">{note.subject_name || 'General'}</span>
                  <span className="text-[10px] font-bold text-slate-400">{new Date(note.updated_at).toLocaleDateString()}</span>
                </div>
                <h4 className="font-bold text-slate-900 mb-2 truncate">{note.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: note.content }}></p>
              </div>
            ))}
            {notes.length === 0 && (
                <div className="p-12 text-center flex flex-col items-center gap-4">
                    <Edit3 size={48} className="text-slate-100" />
                    <p className="text-slate-400 text-sm font-medium">No notes found. Start writing!</p>
                </div>
            )}
          </div>
        </div>
      </div>

      {/* Editor / Content */}
      <div className="flex-1 bg-white rounded-[2rem] border border-slate-200 shadow-sm flex flex-col overflow-hidden relative">
        {selectedNote ? (
          <>
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white z-10 sticky top-0">
              <div className="flex-1 mr-4">
                <div className="flex items-center gap-3">
                    {isEditing ? (
                        <input
                            type="text"
                            value={selectedNote.title}
                            onChange={(e) => setSelectedNote({...selectedNote, title: e.target.value})}
                            className="text-2xl font-black text-slate-900 tracking-tight border-none focus:ring-0 p-0 w-full"
                        />
                    ) : (
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">{selectedNote.title}</h2>
                    )}
                    {!isEditing && (
                        <button onClick={() => setIsEditing(true)} className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                            <Edit3 size={18} />
                        </button>
                    )}
                </div>
                <div className="flex gap-4 mt-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                    <Folder size={12} className="text-slate-400" /> {selectedNote.subject_name || 'General'}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                    <Tag size={12} className="text-slate-400" /> {selectedNote.tags || 'No tags'}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                    onClick={handleSummarize}
                    className="flex items-center gap-2 px-4 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-100"
                >
                    <Sparkles size={16} /> AI Summary
                </button>
                <button
                    onClick={handleConvertToFlashcard}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm"
                >
                    <Layers size={16} /> Flashcard
                </button>
                <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors">
                    <Share2 size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 relative">
              {aiSummary && (
                <div className="mb-8 p-6 bg-purple-50 rounded-3xl border border-purple-100 text-purple-900 text-sm leading-relaxed animate-in fade-in slide-in-from-top-4 duration-500 relative">
                    <button onClick={() => setAiSummary('')} className="absolute top-4 right-4 text-purple-300 hover:text-purple-600">
                        <X size={16} />
                    </button>
                    <div className="flex items-center gap-2 font-black mb-3 text-purple-600 uppercase tracking-widest text-[10px]">
                        <Sparkles size={14} /> AI Generated Summary
                    </div>
                    {aiSummary}
                </div>
              )}

              <div className="prose prose-slate max-w-none">
                  {isEditing ? (
                      <ReactQuill
                        theme="snow"
                        value={content}
                        onChange={setContent}
                        modules={modules}
                        className="h-full min-h-[400px]"
                      />
                  ) : (
                      <div
                        className="text-slate-700 leading-relaxed font-medium text-lg whitespace-pre-wrap"
                        dangerouslySetInnerHTML={{ __html: content }}
                      ></div>
                  )}
              </div>
            </div>

            {isEditing && (
                <div className="p-6 border-t border-slate-100 bg-white flex justify-end gap-3 z-20">
                    <button
                        onClick={() => { setIsEditing(false); setContent(selectedNote.content || ''); }}
                        className="px-6 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-2xl transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-8 py-3 bg-primary-600 text-white font-bold rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-100 flex items-center gap-2"
                    >
                        <Save size={18} /> Save Changes
                    </button>
                </div>
            )}

            {!isEditing && (
                <div className="p-4 flex justify-between items-center bg-slate-50 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase ml-4">Last updated: {new Date(selectedNote.updated_at).toLocaleString()}</span>
                    <button
                        onClick={handleDelete}
                        className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-6">
            <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center border-2 border-dashed border-slate-100">
                <Folder size={40} className="opacity-20" />
            </div>
            <p className="font-bold text-slate-400">Select a note or create a new one to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;
