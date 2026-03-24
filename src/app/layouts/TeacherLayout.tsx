import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  Upload,
  BarChart2,
  Users,
  Brain,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
  Bell,
  ChevronRight,
} from 'lucide-react';

const navItems = [
  { to: '/teacher', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/teacher/upload', icon: Upload, label: 'Upload Exam', end: false },
  { to: '/teacher/results', icon: BarChart2, label: 'Results & Analytics', end: false },
  { to: '/teacher/students', icon: Users, label: 'Student Performance', end: false },
  { to: '/teacher/recommendations', icon: Brain, label: 'AI Recommendations', end: false },
];

export function TeacherLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative z-30 h-full flex flex-col w-64 bg-gradient-to-b from-blue-950 to-blue-900 shadow-2xl transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center border border-white/20 relative">
            <span className="text-white font-black text-xl" style={{ fontFamily: 'Georgia, serif' }}>Q</span>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full flex items-center justify-center">
              <Sparkles className="w-2.5 h-2.5 text-white" />
            </div>
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-tight">Maqyas</p>
            <p className="text-blue-300 text-xs">Teacher Portal</p>
          </div>
          <button
            className="ml-auto lg:hidden text-white/60 hover:text-white cursor-pointer"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="text-blue-400/60 text-[10px] font-semibold uppercase tracking-widest px-3 mb-3">
            Main Menu
          </p>
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm group ${
                  isActive
                    ? 'bg-white/15 text-white shadow-sm'
                    : 'text-blue-200 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      isActive ? 'bg-blue-500 shadow-lg shadow-blue-500/40' : 'bg-white/10 group-hover:bg-white/15'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="flex-1">{label}</span>
                  {isActive && <ChevronRight className="w-4 h-4 opacity-60" />}
                </>
              )}
            </NavLink>
          ))}

          <div className="pt-4 mt-4 border-t border-white/10">
            <p className="text-blue-400/60 text-[10px] font-semibold uppercase tracking-widest px-3 mb-3">
              Settings
            </p>
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-blue-200 hover:bg-white/8 hover:text-white transition-all text-sm w-full group cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/15">
                <Settings className="w-4 h-4" />
              </div>
              Settings
            </button>
          </div>
        </nav>

        {/* User profile */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 bg-white/8 rounded-xl px-3 py-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold text-sm shadow">
              AM
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">Ahmed Mohammed</p>
              <p className="text-blue-300 text-xs truncate">Math Teacher</p>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="text-blue-400 hover:text-white transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3.5 flex items-center gap-4 shadow-sm">
          <button
            className="lg:hidden text-slate-600 hover:text-slate-900 cursor-pointer"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow">
              AM
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
