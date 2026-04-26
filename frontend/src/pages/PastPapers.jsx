import React, { useState, useEffect } from 'react';
import { FileText, Search, Filter, Download, Plus } from 'lucide-react';
import { papersService } from '../services/api';

const PastPapers = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ subject: '', year: '', difficulty: '' });

  useEffect(() => {
    fetchPapers();
  }, [filters]);

  const fetchPapers = async () => {
    setLoading(true);
    try {
      const res = await papersService.getPapers(filters);
      setPapers(res.data);
    } catch (err) {
      console.error('Failed to fetch papers', err);
      // Fallback for demo
      setPapers([
          { id: 1, subject_name: 'Mathematics', year: 2023, difficulty: 'hard', file_url: '#' },
          { id: 2, subject_name: 'Physics', year: 2022, difficulty: 'medium', file_url: '#' },
          { id: 3, subject_name: 'Computer Science', year: 2023, difficulty: 'easy', file_url: '#' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Past Exam Papers</h1>
          <p className="text-slate-500 text-sm mt-1">Access a global library of study resources.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm">
          <Plus size={18} />
          Upload Paper
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px] relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
                type="text"
                placeholder="Search by subject..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                value={filters.subject}
                onChange={(e) => setFilters({...filters, subject: e.target.value})}
            />
        </div>
        <select
            className="px-4 py-2 bg-slate-50 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-primary-500/20 outline-none"
            value={filters.year}
            onChange={(e) => setFilters({...filters, year: e.target.value})}
        >
            <option value="">All Years</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
        </select>
        <select
            className="px-4 py-2 bg-slate-50 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-primary-500/20 outline-none"
            value={filters.difficulty}
            onChange={(e) => setFilters({...filters, difficulty: e.target.value})}
        >
            <option value="">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
        </select>
        <button className="p-2 text-slate-400 hover:text-primary-600 transition-colors">
            <Filter size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
            <div className="col-span-full py-20 text-center text-slate-400">Loading resources...</div>
        ) : papers.length > 0 ? (
            papers.map((paper) => (
                <div key={paper.id} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-primary-200 transition-all group shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center">
                            <FileText size={24} />
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                            paper.difficulty === 'hard' ? 'bg-red-50 text-red-600' :
                            paper.difficulty === 'medium' ? 'bg-orange-50 text-orange-600' :
                            'bg-green-50 text-green-600'
                        }`}>
                            {paper.difficulty}
                        </span>
                    </div>
                    <h3 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{paper.subject_name} - {paper.year}</h3>
                    <p className="text-sm text-slate-500 mt-1">Official past paper for exam preparation.</p>
                    <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                        <span className="text-xs text-slate-400">PDF Document</span>
                        <button className="flex items-center gap-2 text-primary-600 font-bold text-sm hover:underline">
                            <Download size={16} /> Download
                        </button>
                    </div>
                </div>
            ))
        ) : (
            <div className="col-span-full py-20 bg-white rounded-2xl border-2 border-dashed border-slate-100 text-center flex flex-col items-center gap-4">
                <FileText size={48} className="text-slate-100" />
                <p className="text-slate-400 font-medium">No papers found matching your criteria.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default PastPapers;
