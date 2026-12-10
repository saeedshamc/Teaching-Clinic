"use client";

import { useState, useRef, useEffect } from "react";
import { tracks, type Track } from "@/lib/tracks";

export default function Player() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioCtx = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const noteIdx = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const track: Track = tracks[current];

  function playNote(freq: number, when: number, dur: number) {
    if (!audioCtx.current) return;
    const osc = audioCtx.current.createOscillator();
    const gain = audioCtx.current.createGain();
    osc.frequency.value = freq;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.15, when);
    gain.gain.exponentialRampToValueAtTime(0.001, when + dur);
    osc.connect(gain).connect(audioCtx.current.destination);
    osc.start(when);
    osc.stop(when + dur);
  }

  function play() {
    if (!audioCtx.current) audioCtx.current = new AudioContext();
    setPlaying(true);
    let step = 0;
    timerRef.current = setInterval(() => {
      const freq = track.notes[noteIdx.current % track.notes.length];
      playNote(freq, audioCtx.current!.currentTime, 0.4);
      noteIdx.current++;
      step++;
      setProgress(Math.min((step / (track.duration * 2)) * 100, 100));
      if (step >= track.duration * 2) {
        next();
      }
    }, 500);
  }

  function pause() {
    setPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
    noteIdx.current = 0;
    setProgress(0);
  }

  function toggle() { playing ? pause() : play(); }

  function next() {
    pause();
    setCurrent((c) => (c + 1) % tracks.length);
  }

  function prev() {
    pause();
    setCurrent((c) => (c - 1 + tracks.length) % tracks.length);
  }

  function selectTrack(i: number) {
    pause();
    setCurrent(i);
  }

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  function fmt(s: number) {
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  return (
    <div className="player">
      <div className="cover">🎵</div>
      <div className="track-info">
        <h2>{track.title}</h2>
        <p>{track.artist}</p>
      </div>
      <div className="progress"><div style={{ width: `${progress}%` }} /></div>
      <div className="time"><span>{fmt(Math.floor((progress / 100) * track.duration))}</span><span>{fmt(track.duration)}</span></div>
      <div className="controls">
        <button className="prev" onClick={prev}>⏮</button>
        <button className="play" onClick={toggle}>{playing ? "⏸" : "▶"}</button>
        <button className="next" onClick={next}>⏭</button>
      </div>
      <div className="playlist">
        <h3>پلی‌لیست</h3>
        {tracks.map((t, i) => (
          <div key={t.id} className={`track-item ${i === current ? "active" : ""}`} onClick={() => selectTrack(i)}>
            <span>{t.title}</span><span>{t.artist}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
