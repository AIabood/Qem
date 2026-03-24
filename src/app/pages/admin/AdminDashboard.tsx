import { motion } from 'motion/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import {
  School,
  Users,
  GraduationCap,
  FileText,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Award,
  AlertTriangle,
} from 'lucide-react';

const stats = [
  { label: 'Total Schools', value: '1', sub: 'Al-Noor School', icon: School, bg: 'from-blue-500 to-blue-600' },
  { label: 'Total Teachers', value: '18', sub: '+2 this year', icon: GraduationCap, bg: 'from-purple-500 to-purple-600' },
  { label: 'Total Students', value: '520', sub: '12 classes', icon: Users, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'Exams Graded', value: '142', sub: 'This semester', icon: FileText, bg: 'from-amber-500 to-orange-500' },
];

const classComparison = [
  { class: 'Grade 7A', math: 72, science: 68, english: 80 },
  { class: 'Grade 7B', math: 65, science: 74, english: 77 },
  { class: 'Grade 8A', math: 80, science: 78, english: 73 },
  { class: 'Grade 8B', math: 76, science: 82, english: 79 },
  { class: 'Grade 9A', math: 85, science: 80, english: 84 },
  { class: 'Grade 9B', math: 79, science: 75, english: 82 },
  { class: 'Grade 10A', math: 78, science: 76, english: 71 },
];

const performanceTrend = [
  { month: 'Sep', avg: 68 },
  { month: 'Oct', avg: 71 },
  { month: 'Nov', avg: 70 },
  { month: 'Dec', avg: 73 },
  { month: 'Jan', avg: 75 },
  { month: 'Feb', avg: 74 },
  { month: 'Mar', avg: 78 },
];

const subjectPerformance = [
  { subject: 'Mathematics', avg: 76, target: 80, trend: 'up', diff: 4 },
  { subject: 'Science', avg: 79, target: 80, trend: 'up', diff: 2 },
  { subject: 'English', avg: 81, target: 80, trend: 'up', diff: 6 },
  { subject: 'History', avg: 68, target: 75, trend: 'down', diff: 3 },
  { subject: 'Physics', avg: 72, target: 78, trend: 'up', diff: 1 },
  { subject: 'Chemistry', avg: 65, target: 75, trend: 'down', diff: 5 },
];

const topTeachers = [
  { name: 'Amira Khalil', subject: 'English', avgScore: 84, students: 62, avatar: 'AK' },
  { name: 'Saad Al-Otaibi', subject: 'Science', avgScore: 82, students: 58, avatar: 'SO' },
  { name: 'Ahmed Mohammed', subject: 'Mathematics', avgScore: 78, students: 60, avatar: 'AM' },
  { name: 'Rania Ibrahim', subject: 'History', avgScore: 74, students: 55, avatar: 'RI' },
];

const avatarColors = ['from-blue-400 to-blue-600', 'from-emerald-400 to-emerald-600', 'from-purple-400 to-purple-600', 'from-amber-400 to-orange-500'];

export function AdminDashboard() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-slate-800">School Overview</h1>
        <p className="text-slate-500 text-sm mt-0.5">Al-Noor School – Academic performance dashboard for Spring 2026.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${bg} rounded-xl flex items-center justify-center shadow-sm`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-slate-600 text-sm">{label}</p>
            <p className="text-slate-400 text-xs mt-0.5">{sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Class comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-slate-800">Class Comparison</h3>
              <p className="text-slate-500 text-xs mt-0.5">Average score by class and subject</p>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />Math</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500 inline-block" />Science</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />English</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={classComparison} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="class" tick={{ fontSize: 9, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 100]} tick={{ fontSize: 9, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '11px' }}
              />
              <Bar dataKey="math" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Math" />
              <Bar dataKey="science" fill="#A855F7" radius={[4, 4, 0, 0]} name="Science" />
              <Bar dataKey="english" fill="#10B981" radius={[4, 4, 0, 0]} name="English" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Performance trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-slate-800">School-Wide Trend</h3>
              <p className="text-slate-500 text-xs mt-0.5">Overall average score over semester</p>
            </div>
            <span className="text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full font-medium">▲ 10pts this year</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={performanceTrend} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 85]} tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }}
                formatter={(v) => [`${v}%`, 'Avg Score']}
              />
              <Line type="monotone" dataKey="avg" stroke="#7C3AED" strokeWidth={2.5} dot={{ fill: '#7C3AED', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Subject performance + Top teachers */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Subject performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-5">Subject Performance vs Target</h3>
          <div className="space-y-4">
            {subjectPerformance.map(({ subject, avg, target, trend, diff }) => (
              <div key={subject}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-slate-700">{subject}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">Target: {target}%</span>
                    <div className={`flex items-center gap-0.5 text-xs font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
                      {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {diff}%
                    </div>
                    <span className="text-sm font-bold text-slate-800 w-8 text-right">{avg}%</span>
                  </div>
                </div>
                <div className="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${avg}%` }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className={`h-full rounded-full ${avg >= target ? 'bg-emerald-400' : 'bg-amber-400'}`}
                  />
                  {/* Target marker */}
                  <div
                    className="absolute top-0 w-0.5 h-full bg-slate-400"
                    style={{ left: `${target}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top teachers + alerts */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
          >
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-4 h-4 text-amber-500" />
              <h3 className="text-slate-800">Top Performing Teachers</h3>
            </div>
            <div className="space-y-3">
              {topTeachers.map(({ name, subject, avgScore, students, avatar }, i) => (
                <div key={name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="relative">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${avatarColors[i]} flex items-center justify-center text-white text-sm font-bold`}>
                      {avatar}
                    </div>
                    {i === 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center text-white text-[9px] font-bold">
                        #1
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{name}</p>
                    <p className="text-xs text-slate-500">{subject} · {students} students</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-800">{avgScore}%</p>
                    <p className="text-xs text-emerald-600">avg score</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-amber-50 border border-amber-100 rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <h3 className="text-amber-800" style={{ fontSize: '1rem' }}>Admin Alerts</h3>
            </div>
            <div className="space-y-2">
              {[
                'Chemistry class average (65%) is below school target of 75%.',
                'History scores dropped 3% this month – review recommended.',
                'Grade 7B Math results pending teacher review.',
              ].map((alert, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-amber-700">
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                  {alert}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
