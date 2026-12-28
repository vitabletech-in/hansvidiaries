'use client';

import {useEffect, useRef, useState} from 'react';

const KEYS = [
  {note: 'C', freq: 261.63, color: '#f472b6', bg: '#fce7f3', symbol: '⭐'},
  {note: 'D', freq: 293.66, color: '#fb923c', bg: '#ffedd5', symbol: '🌸'},
  {note: 'E', freq: 329.63, color: '#eab308', bg: '#fef9c3', symbol: '☀️'},
  {note: 'G', freq: 392.00, color: '#22c55e', bg: '#dcfce7', symbol: '🦋'},
  {note: 'A', freq: 440.00, color: '#06b6d4', bg: '#cffafe', symbol: '☁️'},
  {note: 'C5', freq: 523.25, color: '#6366f1', bg: '#e0e7ff', symbol: '🌙'},
  {note: 'D5', freq: 587.33, color: '#a855f7', bg: '#f3e8ff', symbol: '💖'},
  {note: 'E5', freq: 659.25, color: '#ec4899', bg: '#fce7f3', symbol: '🎵'},
];

const LULLABY = [0, 0, 3, 3, 4, 4, 3, 2, 2, 1, 1, 0];

export function BabyRattle() {
  const [volume, setVolume] = useState(0.35);
  const [activeKey, setActiveKey] = useState(null);
  const [rattleShake, setRattleShake] = useState(false);
  const [shakeEnabled, setShakeEnabled] = useState(false);
  const [playingSong, setPlayingSong] = useState(false);
  const [lastBurst, setLastBurst] = useState('🎵');
  const ctxRef = useRef(null);
  const songTimersRef = useRef([]);
  const lastShakeRef = useRef(0);

  function ensureAudio() {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }

  function playNote(idx) {
    const key = KEYS[idx];
    const ctx = ensureAudio();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(key.freq, now);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(key.freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume * 0.65, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.linearRampToValueAtTime(volume * 0.14, now + 0.012);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.2);
    overtone.stop(now + 0.5);

    setActiveKey(idx);
    setLastBurst(key.symbol);
    window.setTimeout(() => setActiveKey((curr) => (curr === idx ? null : curr)), 260);
  }

  function triggerRattle() {
    const ctx = ensureAudio();
    const now = ctx.currentTime;
    // Soft twin-bead shake chime
    [0, 0.09].forEach((offset, i) => {
      const bufferSize = Math.floor(ctx.sampleRate * 0.08);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let j = 0; j < bufferSize; j++) data[j] = (Math.random() * 2 - 1) * (1 - j / bufferSize);

      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = i === 0 ? 3400 : 4200;
      filter.Q.value = 3.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(volume * 0.55, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.085);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now + offset);
    });

    setRattleShake(true);
    setLastBurst('✨');
    window.setTimeout(() => setRattleShake(false), 380);
  }

  function stopSong() {
    songTimersRef.current.forEach((id) => window.clearTimeout(id));
    songTimersRef.current = [];
    setPlayingSong(false);
  }

  function playMiniLullaby() {
    if (playingSong) {
      stopSong();
      return;
    }
    setPlayingSong(true);
    LULLABY.forEach((keyIdx, i) => {
      const id = window.setTimeout(() => {
        playNote(keyIdx);
        if (i === LULLABY.length - 1) setPlayingSong(false);
      }, i * 520);
      songTimersRef.current.push(id);
    });
  }

  async function toggleMotionShake() {
    if (shakeEnabled) {
      setShakeEnabled(false);
      return;
    }
    try {
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        const res = await DeviceMotionEvent.requestPermission();
        if (res !== 'granted') return;
      }
      setShakeEnabled(true);
    } catch {
      setShakeEnabled(false);
    }
  }

  useEffect(() => {
    if (!shakeEnabled) return;
    const onMotion = (e) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;
      const force = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
      const now = Date.now();
      if (force > 24 && now - lastShakeRef.current > 280) {
        lastShakeRef.current = now;
        triggerRattle();
      }
    };
    window.addEventListener('devicemotion', onMotion);
    return () => window.removeEventListener('devicemotion', onMotion);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shakeEnabled, volume]);

  useEffect(() => () => {
    stopSong();
    if (ctxRef.current) ctxRef.current.close().catch(() => {});
  }, []);

  return (
    <div className="rattleWrap">
      <div className="rattleTopGrid">
        <button
          type="button"
          className={`rattleToyCard${rattleShake ? ' isShaking' : ''}`}
          onClick={triggerRattle}
        >
          <span className="rattleIcon" aria-hidden="true">🪇</span>
          <strong>Tap to shake rattle</strong>
          <span>Gentle twin-chime baby rattle</span>
        </button>

        <div className="rattleStageCard">
          <span className="rattleBurst" key={activeKey ?? lastBurst} aria-hidden="true">{lastBurst}</span>
          <div className="rattleMetaActions">
            <button type="button" className="btn compactBtn" onClick={playMiniLullaby}>
              {playingSong ? 'Stop lullaby' : 'Play mini lullaby'}
            </button>
            <button type="button" className={`btn secondary compactBtn${shakeEnabled ? ' isSpeaking' : ''}`} onClick={toggleMotionShake}>
              {shakeEnabled ? 'Phone shake ON' : 'Enable phone shake'}
            </button>
          </div>
          <label className="volumeControl rattleVolume">
            <span>Soft baby volume <strong>{Math.round(volume * 100)}%</strong></span>
            <input type="range" min="0.08" max="0.75" step="0.01" value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div className="xyloBoard" role="group" aria-label="Baby xylophone keys">
        {KEYS.map((k, idx) => (
          <button
            key={k.note}
            type="button"
            className={`xyloKey${activeKey === idx ? ' isHit' : ''}`}
            style={{'--key-color': k.color, '--key-bg': k.bg, '--key-height': `${100 - idx * 5}%`}}
            onPointerDown={() => playNote(idx)}
            aria-label={`Play note ${k.note}`}
          >
            <span className="xyloDot" aria-hidden="true">{k.symbol}</span>
            <strong>{k.note}</strong>
          </button>
        ))}
      </div>

      <p className="note">Safe volume tip: play softly and hold the phone slightly away from baby’s ears. Uses gentle pentatonic notes so every tap sounds sweet!</p>
    </div>
  );
}
