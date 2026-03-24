import { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Cell,
} from 'recharts';
import { TrendingUp, Users, AlertTriangle, Award, ChevronDown } from 'lucide-react';

const exams = [
  { id: 1, name: 'Mathematics – Chapter 5' },
  { id: 2, name: 'Science – Quarterly Exam' },
  { id: 3, name: 'English Essay – Unit 3' },
];

const scoreDistribution = [
  { range: '0–20', count: 1, fill: '#FCA5A5' },
  { range: '21–40', count: 3, fill: '#FCA5A5' },
  { range: '41–60', count: 8, fill: '#FCD34D' },
  { range: '61–70', count: 10, fill: '#FCD34D' },
  { range: '71–80', count: 18, fill: '#6EE7B7' },
  { range: '81–90', count: 12, fill: '#34D399' },
  { range: '91–100', count: 7, fill: '#10B981' },
];

const difficultQuestions = [
  { q: 'Q3', text: 'Differentiate f(x) = x³ + 2x² – 5x', correctRate: 28, wrong: 72 },
  { q: 'Q7', text: 'Solve the system of equations with 3 variables', correctRate: 35, wrong: 65 },
  { q: 'Q12', text: 'Apply the quadratic formula to find roots', correctRate: 41, wrong: 59 },
  { q: 'Q5', text: 'Identify the geometric series convergence', correctRate: 45, wrong: 55 },
  { q: 'Q9', text: 'Calculate the area under a curve (integral)', correctRate: 52, wrong: 48 },
];

const subjectRadar = [
  { subject: 'Problem Solving', A: 78 },
  { subject: 'Memorization', A: 85 },
  { subject: 'Application', A: 65 },
  { subject: 'Analysis', A: 72 },
  { subject: 'Comprehension', A: 80 },
  { subject: 'Critical Thinking', A: 60 },
];

function CircularProgress({ value, size = 140, stroke = 12, color = '#1D4ED8' }: {
  value: number; size?: number; stroke?: number; color?: string;
}) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EFF6FF" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1s ease' }}
      />
    </svg>
  );
}

export function ResultsAnalytics() {
  const [selectedExam, setSelectedExam] = useState(exams[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const avgScore = 76;
  const passRate = 86;
  const totalStudents = 28;

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-slate-800">Results & Analytics</h1>
          <p className="text-slate-500 text-sm mt-0.5">Detailed performance analysis for selected exam.</p>
        </div>
        {/* Exam selector */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 font-medium hover:border-blue-300 transition-colors cursor-pointer shadow-sm"
          >
            {selectedExam.name}
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 z-10 overflow-hidden">
              {exams.map((e) => (
                <button
                  key={e.id}
                  onClick={() => { setSelectedExam(e); setDropdownOpen(false); }}
                  className={`w-full text-left px-4 py-3 text-sm transition-colors cursor-pointer ${
                    selectedExam.id === e.id ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {e.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Average Score', value: `${avgScore}%`, sub: 'Class performance', color: 'blue', icon: TrendingUp },
          { label: 'Total Students', value: totalStudents, sub: 'Participated', color: 'purple', icon: Users },
          { label: 'Pass Rate', value: `${passRate}%`, sub: `${Math.round(totalStudents * passRate / 100)} passed`, color: 'emerald', icon: Award },
          { label: 'At Risk', value: 4, sub: 'Need support', color: 'red', icon: AlertTriangle },
        ].map(({ label, value, sub, color, icon: Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100"
          >
            <div className={`w-9 h-9 rounded-xl mb-3 flex items-center justify-center ${
              color === 'blue' ? 'bg-blue-100' :
              color === 'purple' ? 'bg-purple-100' :
              color === 'emerald' ? 'bg-emerald-100' : 'bg-red-100'
            }`}>
              <Icon className={`w-4 h-4 ${
                color === 'blue' ? 'text-blue-600' :
                color === 'purple' ? 'text-purple-600' :
                color === 'emerald' ? 'text-emerald-600' : 'text-red-500'
              }`} />
            </div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-slate-600 text-sm">{label}</p>
            <p className="text-slate-400 text-xs mt-0.5">{sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Main analytics row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Circular score + pass rate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-5">Score Overview</h3>
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <CircularProgress value={avgScore} size={140} stroke={12} color="#1D4ED8" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-blue-700">{avgScore}%</span>
                <span className="text-xs text-slate-500">Avg Score</span>
              </div>
            </div>
            <div className="w-full">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600">Pass Rate</span>
                <span className="font-semibold text-emerald-600">{passRate}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${passRate}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>0%</span>
                <span>Target: 75%</span>
                <span>100%</span>
              </div>
            </div>
            <div className="w-full grid grid-cols-3 gap-2">
              {[
                { label: 'Excellent', pct: 34, color: 'bg-emerald-500' },
                { label: 'Average', pct: 52, color: 'bg-amber-400' },
                { label: 'Poor', pct: 14, color: 'bg-red-400' },
              ].map(({ label, pct, color }) => (
                <div key={label} className="text-center">
                  <div className={`w-3 h-3 ${color} rounded-full mx-auto mb-1`} />
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="text-sm font-bold text-slate-700">{pct}%</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Score distribution chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-1">Score Distribution</h3>
          <p className="text-slate-500 text-xs mb-5">Number of students per score range</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={scoreDistribution} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }}
                formatter={(v) => [v, 'Students']}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {scoreDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Most difficult questions + Radar chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Difficult questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="text-slate-800">Most Difficult Questions</h3>
          </div>
          <div className="space-y-4">
            {difficultQuestions.map(({ q, text, correctRate, wrong }) => (
              <div key={q} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-red-500">{q}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 truncate">{text}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-400 rounded-full"
                        style={{ width: `${wrong}%` }}
                      />
                    </div>
                    <span className="text-xs text-red-500 font-medium flex-shrink-0">{wrong}% wrong</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-emerald-600">{correctRate}%</p>
                  <p className="text-xs text-slate-400">correct</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skill radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-1">Skill Analysis</h3>
          <p className="text-slate-500 text-xs mb-2">Class average by skill type</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={subjectRadar} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#94A3B8' }} />
              <Radar dataKey="A" stroke="#1D4ED8" fill="#1D4ED8" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}