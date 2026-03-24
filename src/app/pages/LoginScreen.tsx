import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, GraduationCap, Users, ShieldCheck, Sparkles } from 'lucide-react';

type Role = 'teacher' | 'student' | 'admin';

const roles = [
  { id: 'teacher' as Role, label: 'Teacher', arabicLabel: 'معلم', icon: GraduationCap, color: 'blue', path: '/teacher' },
  { id: 'student' as Role, label: 'Student', arabicLabel: 'طالب', icon: Users, color: 'green', path: '/teacher/students' },
  { id: 'admin' as Role, label: 'Admin', arabicLabel: 'مدير', icon: ShieldCheck, color: 'purple', path: '/admin' },
];

export function LoginScreen() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>('teacher');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    const role = roles.find((r) => r.id === selectedRole)!;
    setTimeout(() => {
      navigate(role.path);
    }, 1200);
  };

  const roleColorMap: Record<string, string> = {
    blue: 'bg-blue-600 text-white border-blue-600',
    green: 'bg-emerald-600 text-white border-emerald-600',
    purple: 'bg-purple-600 text-white border-purple-600',
  };

  const roleOutlineMap: Record<string, string> = {
    blue: 'border-blue-200 text-blue-700 hover:border-blue-400 hover:bg-blue-50',
    green: 'border-emerald-200 text-emerald-700 hover:border-emerald-400 hover:bg-emerald-50',
    purple: 'border-purple-200 text-purple-700 hover:border-purple-400 hover:bg-purple-50',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-900/30 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/25 mb-4 relative">
            <span className="text-white font-black text-3xl" style={{ fontFamily: 'Georgia, serif' }}>Q</span>
            <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
          </div>
          <h1 className="text-white font-black text-3xl">Maqyas</h1>
          <p className="text-blue-200 text-sm mt-1">Smart Grading Platform</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-slate-800 mb-1" style={{ fontSize: '1.375rem' }}>Welcome Back</h2>
          <p className="text-slate-500 text-sm mb-6">Sign in to continue to your dashboard</p>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="text-slate-700 text-sm mb-3 block">Select your role</label>
            <div className="grid grid-cols-3 gap-2">
              {roles.map(({ id, label, arabicLabel, icon: Icon, color }) => {
                const isSelected = selectedRole === id;
                return (
                  <button
                    key={id}
                    onClick={() => setSelectedRole(id)}
                    className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border-2 transition-all cursor-pointer ${
                      isSelected ? roleColorMap[color] : `bg-white ${roleOutlineMap[color]}`
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-semibold">{label}</span>
                    <span className="text-[10px] opacity-75">{arabicLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Email input */}
          <div className="mb-4">
            <label className="text-slate-700 text-sm mb-2 block">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@school.edu"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors text-sm"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-slate-700 text-sm">Password</label>
              <button className="text-blue-600 text-xs hover:underline cursor-pointer">Forgot password?</button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors text-sm"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full py-3.5 bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-blue-200 transition-all cursor-pointer disabled:opacity-70"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </span>
            ) : (
              `Sign in as ${roles.find((r) => r.id === selectedRole)?.label}`
            )}
          </motion.button>

          <p className="text-center text-slate-400 text-xs mt-4">
            Demo: Click "Sign in" to explore the platform
          </p>
        </div>
      </motion.div>
    </div>
  );
}
