import React, { useState, useEffect, useCallback } from 'react';
import { TimerMode } from './types';
import { 
  HourglassIcon, 
  SettingsIcon, 
  PlayIcon, 
  PauseIcon, 
  StatsIcon, 
  SoundIcon 
} from './components/Icons';
import { IconButton } from './components/Button';

const FOCUS_TIME = 25 * 60; // 25 minutes in seconds

export default function App() {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = useCallback(() => {
    setIsActive((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTimeLeft(FOCUS_TIME);
  }, []);

  useEffect(() => {
    // Use ReturnType<typeof setInterval> to be environment-agnostic (works for both Node and Browser types)
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (interval) clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050608] font-sans text-white selection:bg-blue-500/30">
      
      {/* Background Gradients for aesthetic glow */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-[50vh] w-[50vh] translate-x-1/4 translate-y-1/4 rounded-full bg-blue-900/10 blur-[120px]" />
      <div className="pointer-events-none absolute left-0 top-0 h-[40vh] w-[40vh] -translate-x-1/4 -translate-y-1/4 rounded-full bg-indigo-900/5 blur-[100px]" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 md:px-12 md:py-8">
        
        {/* Header */}
        <header className="flex w-full items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#13161c] text-slate-200">
              <HourglassIcon className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium tracking-wider text-slate-300">FOCUS</span>
          </div>
          
          <button className="flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-white">
            <SettingsIcon className="h-5 w-5" />
          </button>
        </header>

        {/* Center Content */}
        <main className="flex flex-1 flex-col items-center justify-center">
          
          {/* Badge */}
          <div className="mb-12 animate-fade-in">
            <div className="rounded-full border border-slate-800 bg-[#0a0c10] px-6 py-2 shadow-2xl">
              <span className="text-xs font-semibold tracking-[0.2em] text-blue-500/90 shadow-blue-500/20 drop-shadow-sm">
                FOCUS SESSION
              </span>
            </div>
          </div>

          {/* Timer Display */}
          <div className="relative mb-16 select-none font-mono text-[18vw] leading-none tracking-tighter text-white md:text-[12rem]">
             {/* Subtle glow behind timer */}
             <div className="absolute left-1/2 top-1/2 -z-10 h-full w-full -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-10 bg-blue-500/20 rounded-full"></div>
             <span className="font-light">{formatTime(timeLeft)}</span>
          </div>

          {/* Play/Pause Button */}
          <div className="flex flex-col items-center gap-4">
            <button 
              onClick={toggleTimer}
              className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-[#13161c] transition-all duration-300 hover:scale-105 hover:bg-[#1c212b] active:scale-95"
              aria-label={isActive ? "Pause Timer" : "Start Timer"}
            >
              <div className="absolute inset-0 rounded-full border border-white/5 opacity-50 group-hover:border-white/10" />
              {isActive ? (
                <PauseIcon className="h-8 w-8 translate-x-[1px] text-white" />
              ) : (
                <PlayIcon className="h-8 w-8 translate-x-1 text-white" />
              )}
            </button>
            <span className="text-[10px] font-medium tracking-[0.2em] text-slate-500 uppercase">
              {isActive ? 'Pause' : 'Start'}
            </span>
          </div>

        </main>

        {/* Footer */}
        <footer className="relative flex w-full items-end justify-between">
          
          {/* Left Action: Sound */}
          <div className="flex-1">
             <IconButton 
               icon={<SoundIcon className="h-5 w-5" muted={isMuted} />} 
               label="Sound" 
               onClick={() => setIsMuted(!isMuted)}
             />
          </div>

          {/* Pagination Dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-3 pb-2">
             <div className="h-1.5 w-8 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.3)]"></div>
             <div className="h-1.5 w-1.5 rounded-full bg-slate-700/50"></div>
             <div className="h-1.5 w-1.5 rounded-full bg-slate-700/50"></div>
          </div>

          {/* Right Action: Stats */}
          <div className="flex flex-1 justify-end">
            <IconButton icon={<StatsIcon className="h-5 w-5" />} label="Stats" />
          </div>

        </footer>
      </div>
    </div>
  );
}