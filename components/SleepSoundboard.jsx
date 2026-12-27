'use client';

import {useEffect, useRef, useState} from 'react';

const SOUNDS = [
  {
    id: 'white',
    emoji: '🌬️',
    title: 'Soft White Noise',
    desc: 'Warm, gentle womb-like hiss (pink-filtered) that softens sudden room sounds.',
  },
  {
    id: 'rain',
    emoji: '🌧️',
    title: 'Gentle Rain',
    desc: 'Steady soft rainfall cadence for cozy naps and calm evenings.',
  },
  {
    id: 'waves',
    emoji: '🌊',
    title: 'Ocean Waves',
    desc: 'Slow rolling waves that rise and fall like peaceful breathing.',
  },
  {
    id: 'shush',
    emoji: '🤫',
    title: 'Rhythmic Shush',
    desc: 'Soft soothing “shhh… shhh…” rhythm loved by newborns.',
  },
];

const TIMERS = [
  {label: 'No limit', mins: 0},
  {label: '15 min', mins: 15},
  {label: '30 min', mins: 30},
  {label: '60 min', mins: 60},
];

function createNoiseBuffer(ctx, type = 'pink') {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * 4;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'white') {
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  // Smooth pink noise (warmer and gentler for baby ears than raw white noise)
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
    b6 = white * 0.115926;
  }
  return buffer;
}

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function SleepSoundboard() {
  const [activeSound, setActiveSound] = useState(null);
  const [volume, setVolume] = useState(0.42);
  const [timerMins, setTimerMins] = useState(30);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const stopNodesRef = useRef(null);
  const countdownRef = useRef(null);

  function teardownNodes() {
    if (typeof stopNodesRef.current === 'function') {
      try { stopNodesRef.current(); } catch { /* ignore */ }
      stopNodesRef.current = null;
    }
  }

  function clearTimer() {
    if (countdownRef.current) {
      window.clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    setSecondsLeft(0);
  }

  function stopAll() {
    clearTimer();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      window.setTimeout(() => teardownNodes(), 420);
    } else {
      teardownNodes();
    }
    setActiveSound(null);
  }

  function ensureContext() {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return {ctx: audioCtxRef.current, master: masterGainRef.current};
  }

  function startSound(id) {
    if (activeSound === id) {
      stopAll();
      return;
    }
    teardownNodes();
    clearTimer();

    const {ctx, master} = ensureContext();
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const modGain = ctx.createGain();
    let lfo = null;

    if (id === 'white') {
      source.buffer = createNoiseBuffer(ctx, 'pink');
      filter.type = 'lowpass';
      filter.frequency.value = 1100;
      modGain.gain.value = 0.85;
    } else if (id === 'rain') {
      source.buffer = createNoiseBuffer(ctx, 'pink');
      filter.type = 'bandpass';
      filter.frequency.value = 1450;
      filter.Q.value = 0.45;
      modGain.gain.value = 0.9;
    } else if (id === 'waves') {
      source.buffer = createNoiseBuffer(ctx, 'pink');
      filter.type = 'lowpass';
      filter.frequency.value = 540;
      modGain.gain.value = 0.45;
      lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14; // ~7s wave cycle
      lfoDepth.gain.value = 0.38;
      lfo.connect(lfoDepth);
      lfoDepth.connect(modGain.gain);
      lfo.start();
    } else {
      // Gentle rhythmic shush ("shhh... pause... shhh...")
      source.buffer = createNoiseBuffer(ctx, 'white');
      filter.type = 'bandpass';
      filter.frequency.value = 1900;
      filter.Q.value = 0.9;
      modGain.gain.value = 0.16;
      lfo = ctx.createOscillator();
      const lfoDepth = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.72;
      lfoDepth.gain.value = 0.15;
      lfo.connect(lfoDepth);
      lfoDepth.connect(modGain.gain);
      lfo.start();
    }

    source.loop = true;
    source.connect(filter);
    filter.connect(modGain);
    modGain.connect(master);
    source.start();

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(volume, now + 0.8);

    stopNodesRef.current = () => {
      source.stop();
      if (lfo) lfo.stop();
      source.disconnect();
      filter.disconnect();
      modGain.disconnect();
    };

    setActiveSound(id);

    if (timerMins > 0) {
      let remaining = timerMins * 60;
      setSecondsLeft(remaining);
      countdownRef.current = window.setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          stopAll();
        } else {
          // Gentle fade-out during the last 10 seconds
          if (remaining <= 10 && audioCtxRef.current && masterGainRef.current) {
            const target = Math.max(0.0001, volume * (remaining / 10));
            masterGainRef.current.gain.setTargetAtTime(target, audioCtxRef.current.currentTime, 0.3);
          }
          setSecondsLeft(remaining);
        }
      }, 1000);
    }
  }

  useEffect(() => {
    if (activeSound && audioCtxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(volume, audioCtxRef.current.currentTime, 0.08);
    }
  }, [volume, activeSound]);

  useEffect(() => () => {
    clearTimer();
    teardownNodes();
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
    }
  }, []);

  const currentMeta = SOUNDS.find((s) => s.id === activeSound);

  return (
    <div className="sleepBoard">
      <div className={`sleepOrb${activeSound ? ' isPlaying' : ''}`}>
        <div className="sleepOrbRing" aria-hidden="true" />
        <div className="sleepOrbInner">
          <span className="sleepOrbEmoji" aria-hidden="true">{currentMeta ? currentMeta.emoji : '🌙'}</span>
          <strong>{currentMeta ? currentMeta.title : 'Ready for nap time'}</strong>
          <span>
            {activeSound
              ? secondsLeft > 0
                ? `Auto-fades in ${formatTime(secondsLeft)}`
                : 'Playing softly'
              : 'Tap any sound below to begin'}
          </span>
          {activeSound && (
            <button type="button" className="btn secondary compactBtn sleepStopBtn" onClick={stopAll}>
              Stop sound
            </button>
          )}
        </div>
      </div>

      <div className="soundGrid" role="group" aria-label="Baby soothing sounds">
        {SOUNDS.map((sound) => {
          const isPlaying = activeSound === sound.id;
          return (
            <button
              key={sound.id}
              type="button"
              className={`soundCard${isPlaying ? ' isActive' : ''}`}
              aria-pressed={isPlaying}
              onClick={() => startSound(sound.id)}
            >
              <span className="soundCardTop">
                <span className="soundEmoji" aria-hidden="true">{sound.emoji}</span>
                <span className="soundState">{isPlaying ? 'Playing' : 'Play'}</span>
              </span>
              <strong>{sound.title}</strong>
              <p>{sound.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="sleepControls">
        <label className="volumeControl">
          <span>Gentle volume <strong>{Math.round(volume * 100)}%</strong></span>
          <input
            type="range"
            min="0.05"
            max="0.85"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </label>

        <div>
          <span className="toolLabel">Sleep timer</span>
          <div className="langToggle" role="group" aria-label="Auto stop timer">
            {TIMERS.map((t) => (
              <button
                key={t.mins}
                type="button"
                className={timerMins === t.mins ? 'isActive' : ''}
                aria-pressed={timerMins === t.mins}
                onClick={() => {
                  setTimerMins(t.mins);
                  if (activeSound) {
                    clearTimer();
                    if (t.mins > 0) {
                      let remaining = t.mins * 60;
                      setSecondsLeft(remaining);
                      countdownRef.current = window.setInterval(() => {
                        remaining -= 1;
                        if (remaining <= 0) {
                          stopAll();
                        } else {
                          if (remaining <= 10 && audioCtxRef.current && masterGainRef.current) {
                            const target = Math.max(0.0001, volume * (remaining / 10));
                            masterGainRef.current.gain.setTargetAtTime(target, audioCtxRef.current.currentTime, 0.3);
                          }
                          setSecondsLeft(remaining);
                        }
                      }, 1000);
                    }
                  }
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="note">Safe listening tip: keep your phone at least 1–2 meters away from the crib at a soft volume. All sounds are generated locally with zero downloads or ads.</p>
    </div>
  );
}
