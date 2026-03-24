import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
  Bell,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/classes', icon: BookOpen, label: 'Classes', end: false },
  { to: '/admin/teachers', icon: Users, label: 'Teachers', end: false },
  { to: '/admin/analytics', icon: TrendingUp, label: 'Analytics', end: false },
];

export function AdminLayout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside
        className={`fixed lg:relative z-30 h-full flex flex-col w-64 bg-gradient-to-b from-purple-950 to-purple-900 shadow-2xl transition-transform duration-300 ${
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
            <p className="text-purple-300 text-xs">Admin Portal</p>
          </div>
          <button className="ml-auto lg:hidden text-white/60 hover:text-white cursor-pointer" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role badge */}
        <div className="mx-4 my-3 flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
          <ShieldCheck className="w-4 h-4 text-purple-300" />
          <span className="text-purple-200 text-xs font-medium">School Administrator</span>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm group ${
                  isActive ? 'bg-white/15 text-white' : 'text-purple-200 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${isActive ? 'bg-purple-500 shadow-lg' : 'bg-white/10 group-hover:bg-white/15'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="flex-1">{label}</span>
                  {isActive && <ChevronRight className="w-4 h-4 opacity-60" />}
                </>
              )}
            </NavLink>
          ))}
          <div className="pt-4 mt-4 border-t border-white/10">
            <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-purple-200 hover:bg-white/8 hover:text-white transition-all text-sm w-full group cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/15">
                <Settings className="w-4 h-4" />
              </div>
              Settings
            </button>
          </div>
        </nav>

        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 bg-white/8 rounded-xl px-3 py-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
              KA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">Khalid Al-Amri</p>
              <p className="text-purple-300 text-xs">School Admin</p>
            </div>
            <button onClick={() => navigate('/login')} className="text-purple-400 hover:text-white transition-colors cursor-pointer">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3.5 flex items-center gap-4 shadow-sm">
          <button className="lg:hidden text-slate-600 hover:text-slate-900 cursor-pointer" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-200 cursor-pointer">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-400 rounded-xl flex items-center justify-center text-white text-sm font-bold">
              KA
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
