import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle } from 'lucide-react';
import { useMusic } from '../context/MusicContext';

const MusicPlayer = () => {
  const { currentTrack, isPlaying, volume, progress, duration, setVolume, togglePlay, seek } = useMusic();

  if (!currentTrack) return null;

  const formatTime = (time) => {
      const min = Math.floor(time / 60);
      const sec = Math.floor(time % 60);
      return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 px-6 py-3 flex items-center justify-between z-50 shadow-2xl animate-in slide-in-from-bottom duration-500">
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-12 h-12 bg-primary-100 rounded-md overflow-hidden flex items-center justify-center text-primary-600 font-bold">
          {currentTrack.title.charAt(0)}
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 truncate max-w-[150px]">{currentTrack.title}</h4>
          <p className="text-xs text-slate-500 truncate max-w-[150px]">{currentTrack.artist}</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 w-1/3">
        <div className="flex items-center gap-6">
          <button className="text-slate-400 hover:text-primary-600 transition-colors"><Shuffle size={18} /></button>
          <button className="text-slate-600 hover:text-primary-600 transition-colors"><SkipBack size={22} fill="currentColor" /></button>
          <button
            onClick={togglePlay}
            className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          <button className="text-slate-600 hover:text-primary-600 transition-colors"><SkipForward size={22} fill="currentColor" /></button>
          <button className="text-slate-400 hover:text-primary-600 transition-colors"><Repeat size={18} /></button>
        </div>
        <div className="w-full flex items-center gap-2">
          <span className="text-[10px] text-slate-400 w-8 text-right font-mono">{formatTime((progress / 100) * duration)}</span>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => seek(Number(e.target.value))}
            className="flex-1 h-1 bg-slate-200 rounded-full appearance-none cursor-pointer accent-primary-600"
          />
          <span className="text-[10px] text-slate-400 w-8 font-mono">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 w-1/3">
        <Volume2 size={18} className="text-slate-400" />
        <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24 h-1 bg-slate-200 rounded-full appearance-none cursor-pointer accent-primary-600"
        />
      </div>
    </div>
  );
};

export default MusicPlayer;
