"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, RotateCcw, Volume2 } from "lucide-react";

interface TimerProps {
  defaultSeconds: number;
  themeColor: string;
  onTimeUp?: () => void;
}

export default function Timer({ defaultSeconds, themeColor: _themeColor, onTimeUp }: TimerProps) {
  const [seconds, setSeconds] = useState(defaultSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const stopBeepRef = useRef<(() => void) | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const primeAudio = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
    } catch (e) {
      console.error("Audio prime error:", e);
    }
  }, []);

  const stopBeep = useCallback(() => {
    if (stopBeepRef.current) {
      stopBeepRef.current();
      stopBeepRef.current = null;
    }
  }, []);

  const startBeepLoop = useCallback(() => {
    stopBeep();
    try {
      const AudioCtx = window.AudioContext || (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;

      if (ctx.state === "suspended") {
        ctx.resume();
      }

      let active = true;

      const playTone = () => {
        if (!active) return;
        try {
          if (ctx.state === "suspended") {
            ctx.resume();
          }

          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(950, ctx.currentTime);

          gain.gain.setValueAtTime(1.0, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start();
          osc.stop(ctx.currentTime + 0.35);
        } catch (err) {
          console.error("Beep sound error:", err);
        }
      };

      playTone();
      const interval = setInterval(playTone, 500);

      stopBeepRef.current = () => {
        active = false;
        clearInterval(interval);
      };
    } catch (e) {
      console.error("Web Audio API error:", e);
    }
  }, [stopBeep]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSeconds(defaultSeconds);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsRunning(false);
    stopBeep();
  }, [defaultSeconds, stopBeep]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && seconds > 0) {
      timer = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (isRunning && seconds === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsRunning(false);
      startBeepLoop();
      if (onTimeUp) {
        onTimeUp();
      }
    }

    return () => clearInterval(timer);
  }, [isRunning, seconds, onTimeUp, startBeepLoop]);

  useEffect(() => {
    return () => {
      stopBeep();
    };
  }, [stopBeep]);

  const toggleTimer = () => {
    primeAudio();
    stopBeep();
    if (seconds === 0) {
      setSeconds(defaultSeconds);
      setIsRunning(true);
    } else {
      setIsRunning(!isRunning);
    }
  };

  const resetTimer = () => {
    primeAudio();
    stopBeep();
    setSeconds(defaultSeconds);
    setIsRunning(false);
  };

  const isLowTime = seconds <= 10 && seconds > 0;
  const isTimeUp = seconds === 0;

  const percentage = (seconds / defaultSeconds) * 100;

  return (
    <div className={`w-full max-w-sm mx-auto flex flex-col items-center gap-4 p-5 bg-slate-900/80 backdrop-blur-2xl border rounded-3xl shadow-xl transition-all duration-300 ${
      isTimeUp ? "border-rose-500/80 shadow-lg shadow-rose-950/50 ring-2 ring-rose-500/30" : "border-white/10"
    }`}>
      <div className="flex flex-col items-center">
        <span 
          className={`text-5xl sm:text-6xl font-black font-mono tracking-widest transition-colors duration-300 ${
            isTimeUp 
              ? "text-rose-500 animate-bounce" 
              : isLowTime 
                ? "text-rose-400" 
                : "text-white"
          }`}
        >
          {Math.floor(seconds / 60)}:{(seconds % 60).toString().padStart(2, "0")}
        </span>
        {isTimeUp ? (
          <span className="text-rose-400 text-xs font-bold uppercase tracking-wider mt-1 flex items-center gap-1.5 animate-pulse">
            <Volume2 className="w-4 h-4 animate-spin" />
            ⏰ انتهى الوقت!
          </span>
        ) : (
          <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mt-1">المؤقت</span>
        )}
      </div>

      <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/10">
        <div
          className={`h-full transition-all duration-1000 ease-linear rounded-full ${
            isTimeUp 
              ? "bg-rose-500" 
              : isLowTime 
                ? "bg-rose-400" 
                : "bg-brand-maroon"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex items-center gap-3 w-full">
        <button
          onClick={resetTimer}
          className="p-3.5 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-2xl active:scale-95 transition-all cursor-pointer border border-white/10 min-h-[48px]"
          title="إعادة ضبط"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button
          onClick={toggleTimer}
          className="flex-1 py-3.5 bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all cursor-pointer min-h-[48px]"
        >
          {isRunning ? (
            <>
              <Pause className="w-5 h-5 fill-current" />
              <span>إيقاف مؤقت</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" />
              <span>{isTimeUp ? "إعادة تشغيل" : "ابدأ العداد"}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}