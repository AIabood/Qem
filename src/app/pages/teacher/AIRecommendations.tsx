import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  BookOpen,
  Dumbbell,
  Target,
  Star,
  Clock,
  ChevronRight,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Zap,
} from 'lucide-react';

const students = [
  {
    id: 1,
    name: 'Omar Hassan',
    avatar: 'OH',
    score: 45,
    level: 'needs-improvement',
    recommendations: [
      {
        type: 'lesson',
        icon: BookOpen,
        color: 'blue',
        title: 'Extra Algebra Lesson',
        desc: 'Focus on linear equations and factoring polynomials. Recommended 3 sessions this week.',
        priority: 'high',
        duration: '45 min × 3',
      },
      {
        type: 'exercise',
        icon: Dumbbell,
        color: 'purple',
        title: 'Practice Set: Chapter 3–5',
        desc: 'Complete 20 practice problems on derivative rules and integration basics.',
        priority: 'high',
        duration: '60 min',
      },
      {
        type: 'plan',
        icon: Target,
        color: 'amber',
        title: '4-Week Improvement Plan',
        desc: 'Structured study schedule focusing on weakest topics identified by AI analysis.',
        priority: 'medium',
        duration: '4 weeks',
      },
    ],
  },
  {
    id: 6,
    name: 'Nour Al-Din',
    avatar: 'ND',
    score: 38,
    level: 'needs-improvement',
    recommendations: [
      {
        type: 'lesson',
        icon: BookOpen,
        color: 'blue',
        title: 'Foundational Math Review',
        desc: 'Review core concepts in arithmetic and basic algebra before advanced topics.',
        priority: 'high',
        duration: '1 hr × 5',
      },
      {
        type: 'exercise',
        icon: Dumbbell,
        color: 'purple',
        title: 'Adaptive Practice Problems',
        desc: 'AI-curated exercises starting from fundamentals and gradually increasing difficulty.',
        priority: 'high',
        duration: '30 min daily',
      },
    ],
  },
  {
    id: 11,
    name: 'Dina Saleh',
    avatar: 'DS',
    score: 30,
    level: 'needs-improvement',
    recommendations: [
      {
        type: 'plan',
        icon: Target,
        color: 'amber',
        title: 'Intensive Study Plan',
        desc: 'One-on-one tutoring sessions recommended. Focus on exam technique and time management.',
        priority: 'critical',
        duration: '6 weeks',
      },
      {
        type: 'exercise',
        icon: Dumbbell,
        color: 'purple',
        title: 'Past Paper Practice',
        desc: 'Practice with 5 previous exam papers to improve exam strategy and familiarity.',
        priority: 'high',
        duration: '2 hr × 5',
      },
    ],
  },
];

const classRecommendations = [
  {
    icon: AlertTriangle,
    color: 'amber',
    title: 'Review Calculus Concepts',
    desc: '68% of students struggled with Q3 (derivatives). A class-wide review is recommended.',
    impact: 'High Impact',
  },
  {
    icon: BookOpen,
    color: 'blue',
    title: 'Add Practice Sessions for Q7',
    desc: 'System-of-equations questions showed only 35% accuracy. Additional exercises needed.',
    impact: 'High Impact',
  },
  {
    icon: Zap,
    color: 'purple',
    title: 'Introduce Peer Learning Groups',
    desc: 'AI analysis shows top performers can mentor struggling students effectively.',
    impact: 'Medium Impact',
  },
  {
    icon: TrendingUp,
    color: 'emerald',
    title: 'Increase Formative Assessments',
    desc: 'Weekly mini-quizzes can improve retention by up to 23% based on class data.',
    impact: 'Medium Impact',
  },
];

const priorityConfig = {
  critical: 'bg-red-100 text-red-700 border-red-200',
  high: 'bg-amber-100 text-amber-700 border-amber-200',
  medium: 'bg-blue-100 text-blue-700 border-blue-200',
};

const colorConfig = {
  blue: { bg: 'bg-blue-100', icon: 'text-blue-600', border: 'border-blue-100' },
  purple: { bg: 'bg-purple-100', icon: 'text-purple-600', border: 'border-purple-100' },
  amber: { bg: 'bg-amber-100', icon: 'text-amber-600', border: 'border-amber-100' },
  emerald: { bg: 'bg-emerald-100', icon: 'text-emerald-600', border: 'border-emerald-100' },
};

export function AIRecommendations() {
  const [selectedStudent, setSelectedStudent] = useState(students[0]);
  const [completedRecs, setCompletedRecs] = useState<Set<string>>(new Set());

  const toggleComplete = (key: string) => {
    setCompletedRecs((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-slate-800">AI Recommendations</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Personalized improvement plans generated by our AI engine for each student.
          </p>
        </div>
      </div>

      {/* AI powered badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-950 to-blue-800 rounded-2xl p-5 flex items-center gap-4"
      >
        <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-cyan-300" />
        </div>
        <div className="flex-1">
          <p className="text-white font-semibold text-sm">AI Analysis Complete</p>
          <p className="text-blue-200 text-xs mt-0.5">
            Based on exam results, OCR data, and historical performance, the AI has generated personalized plans for{' '}
            <strong className="text-white">3 students</strong> who need support.
          </p>
        </div>
        <div className="text-right">
          <p className="text-white font-bold text-xl">3</p>
          <p className="text-blue-300 text-xs">Students flagged</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Student selector */}
        <div className="xl:col-span-1 space-y-3">
          <h3 className="text-slate-800">Students Needing Support</h3>
          {students.map((s, i) => (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedStudent(s)}
              className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                selectedStudent.id === s.id
                  ? 'border-blue-400 bg-blue-50 shadow-sm'
                  : 'border-slate-100 bg-white hover:border-blue-200 hover:shadow-sm'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-red-400 to-rose-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                {s.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">{s.name}</p>
                <p className="text-xs text-slate-500">Score: {s.score}%</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-100">
                  At Risk
                </span>
                <span className="text-xs text-slate-400">{s.recommendations.length} plans</span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-colors flex-shrink-0 ${selectedStudent.id === s.id ? 'text-blue-500' : 'text-slate-300'}`} />
            </motion.button>
          ))}
        </div>

        {/* Recommendations for selected student */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-800">Plans for {selectedStudent.name}</h3>
            <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              {completedRecs.size}/{selectedStudent.recommendations.length} completed
            </span>
          </div>

          {selectedStudent.recommendations.map((rec, i) => {
            const key = `${selectedStudent.id}-${i}`;
            const done = completedRecs.has(key);
            const { bg, icon: iconColor, border } = colorConfig[rec.color as keyof typeof colorConfig];
            const Icon = rec.icon;

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white rounded-2xl p-5 shadow-sm border ${border} transition-all ${done ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className={`text-sm font-semibold ${done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {rec.title}
                      </p>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full border flex-shrink-0 ${priorityConfig[rec.priority as keyof typeof priorityConfig]}`}>
                        {rec.priority}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{rec.desc}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />
                        {rec.duration}
                      </div>
                      <button
                        onClick={() => toggleComplete(key)}
                        className={`flex items-center gap-1 text-xs font-medium transition-colors cursor-pointer ${
                          done ? 'text-emerald-600' : 'text-slate-400 hover:text-blue-600'
                        }`}
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        {done ? 'Completed' : 'Mark as done'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Class-wide recommendations */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-4 h-4 text-amber-500" />
          <h3 className="text-slate-800">Class-Wide Recommendations</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {classRecommendations.map(({ icon: Icon, color, title, desc, impact }, i) => {
            const { bg, icon: iconColor } = colorConfig[color as keyof typeof colorConfig];
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="text-sm font-semibold text-slate-800">{title}</p>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${
                        impact.startsWith('High') ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {impact}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
