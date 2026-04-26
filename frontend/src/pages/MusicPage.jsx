import React, { useState, useEffect } from 'react';
import { Music, Play, Heart, Share2, MoreVertical, Disc, Headphones, Sparkles, Pause } from 'lucide-react';
import { musicService } from '../services/api';
import { useMusic } from '../context/MusicContext';

const MusicPage = () => {
  const [selectedMode, setSelectedMode] = useState('deep focus');
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentTrack, isPlaying, playTrack, togglePlay } = useMusic();

  const modes = [
    { id: 'deep focus', label: 'Deep Focus', icon: Disc, desc: 'Lofi & Ambient for concentration' },
    { id: 'light study', label: 'Light Study', icon: Headphones, desc: 'Soft acoustic & classical' },
    { id: 'revision', label: 'Revision', icon: Sparkles, desc: 'Upbeat tracks for active recall' },
  ];

  useEffect(() => {
    fetchTracks();
  }, [selectedMode]);

  const fetchTracks = async () => {
    setLoading(true);
    try {
      const res = await musicService.getTracks(selectedMode);
      setTracks(res.data);
    } catch (err) {
      console.error('Failed to fetch tracks', err);
      // Fallback for demo
      setTracks([
          { id: 1, title: 'Lofi Study Mix', artist: 'Chill Beats', duration: 180, mode: 'deep focus' },
          { id: 2, title: 'Rainy Night', artist: 'Ambient', duration: 300, mode: 'deep focus' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Focus Music Engine</h1>
          <p className="text-slate-500 mt-1">Smarter audio designed for productivity.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">Your Library</button>
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 shadow-sm transition-colors">Create Playlist</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modes.map((mode) => (
          <div
            key={mode.id}
            onClick={() => setSelectedMode(mode.id)}
            className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
              selectedMode === mode.id
                ? 'border-primary-500 bg-primary-50/50 ring-4 ring-primary-500/10'
                : 'border-white bg-white hover:border-slate-200'
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                selectedMode === mode.id ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-500'
            }`}>
              <mode.icon size={24} />
            </div>
            <h3 className="font-bold text-slate-900">{mode.label}</h3>
            <p className="text-xs text-slate-500 mt-1">{mode.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Recommended for {selectedMode}</h3>
            <button className="text-sm font-medium text-primary-600 hover:underline">View All</button>
        </div>
        <div className="p-2 min-h-[300px]">
            {loading ? (
                <div className="p-12 text-center text-slate-400">Loading tracks...</div>
            ) : tracks.length > 0 ? (
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
                            <th className="px-4 py-3 w-12 text-center">#</th>
                            <th className="px-4 py-3">Title</th>
                            <th className="px-4 py-3">Artist</th>
                            <th className="px-4 py-3">Plays</th>
                            <th className="px-4 py-3 text-right">Time</th>
                            <th className="px-4 py-3 w-20"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {tracks.map((track, i) => {
                            const isCurrent = currentTrack?.id === track.id;
                            return (
                                <tr key={track.id}
                                    className={`group hover:bg-slate-50 transition-colors cursor-pointer ${isCurrent ? 'bg-primary-50/30' : ''}`}
                                    onClick={() => playTrack(track)}
                                >
                                    <td className="px-4 py-4 text-center">
                                        {isCurrent && isPlaying ? (
                                            <Pause size={14} className="text-primary-600 mx-auto" />
                                        ) : (
                                            <>
                                                <span className={`text-xs font-medium ${isCurrent ? 'text-primary-600' : 'text-slate-400'} group-hover:hidden`}>{i + 1}</span>
                                                <Play size={14} className="hidden group-hover:inline-block text-primary-600 mx-auto" />
                                            </>
                                        )}
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center">
                                                <Music size={16} className={isCurrent ? 'text-primary-600' : 'text-slate-400'} />
                                            </div>
                                            <span className={`font-bold text-sm ${isCurrent ? 'text-primary-600' : 'text-slate-800'}`}>{track.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-sm text-slate-500">{track.artist}</td>
                                    <td className="px-4 py-4 text-sm text-slate-400">1.2K</td>
                                    <td className="px-4 py-4 text-sm text-slate-400 text-right font-mono">{Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}</td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-slate-400 hover:text-red-500 transition-colors"><Heart size={16} /></button>
                                            <button className="p-2 text-slate-400 hover:text-primary-600 transition-colors"><Share2 size={16} /></button>
                                            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors"><MoreVertical size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            ) : (
                <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-4">
                    <Music size={32} className="opacity-20" />
                    <p>No tracks found for this mode yet. Try another!</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default MusicPage;
