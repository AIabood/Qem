import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  FileText,
  Users,
  TrendingUp,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  Award,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const stats = [
  {
    label: 'Total Exams',
    value: '24',
    sub: '+3 this month',
    icon: FileText,
    color: 'blue',
    bg: 'from-blue-500 to-blue-600',
  },
  {
    label: 'Total Students',
    value: '156',
    sub: '4 classes',
    icon: Users,
    color: 'purple',
    bg: 'from-purple-500 to-purple-600',
  },
  {
    label: 'Avg. Performance',
    value: '78%',
    sub: '+4% from last month',
    icon: TrendingUp,
    color: 'emerald',
    bg: 'from-emerald-500 to-emerald-600',
  },
  {
    label: 'Pass Rate',
    value: '84%',
    sub: 'Above target',
    icon: Award,
    color: 'amber',
    bg: 'from-amber-500 to-orange-500',
  },
];

const recentExams = [
  { id: 1, name: 'Mathematics – Chapter 5', subject: 'Math', date: 'Mar 15, 2026', students: 28, avg: 76, status: 'graded' },
  { id: 2, name: 'Science – Quarterly Exam', subject: 'Science', date: 'Mar 12, 2026', students: 32, avg: 82, status: 'graded' },
  { id: 3, name: 'English Essay – Unit 3', subject: 'English', date: 'Mar 10, 2026', students: 25, avg: 71, status: 'processing' },
  { id: 4, name: 'History Quiz – Chapter 7', subject: 'History', date: 'Mar 08, 2026', students: 30, avg: 68, status: 'graded' },
  { id: 5, name: 'Physics – Lab Assessment', subject: 'Physics', date: 'Mar 05, 2026', students: 22, avg: 79, status: 'pending' },
];

const performanceTrend = [
  { month: 'Oct', avg: 71 },
  { month: 'Nov', avg: 74 },
  { month: 'Dec', avg: 69 },
  { month: 'Jan', avg: 76 },
  { month: 'Feb', avg: 73 },
  { month: 'Mar', avg: 78 },
];

const statusConfig = {
  graded: { label: 'Graded', icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50' },
  processing: { label: 'Processing', icon: Clock, color: 'text-amber-600 bg-amber-50' },
  pending: { label: 'Pending', icon: AlertCircle, color: 'text-slate-500 bg-slate-100' },
};

const subjectColors: Record<string, string> = {
  Math: 'bg-blue-100 text-blue-700',
  Science: 'bg-purple-100 text-purple-700',
  English: 'bg-emerald-100 text-emerald-700',
  History: 'bg-amber-100 text-amber-700',
  Physics: 'bg-rose-100 text-rose-700',
};

export function TeacherDashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-slate-800">Good Morning, Ahmed 👋</h1>
          <p className="text-slate-500 text-sm mt-0.5">Here's what's happening with your classes today.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate('/teacher/upload')}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-xl shadow-lg hover:shadow-blue-200 transition-all text-sm font-semibold cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          Upload New Exam
        </motion.button>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 bg-gradient-to-br ${bg} rounded-xl flex items-center justify-center shadow-sm`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-bold text-slate-800 mb-0.5">{value}</p>
            <p className="text-slate-600 text-sm">{label}</p>
            <p className="text-emerald-600 text-xs mt-1 font-medium">{sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts + Recent exams row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Performance trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="xl:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-slate-800">Performance Trend</h3>
              <p className="text-slate-500 text-xs mt-0.5">Average class scores over 6 months</p>
            </div>
            <span className="text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full font-medium">▲ 7% vs last semester</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={performanceTrend} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 90]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }}
                formatter={(v) => [`${v}%`, 'Average']}
              />
              <Line
                type="monotone"
                dataKey="avg"
                stroke="#3B82F6"
                strokeWidth={2.5}
                dot={{ fill: '#3B82F6', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#1D4ED8' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-slate-800 mb-5">Quick Overview</h3>
          <div className="space-y-4">
            {[
              { label: 'Exams Graded', value: 20, total: 24, color: 'bg-blue-500' },
              { label: 'Students Passed', value: 131, total: 156, color: 'bg-emerald-500' },
              { label: 'AI Reports Done', value: 18, total: 24, color: 'bg-purple-500' },
            ].map(({ label, value, total, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-600">{label}</span>
                  <span className="text-slate-800 font-semibold">{value}/{total}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(value / total) * 100}%` }}
                    transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
                    className={`h-full ${color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <p className="text-slate-600 text-sm mb-3 font-medium">Subject breakdown</p>
            {['Math', 'Science', 'English', 'History'].map((s) => (
              <div key={s} className="flex items-center justify-between py-1.5">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-sm text-slate-600">{s}</span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${subjectColors[s]}`}>Active</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent exams */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h3 className="text-slate-800">Recent Exams</h3>
            <p className="text-slate-500 text-xs mt-0.5">Your latest uploaded and graded exams</p>
          </div>
          <button
            onClick={() => navigate('/teacher/results')}
            className="text-blue-600 text-sm font-medium hover:underline cursor-pointer"
          >
            View all →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left text-xs font-semibold text-slate-500 px-6 py-3 uppercase tracking-wide">Exam</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3 uppercase tracking-wide">Subject</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3 uppercase tracking-wide">Date</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3 uppercase tracking-wide">Students</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3 uppercase tracking-wide">Avg Score</th>
                <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3 uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentExams.map(({ id, name, subject, date, students, avg, status }) => {
                const { label, icon: StatusIcon, color } = statusConfig[status as keyof typeof statusConfig];
                return (
                  <tr key={id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-slate-800">{name}</p>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${subjectColors[subject]}`}>{subject}</span>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-500">{date}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-slate-600">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        {students}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-sm font-semibold ${avg >= 80 ? 'text-emerald-600' : avg >= 60 ? 'text-amber-600' : 'text-red-500'}`}>
                        {avg}%
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full w-fit ${color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
