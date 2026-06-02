"use client";
import { useEffect, useState } from "react";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [text, setText] = useState("");
  const logs = [
    "INITIALIZING CORE SYSTEM...",
    "ESTABLISHING SECURE CONNECTION...",
    "LOADING METRICS ENGINE...",
    "SYSTEM READY."
  ];

  useEffect(() => {
    let currentLogIndex = 0;
    
    // Fast interval simulating a rapid terminal boot sequence
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setText(logs[currentLogIndex]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        // Smoothly exit after the final log shows
        setTimeout(() => {
          onComplete();
        }, 200); 
      }
    }, 200); // 200ms per log line = rapid 800ms total boot time

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 font-mono text-xs tracking-wider text-emerald-400">
      <div className="w-64 space-y-2">
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>
          <p className="uppercase text-zinc-400">System Boot</p>
        </div>
        <div className="h-6 rounded bg-zinc-900 px-3 py-1 text-[10px] border border-zinc-800 flex items-center">
          {text}
        </div>
      </div>
    </div>
  );
}
