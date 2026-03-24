import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Sparkles, Brain, FileText, BarChart2 } from 'lucide-react';

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/login'), 3500);
    return () => clearTimeout(timer);
  }, [navigate]);

  const features = [
    { icon: Brain, label: 'AI Powered' },
    { icon: FileText, label: 'OCR Scanning' },
    { icon: BarChart2, label: 'Analytics' },
    { icon: Sparkles, label: 'Smart Reports' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-900/40 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-[-5%] w-[200px] h-[200px] bg-cyan-400/10 rounded-full blur-2xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center gap-6 z-10 px-6"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="relative"
        >
          <div className="w-28 h-28 bg-white/15 backdrop-blur-sm rounded-3xl flex items-center justify-center border border-white/25 shadow-2xl">
            <span className="text-white font-black" style={{ fontSize: '3.5rem', fontFamily: 'Georgia, serif' }}>
              Q
            </span>
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
        </motion.div>

        {/* App name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-white font-black tracking-tight" style={{ fontSize: '3.5rem', lineHeight: 1.1 }}>
            Maqyas
          </h1>
          <p className="text-blue-200 mt-1" style={{ fontSize: '1.5rem', fontFamily: 'Georgia, serif' }}>
            مقياس
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-blue-100 text-xl font-light italic">
            "Smart Grading… Smarter Learning"
          </p>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-wrap gap-3 justify-center mt-2"
        >
          {features.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2"
            >
              <Icon className="w-4 h-4 text-cyan-300" />
              <span className="text-white/90 text-sm">{label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Loading bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="w-56 mt-4"
        >
          <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 1.4, duration: 2.1, ease: 'linear' }}
              className="h-full bg-gradient-to-r from-cyan-400 to-white rounded-full"
            />
          </div>
          <p className="text-white/50 text-xs text-center mt-2">Initializing AI engine...</p>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/login')}
          className="mt-2 px-10 py-3.5 bg-white text-blue-800 rounded-full font-bold shadow-xl hover:bg-blue-50 transition-colors cursor-pointer"
        >
          Get Started →
        </motion.button>
      </motion.div>

      {/* Bottom text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 text-white/30 text-xs tracking-widest uppercase"
      >
        Powered by AI • OCR • NLP • Machine Learning
      </motion.p>
    </div>
  );
}
