import React, { useState, useEffect } from 'react';
import { Plus, Calendar as CalendarIcon, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { plannerService, aiService } from '../services/api';

const StudyPlanner = () => {
  const [view, setView] = useState('weekly');
  const [plans, setPlans] = useState([]);
  const [suggestion, setSuggestion] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
    fetchSuggestion();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await plannerService.getPlans();
      setPlans(res.data);
    } catch (err) {
      console.error('Failed to fetch plans', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSuggestion = async () => {
    try {
        const res = await aiService.getSuggestion();
        setSuggestion(res.data.suggestion);
    } catch (err) {
        console.error('Failed to fetch AI suggestion', err);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading your schedule...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Adaptive Study Planner</h1>
          <p className="text-slate-500 text-sm mt-1">AI-powered scheduling based on your goals and pace.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm">
          <Plus size={18} />
          New Study Session
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 flex gap-2">
            {['daily', 'weekly', 'monthly'].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  view === v ? 'bg-primary-50 text-primary-600' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <span className="font-semibold text-slate-700">Your Schedule</span>
              <div className="flex gap-2">
                <button className="p-1 hover:bg-slate-200 rounded text-slate-400">{'<'}</button>
                <button className="p-1 hover:bg-slate-200 rounded text-slate-400">{'>'}</button>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {plans.map((session, i) => (
                <div key={session.id} className="flex p-4 hover:bg-slate-50 transition-colors group cursor-pointer">
                  <div className="w-24 text-xs font-medium text-slate-400 pt-1">
                    {new Date(session.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="w-1 self-stretch bg-primary-500 rounded-full mr-4" style={{ backgroundColor: session.color_code }}></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900">{session.title}</h4>
                        <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-500 font-bold uppercase">{session.subject_name}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Status: {session.status}</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-primary-400" />
                </div>
              ))}
              {plans.length === 0 && (
                  <div className="p-12 text-center text-slate-400">
                      <CalendarIcon size={32} className="mx-auto mb-2 opacity-20" />
                      <p>No sessions scheduled for today.</p>
                  </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-6 rounded-2xl text-white shadow-lg shadow-primary-200">
            <h3 className="font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles size={18} />
              AI Insights
            </h3>
            <p className="text-primary-50 text-sm leading-relaxed mb-6">
                {suggestion || "Gathering data to provide personalized study tips..."}
            </p>
            <button className="w-full py-3 bg-white text-primary-600 rounded-xl font-bold hover:bg-primary-50 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
              Generate New Plan
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Clock size={18} className="text-orange-500" />
              Focus Stats
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Concentration', progress: 75, color: 'bg-green-500' },
                { name: 'Daily Goal', progress: 60, color: 'bg-blue-500' },
                { name: 'Consistency', progress: 90, color: 'bg-purple-500' },
              ].map((stat) => (
                <div key={stat.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">{stat.name}</span>
                    <span className="text-slate-400">{stat.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${stat.color}`} style={{ width: `${stat.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyPlanner;
