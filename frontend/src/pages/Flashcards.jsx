import React, { useState, useEffect } from 'react';
import { Layers, RefreshCw, CheckCircle, XCircle, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { flashcardService } from '../services/api';

const Flashcards = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFlashcards();
  }, []);

  const fetchFlashcards = async () => {
    try {
      const res = await flashcardService.getFlashcards();
      setFlashcards(res.data);
    } catch (err) {
      console.error('Failed to fetch flashcards', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    setIsFlipped(false);
    if (flashcards.length > 0) {
        setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    }
  };

  const handleReview = async (quality) => {
    const card = flashcards[currentIndex];
    try {
        await flashcardService.updateReview(card.id, quality);
        handleNext();
    } catch (err) {
        console.error('Review update failed', err);
        handleNext();
    }
  };

  if (loading) return <div className="p-8 text-center">Loading flashcards...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Flashcards & Active Recall</h1>
          <p className="text-slate-500 text-sm mt-1">Spaced repetition to help you remember longer.</p>
        </div>
        <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                <Plus size={16} /> Create New
            </button>
            <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-lg border border-slate-200">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Today</span>
                <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-green-500"></div>
                </div>
            </div>
        </div>
      </div>

      {flashcards.length > 0 ? (
          <div className="flex flex-col items-center gap-8">
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="w-full max-w-2xl aspect-[1.6/1] cursor-pointer group [perspective:1000px]"
            >
              <div className={`relative w-full h-full text-center transition-all duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
                {/* Front */}
                <div className="absolute inset-0 bg-white rounded-3xl border-2 border-slate-200 shadow-xl flex flex-col items-center justify-center p-12 [backface-visibility:hidden] group-hover:border-primary-300 transition-colors">
                  <span className="absolute top-6 left-6 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Question</span>
                  <span className="absolute top-6 right-6 text-[10px] font-bold text-primary-500 uppercase tracking-widest">{flashcards[currentIndex].subject_name || 'General'}</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
                    {flashcards[currentIndex].front}
                  </h3>
                  <p className="absolute bottom-6 text-sm text-primary-500 font-medium flex items-center gap-2">
                    <RefreshCw size={14} /> Click to flip
                  </p>
                </div>

                {/* Back */}
                <div className="absolute inset-0 bg-primary-600 rounded-3xl shadow-xl flex flex-col items-center justify-center p-12 [backface-visibility:hidden] [transform:rotateY(180deg)] text-white">
                  <span className="absolute top-6 left-6 text-[10px] font-bold text-primary-200 uppercase tracking-[0.2em]">Answer</span>
                  <p className="text-xl md:text-2xl font-medium leading-relaxed">
                    {flashcards[currentIndex].back}
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full max-w-2xl flex items-center justify-between gap-4">
                <div className="flex gap-2">
                    <button onClick={() => { setIsFlipped(false); setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length); }} className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-primary-600 transition-colors shadow-sm">
                        <ChevronLeft size={24} />
                    </button>
                    <button onClick={handleNext} className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-primary-600 transition-colors shadow-sm">
                        <ChevronRight size={24} />
                    </button>
                </div>

                {isFlipped && (
                    <div className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <button onClick={() => handleReview(1)} className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-colors">
                            <XCircle size={20} /> Again
                        </button>
                        <button onClick={() => handleReview(3)} className="flex items-center gap-2 px-6 py-3 bg-orange-50 text-orange-600 rounded-xl font-bold hover:bg-orange-100 transition-colors">
                            <RefreshCw size={20} /> Hard
                        </button>
                        <button onClick={() => handleReview(5)} className="flex items-center gap-2 px-6 py-3 bg-green-50 text-green-600 rounded-xl font-bold hover:bg-green-100 transition-colors">
                            <CheckCircle size={20} /> Easy
                        </button>
                    </div>
                )}
            </div>
          </div>
      ) : (
          <div className="bg-white p-20 rounded-3xl border-2 border-dashed border-slate-200 text-center flex flex-col items-center gap-4">
              <Layers size={48} className="text-slate-200" />
              <div className="max-w-xs">
                <h3 className="text-lg font-bold text-slate-900">No cards to review</h3>
                <p className="text-sm text-slate-500 mt-1">Great job! You've cleared your deck for now, or you need to add some cards first.</p>
              </div>
          </div>
      )}
    </div>
  );
};

export default Flashcards;
