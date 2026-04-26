import React, { useState, useEffect } from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
    Plus, Calendar as CalendarIcon, Clock, ChevronRight,
    Sparkles, GripVertical, CheckCircle2, RotateCcw
} from 'lucide-react';
import { plannerService, aiService } from '../services/api';

const SortableItem = ({ session }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id: session.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="flex p-4 bg-white hover:bg-slate-50 transition-colors group cursor-pointer border-b border-slate-100 last:border-0"
        >
            <div {...attributes} {...listeners} className="mr-4 text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing self-center">
                <GripVertical size={20} />
            </div>
            <div className="w-24 text-xs font-medium text-slate-400 pt-1">
                {new Date(session.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="w-1.5 self-stretch bg-primary-500 rounded-full mr-4" style={{ backgroundColor: session.color_code }}></div>
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900">{session.title}</h4>
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-500 font-bold uppercase tracking-wider">{session.subject_name}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Status: <span className="capitalize font-medium text-slate-700">{session.status}</span></p>
            </div>
            <ChevronRight size={18} className="text-slate-300 group-hover:text-primary-400 self-center" />
        </div>
    );
};

const StudyPlanner = () => {
  const [view, setView] = useState('weekly');
  const [plans, setPlans] = useState([]);
  const [suggestion, setSuggestion] = useState('');
  const [loading, setLoading] = useState(true);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
        coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    fetchPlans();
    fetchSuggestion();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await plannerService.getPlans();
      // Ensure each item has a unique string id for dnd-kit
      setPlans(res.data.map(p => ({ ...p, id: p.id.toString() })));
    } catch (err) {
      console.error('Failed to fetch plans', err);
      // Mock for demo if API fails
      setPlans([
          { id: '1', title: 'Calculus Advanced', start_time: new Date().toISOString(), status: 'planned', subject_name: 'Math', color_code: '#3b82f6' },
          { id: '2', title: 'Organic Chemistry', start_time: new Date().toISOString(), status: 'planned', subject_name: 'Science', color_code: '#10b981' },
          { id: '3', title: 'Macroeconomics', start_time: new Date().toISOString(), status: 'planned', subject_name: 'Economics', color_code: '#f59e0b' }
      ]);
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

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
        setPlans((items) => {
            const oldIndex = items.findIndex(i => i.id === active.id);
            const newIndex = items.findIndex(i => i.id === over.id);
            return arrayMove(items, oldIndex, newIndex);
        });
    }
  };

  if (loading) return <div className="p-12 text-center text-slate-500 font-medium animate-pulse">Loading your optimized schedule...</div>;

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Adaptive Study Planner</h1>
          <p className="text-slate-500 mt-1">Smart scheduling that evolves with your progress.</p>
        </div>
        <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-sm">
                <RotateCcw size={18} />
                Regenerate AI Plan
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200">
                <Plus size={18} />
                New Session
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-2 rounded-2xl border border-slate-200 flex gap-1 shadow-sm">
            {['daily', 'weekly', 'monthly'].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold capitalize transition-all ${
                  view === v ? 'bg-primary-600 text-white shadow-md shadow-primary-100' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">Monday, October 23</span>
                  <span className="px-2 py-0.5 bg-purple-100 text-purple-600 text-[10px] font-black uppercase rounded flex items-center gap-1">
                      <Sparkles size={10} /> AI Generated
                  </span>
              </div>
              <div className="flex gap-3">
                <button className="w-8 h-8 flex items-center justify-center bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-slate-600">{'<'}</button>
                <button className="w-8 h-8 flex items-center justify-center bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-slate-600">{'>'}</button>
              </div>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={plans.map(p => p.id)}
                    strategy={verticalListSortingStrategy}
                >
                    <div className="divide-y divide-slate-100">
                        {plans.map((session) => (
                            <SortableItem key={session.id} session={session} />
                        ))}
                        {plans.length === 0 && (
                            <div className="p-20 text-center text-slate-400">
                                <CalendarIcon size={48} className="mx-auto mb-4 opacity-10" />
                                <p className="font-medium">Your schedule is clear. Time to plan!</p>
                            </div>
                        )}
                    </div>
                </SortableContext>
            </DndContext>
          </div>

          <div className="bg-primary-50 p-6 rounded-3xl border border-primary-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                  <div className="bg-primary-600 text-white p-3 rounded-2xl shadow-lg shadow-primary-100">
                      <CheckCircle2 size={24} />
                  </div>
                  <div>
                      <h4 className="font-bold text-primary-900">Adaptive Rescheduling Active</h4>
                      <p className="text-sm text-primary-700">Missed sessions will be automatically moved to your next free slot.</p>
                  </div>
              </div>
              <button className="px-4 py-2 bg-white text-primary-600 font-bold rounded-xl text-sm border border-primary-200 hover:bg-primary-50 transition-colors">
                  Settings
              </button>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles size={20} className="text-yellow-400" />
                AI Smart Optimizer
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-8">
                    {suggestion || "Our AI is analyzing your study patterns to find the perfect flow for you today..."}
                </p>
                <div className="space-y-4">
                    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="text-[10px] text-slate-400 uppercase font-black mb-1">Recommended Duration</div>
                        <div className="font-bold text-white">45-min Deep Focus</div>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                        <div className="text-[10px] text-slate-400 uppercase font-black mb-1">Best Subject Now</div>
                        <div className="font-bold text-white">Organic Chemistry</div>
                    </div>
                </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-500/20 blur-[60px] rounded-full group-hover:bg-primary-500/30 transition-all duration-700"></div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Clock size={20} className="text-orange-500" />
              Productivity Flow
            </h3>
            <div className="space-y-6">
              {[
                { name: 'Focus Depth', progress: 75, color: 'bg-indigo-500' },
                { name: 'Completion Rate', progress: 60, color: 'bg-emerald-500' },
                { name: 'Consistency', progress: 90, color: 'bg-amber-500' },
              ].map((stat) => (
                <div key={stat.name}>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-600 font-bold">{stat.name}</span>
                    <span className="text-slate-900 font-black">{stat.progress}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${stat.color} rounded-full transition-all duration-1000 shadow-sm`} style={{ width: `${stat.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 border-2 border-primary-100 text-primary-600 rounded-2xl font-bold hover:bg-primary-50 hover:border-primary-200 transition-all">
              Detailed Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyPlanner;
