import React from 'react';
import { Book, Clock, TrendingUp, Award } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Study Hours', value: '12.5h', icon: Clock, color: 'bg-blue-500' },
    { label: 'Notes Created', value: '24', icon: Book, color: 'bg-purple-500' },
    { label: 'Daily Streak', value: '7 Days', icon: TrendingUp, color: 'bg-orange-500' },
    { label: 'Tasks Done', value: '85%', icon: Award, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-2 rounded-lg text-white`}>
                <stat.icon size={20} />
              </div>
            </div>
            <p className="text-sm text-slate-500">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Upcoming Study Sessions</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100">
                <div className="w-2 h-12 bg-primary-500 rounded-full"></div>
                <div>
                  <h4 className="font-medium text-slate-900">Advanced Mathematics</h4>
                  <p className="text-sm text-slate-500">Today, 2:00 PM - 3:30 PM</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Notes</h3>
          <div className="grid grid-cols-1 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-4 rounded-lg border border-slate-100 hover:border-primary-200 transition-colors">
                <h4 className="font-medium text-slate-900">Thermodynamics Chapter 1</h4>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1">Important laws and formulas for the upcoming exam...</p>
                <div className="flex gap-2 mt-3">
                  <span className="text-[10px] px-2 py-1 bg-slate-100 rounded-full text-slate-600">Physics</span>
                  <span className="text-[10px] px-2 py-1 bg-slate-100 rounded-full text-slate-600">Revision</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
