'use client';

import {useEffect, useRef, useState} from 'react';

const WHITE_KEYS = [
  {note: 'C', key: 'A', freq: 261.63, color: '#f472b6', bg: '#fce7f3', symbol: '⭐'},
  {note: 'D', key: 'S', freq: 293.66, color: '#fb923c', bg: '#ffedd5', symbol: '🌸'},
  {note: 'E', key: 'D', freq: 329.63, color: '#eab308', bg: '#fef9c3', symbol: '☀️'},
  {note: 'F', key: 'F', freq: 349.23, color: '#22c55e', bg: '#dcfce7', symbol: '🍀'},
  {note: 'G', key: 'G', freq: 392.00, color: '#14b8a6', bg: '#ccfbf1', symbol: '🦋'},
  {note: 'A', key: 'H', freq: 440.00, color: '#3b82f6', bg: '#dbeafe', symbol: '☁️'},
  {note: 'B', key: 'J', freq: 493.88, color: '#6366f1', bg: '#e0e7ff', symbol: '🌙'},
  {note: 'C5', key: 'K', freq: 523.25, color: '#a855f7', bg: '#f3e8ff', symbol: '💖'},
  {note: 'D5', key: 'L', freq: 587.33, color: '#ec4899', bg: '#fce7f3', symbol: '🎵'},
];

// Any A–Z letter maps harmoniously onto a gentle pentatonic/major scale so even random baby key-mashing sounds musical!
const ALPHA_FREQS = [
  261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99,
];
const BURST_EMOJIS = ['⭐', '🌸', '💖', '🦋', '☀️', '🌈', '🎵', '✨', '🌙', '🐥', '🎈', '🍀'];
const BURST_COLORS = ['#f472b6', '#fb923c', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#ec4899'];

const TONES = [
  {id: 'piano', label: 'Soft Piano'},
  {id: 'musicbox', label: 'Music Box'},
  {id: 'marimba', label: 'Marimba'},
];

const HOLD_MS = 2000;

export function BabyPiano() {
  const [safeMode, setSafeMode] = useState(false);
  const [tone, setTone] = useState('piano');
  const [volume, setVolume] = useState(0.42);
  const [activeWhite, setActiveWhite] = useState(null);
  const [lastLetter, setLastLetter] = useState('A');
  const [bursts, setBursts] = useState([]);
  const [holdPct, setHoldPct] = useState(0);

  const stageRef = useRef(null);
  const ctxRef = useRef(null);
  const holdTimerRef = useRef(null);
  const holdStartRef = useRef(0);
  const idCounterRef = useRef(0);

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

  function playFreq(freq, label, color, emoji, whiteIdx = null) {
    try {
      const ctx = ensureAudio();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const gain2 = ctx.createGain();

      if (tone === 'musicbox') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 2, now);
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 4, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume * 0.45, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
        gain2.gain.setValueAtTime(0.0001, now);
        gain2.gain.linearRampToValueAtTime(volume * 0.12, now + 0.01);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      } else if (tone === 'marimba') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 3, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume * 0.72, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
        gain2.gain.setValueAtTime(0.0001, now);
        gain2.gain.linearRampToValueAtTime(volume * 0.16, now + 0.005);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      } else {
        // Soft warm piano
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume * 0.65, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
        gain2.gain.setValueAtTime(0.0001, now);
        gain2.gain.linearRampToValueAtTime(volume * 0.18, now + 0.012);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
      }

      osc.connect(gain);
      osc2.connect(gain2);
      gain2.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 1.6);
      osc2.stop(now + 0.7);
    } catch {
      // ignore audio errors
    }

    setLastLetter(label);
    if (whiteIdx !== null) {
      setActiveWhite(whiteIdx);
      window.setTimeout(() => setActiveWhite((curr) => (curr === whiteIdx ? null : curr)), 220);
    }

    const id = ++idCounterRef.current;
    const x = 12 + Math.random() * 76;
    const y = 18 + Math.random() * 44;
    setBursts((prev) => [...prev.slice(-14), {id, x, y, emoji, color, label}]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 1050);
  }

  function triggerWhiteKey(idx) {
    const k = WHITE_KEYS[idx];
    playFreq(k.freq, k.key, k.color, k.symbol, idx);
  }

  async function enterSafeMode() {
    ensureAudio();
    setSafeMode(true);
    try {
      if (stageRef.current?.requestFullscreen) {
        await stageRef.current.requestFullscreen();
      }
    } catch {
      // Fallback full-viewport overlay still works on iOS Safari etc.
    }
    try {
      if (navigator.keyboard?.lock) {
        await navigator.keyboard.lock(['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']);
      }
    } catch {
      // Supported mainly on Chromium fullscreen
    }
  }

  async function exitSafeMode() {
    cancelHold();
    setSafeMode(false);
    try {
      if (navigator.keyboard?.unlock) navigator.keyboard.unlock();
    } catch {
      // ignore
    }
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
    } catch {
      // ignore
    }
  }

  function startHold() {
    cancelHold();
    holdStartRef.current = Date.now();
    holdTimerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - holdStartRef.current;
      const pct = Math.min(100, Math.round((elapsed / HOLD_MS) * 100));
      setHoldPct(pct);
      if (elapsed >= HOLD_MS) {
        exitSafeMode();
      }
    }, 40);
  }

  function cancelHold() {
    if (holdTimerRef.current) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setHoldPct(0);
  }

  // Handle keyboard in safe mode (ONLY A-Z plays; block browser-interceptable accidental keys!)
  useEffect(() => {
    if (!safeMode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e) {
      // Always block non-OS shortcuts/navigation keys that browsers let us intercept
      const isAlpha = /^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey;
      if (!isAlpha) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const letter = e.key.toUpperCase();
      const homeIdx = WHITE_KEYS.findIndex((wk) => wk.key === letter);
      if (homeIdx !== -1) {
        triggerWhiteKey(homeIdx);
      } else {
        const code = letter.charCodeAt(0) - 65;
        const freq = ALPHA_FREQS[code % ALPHA_FREQS.length];
        const color = BURST_COLORS[code % BURST_COLORS.length];
        const emoji = BURST_EMOJIS[code % BURST_EMOJIS.length];
        playFreq(freq, letter, color, emoji, code % WHITE_KEYS.length);
      }
    }

    function onKeyUp(e) {
      e.preventDefault();
      e.stopPropagation();
    }

    function onFullscreenChange() {
      // Keep safe-mode overlay active even if browser exits native fullscreen with Esc
    }

    window.addEventListener('keydown', onKeyDown, {capture: true});
    window.addEventListener('keyup', onKeyUp, {capture: true});
    document.addEventListener('fullscreenchange', onFullscreenChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, {capture: true});
      window.removeEventListener('keyup', onKeyUp, {capture: true});
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeMode, tone, volume]);

  useEffect(() => () => {
    cancelHold();
    if (ctxRef.current) ctxRef.current.close().catch(() => {});
  }, []);

  return (
    <div className="pianoWrap">
      <div className="toolPanel pianoSetupCard">
        <div className="pianoSetupTop">
          <div>
            <span className="toolLabel">Choose gentle sound</span>
            <div className="langToggle" role="group" aria-label="Piano sound">
              {TONES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={tone === t.id ? 'isActive' : ''}
                  aria-pressed={tone === t.id}
                  onClick={() => setTone(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <label className="volumeControl pianoVol">
            <span>Soft baby volume <strong>{Math.round(volume * 100)}%</strong></span>
            <input type="range" min="0.08" max="0.78" step="0.01" value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
          </label>
        </div>

        <button type="button" className="btn pianoStartBtn" onClick={enterSafeMode}>
          🎹 Start Kid-Safe Fullscreen Piano
        </button>

        <div className="pianoSafeGuide" role="note">
          <strong>How Kid-Safe Mode works:</strong>
          <ul>
            <li>Covers the entire screen with <strong>zero menus, zero links, zero ads</strong> so tapping anywhere only plays music &amp; bubbles.</li>
            <li>On laptops/keyboards, <strong>only letter keys (A–Z)</strong> play happy notes; accidental Backspace, Tab, arrow &amp; Space keys are blocked.</li>
            <li>To exit safely, parents <strong>press &amp; hold “Hold 2s to Exit”</strong> in the top corner.</li>
            <li><strong>Phone tip (full OS lock):</strong> For total lock against Home/Back swipes, turn on <strong>Guided Access</strong> (iPhone/iPad) or <strong>App Pinning</strong> (Android) — browsers cannot block OS shortcuts like <code>Cmd+Q</code> / <code>Alt+Tab</code> on their own.</li>
          </ul>
        </div>
      </div>

      {/* Inline preview keyboard */}
      {!safeMode && (
        <div className="pianoPreviewShell">
          <div className="pianoBurstZone" aria-hidden="true">
            <span className="pianoBigLetter">{lastLetter}</span>
            {bursts.map((b) => (
              <span
                key={b.id}
                className="pianoBurstBubble"
                style={{left: `${b.x}%`, top: `${b.y}%`, color: b.color}}
              >
                {b.emoji} {b.label}
              </span>
            ))}
          </div>
          <div className="pianoKeysRow" role="group" aria-label="Baby piano keys preview">
            {WHITE_KEYS.map((k, idx) => (
              <button
                key={k.note}
                type="button"
                className={`pianoKey${activeWhite === idx ? ' isHit' : ''}`}
                style={{'--key-color': k.color, '--key-bg': k.bg}}
                onPointerDown={() => triggerWhiteKey(idx)}
                aria-label={`Play piano note ${k.note} (key ${k.key})`}
              >
                <span className="pianoKeyEmoji" aria-hidden="true">{k.symbol}</span>
                <strong>{k.key}</strong>
                <small>{k.note}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Kid-Safe Fullscreen Overlay */}
      <div
        ref={stageRef}
        className={`pianoSafeOverlay${safeMode ? ' isOpen' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Kid-Safe Piano Mode"
        onContextMenu={(e) => e.preventDefault()}
        hidden={!safeMode}
      >
        <div className="pianoSafeTop">
          <span className="pianoSafeBadge">🎹 Press any A–Z key or tap the rainbow keys!</span>
          <button
            type="button"
            className="pianoExitHold"
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            aria-label="Hold for 2 seconds to exit safe piano mode"
          >
            <span className="pianoExitFill" style={{width: `${holdPct}%`}} />
            <span>{holdPct > 0 ? 'Keep holding…' : 'Hold 2s to Exit'}</span>
          </button>
        </div>

        <div
          className="pianoSafeCanvas"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) {
              const idx = Math.floor(Math.random() * WHITE_KEYS.length);
              triggerWhiteKey(idx);
            }
          }}
        >
          <span className="pianoSafeCenterLetter" aria-live="polite">{lastLetter}</span>
          {bursts.map((b) => (
            <span
              key={b.id}
              className="pianoBurstBubble isLarge"
              style={{left: `${b.x}%`, top: `${b.y}%`, color: b.color}}
            >
              {b.emoji} {b.label}
            </span>
          ))}
        </div>

        <div className="pianoKeysRow isFullscreen" role="group" aria-label="Fullscreen piano keys">
          {WHITE_KEYS.map((k, idx) => (
            <button
              key={k.note}
              type="button"
              className={`pianoKey isBig${activeWhite === idx ? ' isHit' : ''}`}
              style={{'--key-color': k.color, '--key-bg': k.bg}}
              onPointerDown={() => triggerWhiteKey(idx)}
              aria-label={`Play note ${k.note}`}
            >
              <span className="pianoKeyEmoji" aria-hidden="true">{k.symbol}</span>
              <strong>{k.key}</strong>
              <small>{k.note}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
