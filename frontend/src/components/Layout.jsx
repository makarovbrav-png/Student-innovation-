import React from 'react';
import { Sidebar, MusicPlayer } from '../components';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 flex flex-col pb-24">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
          <h2 className="text-lg font-semibold text-slate-800">Welcome back, Student!</h2>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
              Quick Action
            </button>
          </div>
        </header>
        <div className="p-8">
            <Outlet />
        </div>
      </main>
      <MusicPlayer />
    </div>
  );
};

export default Layout;
