import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, BookOpen, Layers, MessageSquare, Music, User, FileText } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Calendar, label: 'Study Planner', path: '/planner' },
    { icon: BookOpen, label: 'Notes', path: '/notes' },
    { icon: Layers, label: 'Flashcards', path: '/flashcards' },
    { icon: FileText, label: 'Past Papers', path: '/papers' },
    { icon: MessageSquare, label: 'Social', path: '/social' },
    { icon: Music, label: 'Music', path: '/music' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary-600">SmartStudent</h1>
      </div>
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600 font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-200">
        <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white">
                <User size={16} />
            </div>
            <div>
                <p className="text-sm font-medium text-slate-900">Student User</p>
                <p className="text-xs text-slate-500">Go Premium</p>
            </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
