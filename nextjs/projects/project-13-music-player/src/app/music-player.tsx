"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { tracks, type Track } from "@/lib/tracks";

export default function MusicPlayer() {
  const [current, setCurrent] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [shuffle, setShuffle] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);
  const pausedAtRef = useRef(0);

  const ensureCtx = () => {
    if (!ctxRef.current) ctxRef.current = new AudioContext();
    return ctxRef.current;
  };

  const playMelody = useCallback((track: Track, offset = 0) => {
    const ctx = ensureCtx();
    stopSound();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.value = volume;

    let time = ctx.currentTime + 0.05;
    for (const [freq, dur] of track.melody) {
      if (freq === 0) { time += dur / 1000; continue; }
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(volume, time + 0.05);
      gain.gain.setValueAtTime(volume, time + dur / 1000 - 0.1);
      gain.gain.linearRampToValueAtTime(0, time + dur / 1000);
      time += dur / 1000;
    }

    osc.start();
    oscRef.current = osc;
    gainRef.current = gain;
    setIsPlaying(true);
    startTimeRef.current = Date.now() - offset;
    timerRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      if (elapsed >= track.duration) {
        next(true);
      } else {
        setProgress((elapsed / track.duration) * 100);
      }
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [volume]);

  function stopSound() {
    if (timerRef.current) clearInterval(timerRef.current);
    oscRef.current?.stop();
    oscRef.current = null;
  }

  function play(track: Track) {
    setCurrent(track);
    setProgress(0);
    playMelody(track);
  }

  function toggle() {
    if (!current) { play(tracks[0]); return; }
    if (isPlaying) {
      pausedAtRef.current = progress;
      stopSound();
      setIsPlaying(false);
    } else {
      playMelody(current, (pausedAtRef.current / 100) * current.duration * 1000);
    }
  }

  function next(auto = false) {
    if (!current) return;
    const idx = tracks.findIndex((t) => t.id === current.id);
    let nextIdx: number;
    if (shuffle && !auto) {
      nextIdx = Math.floor(Math.random() * tracks.length);
      if (nextIdx === idx) nextIdx = (nextIdx + 1) % tracks.length;
    } else {
      nextIdx = (idx + 1) % tracks.length;
    }
    play(tracks[nextIdx]);
  }

  function prev() {
    if (!current) return;
    const idx = tracks.findIndex((t) => t.id === current.id);
    play(tracks[(idx - 1 + tracks.length) % tracks.length]);
  }

  useEffect(() => () => stopSound(), []);

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <>
      <div className="player-card">
        <div className="disc" style={{ animationPlayState: isPlaying ? "running" : "paused" }}>🎵</div>
        {current ? (
          <>
            <div className="track-title">{current.title}</div>
            <div className="track-artist">{current.artist} — {current.album}</div>
          </>
        ) : <div className="track-title">یک آهنگ انتخاب کنید</div>}

        <div className="progress">
          <div className="bar" onClick={(e) => {
            if (!current) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            const secs = pct * current.duration;
            playMelody(current, secs * 1000);
          }}>
            <div style={{ width: `${progress}%` }} />
          </div>
          <div className="times">
            <span>{current ? fmt((progress / 100) * current.duration) : "0:00"}</span>
            <span>{current ? fmt(current.duration) : "0:00"}</span>
          </div>
        </div>

        <div className="controls">
          <button onClick={() => setShuffle(!shuffle)} className={shuffle ? "active" : ""}>🔀</button>
          <button onClick={prev}>⏮</button>
          <button className="play-btn" onClick={toggle}>{isPlaying ? "⏸" : "▶"}</button>
          <button onClick={() => next()}>⏭</button>
          <button onClick={() => setShowPlaylist(!showPlaylist)}>☰</button>
        </div>

        <div className="volume">
          <span>🔈</span>
          <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
          <span>🔊</span>
        </div>
      </div>

      {showPlaylist && (
        <div className="playlist">
          <h3>پلی‌لیست</h3>
          {tracks.map((t) => (
            <div key={t.id} className={`track ${current?.id === t.id ? "active" : ""}`} onClick={() => play(t)}>
              <span className="t-title">{t.title}</span>
              <span className="t-artist">{t.artist}</span>
              <span className="t-dur">{fmt(t.duration)}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
