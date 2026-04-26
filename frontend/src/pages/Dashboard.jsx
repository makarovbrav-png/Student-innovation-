import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import {
    Clock, Book, TrendingUp, Award, Sparkles, Target, Zap
} from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Study Hours', value: '12.5h', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50', progress: 75 },
    { label: 'Notes Created', value: '24', icon: Book, color: 'text-purple-600', bg: 'bg-purple-50', progress: 60 },
    { label: 'Daily Streak', value: '7 Days', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50', progress: 100 },
    { label: 'Tasks Done', value: '85%', icon: Award, color: 'text-green-600', bg: 'bg-green-50', progress: 85 },
  ];

  const chartData = [
    { day: 'Mon', hours: 2 },
    { day: 'Tue', hours: 3.5 },
    { day: 'Wed', hours: 1.5 },
    { day: 'Thu', hours: 4 },
    { day: 'Fri', hours: 3 },
    { day: 'Sat', hours: 5 },
    { day: 'Sun', hours: 2.5 },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase">Weekly Goal</span>
            </div>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">{stat.value}</h3>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className={`h-full ${stat.color.replace('text', 'bg')} transition-all duration-1000`}
                    style={{ width: `${stat.progress}%` }}
                ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            {/* Chart Area */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">Study Trends</h3>
                        <p className="text-sm text-slate-500">Your performance over the last 7 days</p>
                    </div>
                    <div className="flex gap-2">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                            <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                            Hours Spent
                        </span>
                    </div>
                </div>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                                dataKey="day"
                                axisLine={false}
                                tickLine={false}
                                tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 500}}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="hours"
                                stroke="#0ea5e9"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorHours)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
                    <button className="text-sm font-bold text-primary-600 hover:underline">View All</button>
                </div>
                <div className="space-y-4">
                    {[
                        { title: 'Completed Calculus Quiz', time: '1 hour ago', icon: Zap, color: 'text-orange-500', bg: 'bg-orange-50' },
                        { title: 'Added 12 Flashcards in Biology', time: '4 hours ago', icon: Book, color: 'text-blue-500', bg: 'bg-blue-50' },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-50 hover:bg-slate-50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className={`${item.bg} ${item.color} p-2.5 rounded-xl`}>
                                    <item.icon size={18} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                                    <p className="text-xs text-slate-500">{item.time}</p>
                                </div>
                            </div>
                            <button className="text-slate-400 hover:text-slate-600">
                                <TrendingUp size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="space-y-8">
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-8 rounded-3xl text-white shadow-xl shadow-primary-200 overflow-hidden relative">
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                        <Target size={20} />
                        <span className="text-sm font-bold uppercase tracking-widest">Today's Goal</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Finish 4 Modules</h3>
                    <p className="text-primary-100 text-sm mb-6">You've completed 3 out of 4 modules. Just one more to hit your target!</p>
                    <button className="w-full py-4 bg-white text-primary-600 rounded-2xl font-bold hover:bg-primary-50 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                        Complete Now
                    </button>
                </div>
                <Sparkles className="absolute -bottom-4 -right-4 text-white/10 w-32 h-32" />
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Clock size={20} className="text-primary-500" />
                    Next Session
                </h3>
                <div className="bg-slate-50 p-6 rounded-2xl mb-6">
                    <h4 className="text-xl font-bold text-slate-900">Quantum Physics</h4>
                    <p className="text-sm text-slate-500 mt-1">Starts in <span className="font-bold text-primary-600">00:45:12</span></p>
                </div>
                <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Difficulty</span>
                        <span className="px-2 py-1 bg-red-50 text-red-600 rounded text-[10px] font-bold uppercase">High</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Est. Time</span>
                        <span className="font-bold text-slate-900">90 Mins</span>
                    </div>
                </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100">
                <div className="flex items-center gap-3 mb-4">
                    <div className="bg-orange-500 p-2 rounded-lg text-white">
                        <Sparkles size={18} />
                    </div>
                    <h4 className="font-bold text-orange-900">AI Insight</h4>
                </div>
                <p className="text-sm text-orange-800 leading-relaxed font-medium">
                    "You tend to focus best between 10 AM and 1 PM. Try scheduling your heaviest subjects like <span className="underline">Advanced Math</span> during this window."
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
