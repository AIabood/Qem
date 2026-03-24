import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, TrendingUp, TrendingDown, Minus, ChevronRight, Users } from 'lucide-react';

type Level = 'excellent' | 'average' | 'needs-improvement';

const allStudents = [
  { id: 1, name: 'Ahmed Al-Rashid', avatar: 'AR', score: 92, prev: 87, level: 'excellent' as Level, subject: 'Math', grade: 'Grade 10', trend: 'up' },
  { id: 2, name: 'Sara Abdullah', avatar: 'SA', score: 76, prev: 78, level: 'average' as Level, subject: 'Math', grade: 'Grade 10', trend: 'down' },
  { id: 3, name: 'Omar Hassan', avatar: 'OH', score: 45, prev: 41, level: 'needs-improvement' as Level, subject: 'Math', grade: 'Grade 10', trend: 'up' },
  { id: 4, name: 'Fatima Al-Zahra', avatar: 'FZ', score: 88, prev: 88, level: 'excellent' as Level, subject: 'Math', grade: 'Grade 10', trend: 'same' },
  { id: 5, name: 'Khalid Mansour', avatar: 'KM', score: 63, prev: 58, level: 'average' as Level, subject: 'Math', grade: 'Grade 10', trend: 'up' },
  { id: 6, name: 'Nour Al-Din', avatar: 'ND', score: 38, prev: 43, level: 'needs-improvement' as Level, subject: 'Math', grade: 'Grade 10', trend: 'down' },
  { id: 7, name: 'Layla Ibrahim', avatar: 'LI', score: 95, prev: 91, level: 'excellent' as Level, subject: 'Math', grade: 'Grade 10', trend: 'up' },
  { id: 8, name: 'Youssef Samir', avatar: 'YS', score: 70, prev: 72, level: 'average' as Level, subject: 'Math', grade: 'Grade 10', trend: 'down' },
  { id: 9, name: 'Hana Al-Qasim', avatar: 'HQ', score: 81, prev: 74, level: 'excellent' as Level, subject: 'Math', grade: 'Grade 10', trend: 'up' },
  { id: 10, name: 'Rami Younis', avatar: 'RY', score: 55, prev: 55, level: 'average' as Level, subject: 'Math', grade: 'Grade 10', trend: 'same' },
  { id: 11, name: 'Dina Saleh', avatar: 'DS', score: 30, prev: 35, level: 'needs-improvement' as Level, subject: 'Math', grade: 'Grade 10', trend: 'down' },
  { id: 12, name: 'Tariq Mohammed', avatar: 'TM', score: 84, prev: 79, level: 'excellent' as Level, subject: 'Math', grade: 'Grade 10', trend: 'up' },
];

const levelConfig = {
  excellent: {
    label: 'Excellent',
    arabicLabel: 'ممتاز',
    color: 'text-emerald-700 bg-emerald-100 border-emerald-200',
    dot: 'bg-emerald-500',
    card: 'border-l-emerald-400',
    avatar: 'from-emerald-400 to-emerald-600',
  },
  average: {
    label: 'Average',
    arabicLabel: 'متوسط',
    color: 'text-amber-700 bg-amber-100 border-amber-200',
    dot: 'bg-amber-500',
    card: 'border-l-amber-400',
    avatar: 'from-amber-400 to-orange-500',
  },
  'needs-improvement': {
    label: 'Needs Improvement',
    arabicLabel: 'يحتاج تحسين',
    color: 'text-red-600 bg-red-50 border-red-200',
    dot: 'bg-red-500',
    card: 'border-l-red-400',
    avatar: 'from-red-400 to-rose-500',
  },
};

export function StudentPerformance() {
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState<Level | 'all'>('all');

  const filtered = allStudents.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchLevel = filterLevel === 'all' || s.level === filterLevel;
    return matchSearch && matchLevel;
  });

  const counts = {
    excellent: allStudents.filter((s) => s.level === 'excellent').length,
    average: allStudents.filter((s) => s.level === 'average').length,
    'needs-improvement': allStudents.filter((s) => s.level === 'needs-improvement').length,
  };

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-slate-800">Student Performance</h1>
        <p className="text-slate-500 text-sm mt-0.5">Track individual student progress and performance levels.</p>
      </div>

      {/* Summary pills */}
      <div className="flex flex-wrap gap-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-sm border border-slate-100"
        >
          <Users className="w-4 h-4 text-slate-400" />
          <span className="text-sm font-semibold text-slate-700">{allStudents.length}</span>
          <span className="text-xs text-slate-500">Total Students</span>
        </motion.div>
        {(['excellent', 'average', 'needs-improvement'] as Level[]).map((level, i) => {
          const { label, dot, color } = levelConfig[level];
          return (
            <motion.div
              key={level}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (i + 1) * 0.07 }}
              className="flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-sm border border-slate-100"
            >
              <div className={`w-2.5 h-2.5 rounded-full ${dot}`} />
              <span className="text-sm font-semibold text-slate-700">{counts[level]}</span>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${color}`}>{label}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Search & filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-400 transition-colors shadow-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <div className="flex gap-1.5">
            {(['all', 'excellent', 'average', 'needs-improvement'] as (Level | 'all')[]).map((level) => {
              const label = level === 'all' ? 'All' : levelConfig[level].label.split(' ')[0];
              return (
                <button
                  key={level}
                  onClick={() => setFilterLevel(level)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    filterLevel === level
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Students grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((student, i) => {
          const { color, card, avatar } = levelConfig[student.level];
          const diff = student.score - student.prev;
          return (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`bg-white rounded-2xl p-5 shadow-sm border border-slate-100 border-l-4 ${card} hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start gap-3">
                {/* Avatar */}
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${avatar} flex items-center justify-center text-white text-sm font-bold shadow-sm flex-shrink-0`}>
                  {student.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-800 truncate">{student.name}</p>
                      <p className="text-xs text-slate-500">{student.grade}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0 mt-0.5" />
                  </div>
                </div>
              </div>

              {/* Score bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-500">Score</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-slate-800">{student.score}%</span>
                    <span className={`flex items-center gap-0.5 text-xs font-medium ${
                      diff > 0 ? 'text-emerald-600' : diff < 0 ? 'text-red-500' : 'text-slate-400'
                    }`}>
                      {diff > 0 ? <TrendingUp className="w-3 h-3" /> : diff < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                      {Math.abs(diff)}%
                    </span>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${student.score}%` }}
                    transition={{ delay: i * 0.04 + 0.3, duration: 0.8 }}
                    className={`h-full rounded-full ${
                      student.level === 'excellent' ? 'bg-gradient-to-r from-emerald-400 to-emerald-600' :
                      student.level === 'average' ? 'bg-gradient-to-r from-amber-400 to-amber-500' :
                      'bg-gradient-to-r from-red-400 to-red-500'
                    }`}
                  />
                </div>
              </div>

              {/* Level badge */}
              <div className="mt-3">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${color}`}>
                  {levelConfig[student.level].label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No students found matching your search.</p>
        </div>
      )}
    </div>
  );
}
