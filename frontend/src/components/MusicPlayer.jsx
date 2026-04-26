import React, { useState, useEffect } from 'react';
import {
    Play, Pause, SkipBack, SkipForward, Volume2,
    Music, Maximize2, Repeat, Shuffle, ChevronUp, List
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';

const MusicPlayer = () => {
  const {
    currentTrack, isPlaying, togglePlay, volume, setVolume,
    progress, duration, seek
  } = useMusic();
  const [showVolume, setShowVolume] = useState(false);

  if (!currentTrack) return null;

  const formatTime = (time) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-2xl border-t border-slate-100 shadow-2xl animate-in slide-in-from-bottom-full duration-500">
      <div className="max-w-[1600px] mx-auto px-8 h-24 flex items-center justify-between gap-12">
        {/* Track Info */}
        <div className="flex items-center gap-4 w-1/4">
          <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-200 relative overflow-hidden group">
            <Music size={24} className={isPlaying ? 'animate-bounce' : ''} />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ChevronUp size={20} />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-black text-slate-900 text-sm truncate tracking-tight">{currentTrack.title}</h4>
            <p className="text-[10px] font-bold text-primary-600 uppercase tracking-[0.1em] mt-0.5">{currentTrack.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col items-center gap-2 max-w-xl">
          <div className="flex items-center gap-8">
            <button className="text-slate-400 hover:text-primary-600 transition-colors">
              <Shuffle size={18} />
            </button>
            <button className="text-slate-900 hover:text-primary-600 transition-colors">
              <SkipBack size={24} fill="currentColor" />
            </button>
            <button
                onClick={togglePlay}
                className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-slate-200"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} className="ml-1" fill="currentColor" />}
            </button>
            <button className="text-slate-900 hover:text-primary-600 transition-colors">
              <SkipForward size={24} fill="currentColor" />
            </button>
            <button className="text-slate-400 hover:text-primary-600 transition-colors">
              <Repeat size={18} />
            </button>
          </div>

          <div className="w-full flex items-center gap-4">
            <span className="text-[10px] font-black text-slate-400 w-10 text-right font-mono">{formatTime(progress)}</span>
            <div
                className="flex-1 h-1.5 bg-slate-100 rounded-full cursor-pointer relative group"
                onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    seek(percent * duration);
                }}
            >
              <div
                className="absolute top-0 left-0 h-full bg-primary-600 rounded-full transition-all duration-100"
                style={{ width: `${(progress / duration) * 100}%` }}
              >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-primary-600 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>
            <span className="text-[10px] font-black text-slate-400 w-10 font-mono">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Extra Actions */}
        <div className="flex items-center justify-end gap-6 w-1/4">
          <div className="flex items-center gap-4 group">
            <button
                onMouseEnter={() => setShowVolume(true)}
                className="text-slate-400 hover:text-slate-900 transition-colors"
            >
              <Volume2 size={20} />
            </button>
            <div className={`w-24 h-1.5 bg-slate-100 rounded-full cursor-pointer overflow-hidden transition-all duration-300 ${showVolume ? 'opacity-100' : 'opacity-40'}`}>
                <div
                    className="h-full bg-slate-900 rounded-full"
                    style={{ width: `${volume * 100}%` }}
                ></div>
            </div>
          </div>
          <button className="text-slate-400 hover:text-slate-900 transition-colors">
            <List size={20} />
          </button>
          <button className="text-slate-400 hover:text-slate-900 transition-colors">
            <Maximize2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
