import React, { useState, useEffect } from 'react';
import {
    Play, Pause, SkipBack, SkipForward, Volume2,
    Music, Heart, List, Share2, Sparkles,
    CloudRain, Coffee, Zap, Brain, Upload,
    Disc, Search
} from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { musicService } from '../services/api';

const MusicPage = () => {
  const { currentTrack, isPlaying, playTrack, togglePlay, mode, setMode } = useMusic();
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTracks();
  }, [mode]);

  const fetchTracks = async () => {
    setLoading(true);
    try {
      const res = await musicService.getTracks(mode);
      setTracks(res.data);
    } catch (err) {
      console.error('Failed to fetch tracks', err);
    } finally {
      setLoading(false);
    }
  };

  const modes = [
    { id: 'focus', name: 'Deep Focus', icon: <Zap size={20} />, color: 'from-amber-400 to-orange-600', description: 'Binaural beats and high-frequency tones for peak concentration.' },
    { id: 'lofi', name: 'Chill Lofi', icon: <Coffee size={20} />, color: 'from-indigo-400 to-purple-600', description: 'Low-fidelity hip hop beats for a relaxed study environment.' },
    { id: 'ambient', name: 'Nature Ambient', icon: <CloudRain size={20} />, color: 'from-emerald-400 to-teal-600', description: 'Immersive nature sounds and white noise to drown distractions.' },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Hero Section - Smart Mode Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`relative overflow-hidden p-8 rounded-[2.5rem] text-left transition-all group ${
              mode === m.id ? 'ring-4 ring-primary-500/20 shadow-2xl scale-[1.02]' : 'hover:scale-[1.01]'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br opacity-90 transition-opacity ${m.color} ${mode === m.id ? 'opacity-100' : 'opacity-80'}`}></div>
            <div className="relative z-10 text-white">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                {m.icon}
              </div>
              <h3 className="text-xl font-black mb-2 tracking-tight">{m.name}</h3>
              <p className="text-xs font-medium opacity-80 leading-relaxed">{m.description}</p>
            </div>
            {mode === m.id && (
              <div className="absolute top-8 right-8 z-10 text-white animate-pulse">
                <div className="flex gap-1 items-end h-4">
                  <div className="w-1 bg-white animate-music-bar-1 rounded-full"></div>
                  <div className="w-1 bg-white animate-music-bar-2 rounded-full h-full"></div>
                  <div className="w-1 bg-white animate-music-bar-3 rounded-full"></div>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="flex gap-8">
        {/* Track List */}
        <div className="flex-1 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <Disc className={`text-primary-600 ${isPlaying ? 'animate-spin-slow' : ''}`} />
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Focus Playlist</h2>
            </div>
            <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all">
                    <Upload size={14} /> Upload Audio
                </button>
                <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors">
                    <Search size={20} />
                </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[500px]">
            {loading ? (
                <div className="p-12 text-center text-slate-400 font-medium">Tuning into the frequencies...</div>
            ) : (
                <div className="divide-y divide-slate-50">
                    {tracks.map((track) => (
                        <div
                            key={track.id}
                            onClick={() => playTrack(track)}
                            className={`p-6 flex items-center justify-between hover:bg-slate-50 transition-all cursor-pointer group ${
                                currentTrack?.id === track.id ? 'bg-primary-50/50' : ''
                            }`}
                        >
                            <div className="flex items-center gap-6">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                                    currentTrack?.id === track.id ? 'bg-primary-600 text-white shadow-lg' : 'bg-slate-100 text-slate-400 group-hover:bg-primary-100 group-hover:text-primary-600'
                                }`}>
                                    {currentTrack?.id === track.id && isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                                </div>
                                <div>
                                    <h4 className={`font-bold text-sm ${currentTrack?.id === track.id ? 'text-primary-600' : 'text-slate-900'}`}>{track.title}</h4>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">{track.artist}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-8">
                                <span className="text-xs font-bold text-slate-400 font-mono">
                                    {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
                                </span>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                                        <Heart size={16} />
                                    </button>
                                    <button className="p-2 text-slate-400 hover:text-primary-600 transition-colors">
                                        <Share2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {tracks.length === 0 && (
                        <div className="p-12 text-center flex flex-col items-center gap-4">
                            <Music size={48} className="text-slate-100" />
                            <p className="text-slate-400 text-sm font-medium">No tracks found for this mode.</p>
                        </div>
                    )}
                </div>
            )}
          </div>
        </div>

        {/* Sidebar Features */}
        <div className="w-80 flex flex-col gap-6">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
                <Sparkles className="absolute -top-4 -right-4 text-white/5 w-32 h-32 rotate-12" />
                <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                    <Brain className="text-primary-400" /> AI Generator
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6 font-medium">
                    Our AI can generate a unique ambient soundscape tailored specifically to your current subject and mood.
                </p>
                <button className="w-full py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-primary-900/50">
                    Generate My Sound
                </button>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm">
                <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2">
                    <Heart size={18} className="text-red-500" /> Your Favorites
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-red-50 group-hover:text-red-500 transition-colors">
                            <Music size={18} />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-xs font-bold text-slate-900">Midnight Lo-fi</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">1,204 Likes</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-red-50 group-hover:text-red-500 transition-colors">
                            <Music size={18} />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-xs font-bold text-slate-900">Alpha Waves</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">842 Likes</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPage;
