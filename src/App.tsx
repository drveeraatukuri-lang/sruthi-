import React from 'react';
import { motion } from 'motion/react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';
import { Music, Gamepad2, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-8 lg:py-16">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-blue-400 font-bold tracking-widest text-xs uppercase"
            >
              <Sparkles size={14} />
              AI Studio Showcase
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black tracking-tighter leading-none"
            >
              NEON <span className="text-white/20">RHYTHM</span>
            </motion.h1>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-4"
          >
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl backdrop-blur-md transition-colors hover:border-white/20">
              <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                <Music size={20} />
              </div>
              <div>
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Audio Mode</p>
                <p className="text-sm font-bold">STEREO ACTIVE</p>
              </div>
            </div>
            
            <div className="hidden sm:flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl backdrop-blur-md">
              <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                <Gamepad2 size={20} />
              </div>
              <div>
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Arcade Status</p>
                <p className="text-sm font-bold">READY TO PLAY</p>
              </div>
            </div>
          </motion.div>
        </header>

        {/* Main Grid Layout */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Area - Music Player */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-4 space-y-8"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Integrated Player</h2>
              </div>
              <MusicPlayer />
            </div>

            <div className="p-6 bg-white/5 border border-white/5 rounded-3xl space-y-4 hidden lg:block">
              <h3 className="text-sm font-black tracking-tight">GAME CONTROLS</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-center">
                  <p className="text-[10px] text-white/30 font-bold mb-1">MOVEMENTS</p>
                  <p className="text-xs font-mono">ARROWS</p>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 text-center">
                  <p className="text-[10px] text-white/30 font-bold mb-1">PAUSE</p>
                  <p className="text-xs font-mono">SPACE</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Core Content Area - Snake Game */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-8 bg-gradient-to-br from-white/[0.03] to-transparent rounded-[40px] p-4 sm:p-8 lg:p-12 border border-white/5 shadow-2xl relative"
          >
            {/* Artistic Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-12 text-center space-y-2">
                <h2 className="text-3xl font-black tracking-tight italic">SNAKE <span className="text-blue-500">ENGINE v2.0</span></h2>
                <p className="text-white/40 text-sm max-w-md mx-auto">
                  Play the classic game with high-fidelity neon visuals while listening to your favorite AI curated tracks.
                </p>
              </div>

              <SnakeGame />
            </div>
          </motion.div>
        </main>
        
        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20">
          <p className="text-xs font-medium tracking-widest uppercase">© 2026 NEON RHYTHM INTERACTIVE</p>
          <div className="flex gap-8 text-[10px] font-bold tracking-[0.3em] uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Credits</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
