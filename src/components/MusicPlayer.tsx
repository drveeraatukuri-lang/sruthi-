import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track, DUMMY_TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const percentage = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(percentage);
    }
  };

  const handleTogglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="flex flex-col gap-4 p-6 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center gap-6">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover"
          />
          {isPlaying && (
            <motion.div 
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-blue-500/20" 
            />
          )}
        </motion.div>

        <div className="flex-1">
          <motion.h3 
            key={`${currentTrack.id}-title`}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xl font-bold text-white tracking-tight"
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={`${currentTrack.id}-artist`}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-white/50 text-sm font-medium"
          >
            {currentTrack.artist}
          </motion.p>
          
          <div className="mt-4 flex items-center gap-4">
            <button 
              onClick={handlePrev}
              className="p-2 text-white/70 hover:text-white transition-colors hover:scale-110 active:scale-95"
            >
              <SkipBack size={20} />
            </button>
            
            <button 
              onClick={handleTogglePlay}
              className="w-12 h-12 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            >
              {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" className="ml-1" />}
            </button>
            
            <button 
              onClick={handleNext}
              className="p-2 text-white/70 hover:text-white transition-colors hover:scale-110 active:scale-95"
            >
              <SkipForward size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden mt-2">
        <motion.div 
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 to-purple-500"
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
        />
      </div>

      <div className="flex flex-col gap-2 mt-2">
        <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold px-1">Up Next</p>
        <div className="flex flex-col">
          {DUMMY_TRACKS.map((track, idx) => (
            <button
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`flex items-center gap-3 p-2 rounded-xl transition-all group ${
                idx === currentTrackIndex ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center overflow-hidden">
                 {idx === currentTrackIndex && isPlaying ? (
                   <Music size={14} className="text-blue-400 animate-pulse" />
                 ) : (
                   <img src={track.cover} className="w-full h-full object-cover opacity-50 group-hover:opacity-100" />
                 )}
              </div>
              <div className="text-left overflow-hidden">
                <p className={`text-xs font-semibold truncate ${idx === currentTrackIndex ? 'text-blue-400' : 'text-white/60'}`}>
                  {track.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
