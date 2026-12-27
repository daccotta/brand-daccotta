"use client";

import { useRef, useState } from "react";
import { soundtrack } from "@/lib/content";

export function MusicPlayer({ className = "" }: { className?: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  async function toggle() {
    const el = audio.current;
    if (!el || missing) return;
    if (el.paused) {
      try {
        await el.play();
      } catch {
        setMissing(true);
      }
    } else {
      el.pause();
    }
  }

  return (
    <div
      className={`flex w-[19rem] items-center gap-4 rounded-xl border border-line bg-paper/85 px-4 py-3 shadow-[0_20px_50px_-24px_rgba(14,14,12,0.4)] backdrop-blur-md ${className}`}
    >
      <audio
        ref={audio}
        src={soundtrack.src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setMissing(true);
          setPlaying(false);
        }}
      />
      <div aria-hidden className={`eq flex h-6 items-end gap-[3px] ${playing ? "playing" : ""}`}>
        <span className="h-full w-[4px] bg-ink" />
        <span className="h-full w-[4px] bg-ink" />
        <span className="h-full w-[4px] bg-signal" />
      </div>
      <div className="label min-w-0 flex-1 leading-tight">
        <div className="truncate text-ink">{soundtrack.title}</div>
        <div className="truncate text-muted">
          {missing ? "Track file not added yet" : soundtrack.artist}
        </div>
      </div>
      <button
        type="button"
        onClick={toggle}
        disabled={missing}
        aria-label={playing ? "Pause music" : "Play music"}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-signal disabled:opacity-30"
      >
        {playing ? (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <rect x="2" y="1" width="3" height="10" fill="currentColor" />
            <rect x="7" y="1" width="3" height="10" fill="currentColor" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
