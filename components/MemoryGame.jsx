'use client';

import {useEffect, useRef, useState} from 'react';

const ANIMAL_DECK = [
  {id: 'star', label: 'Star', emoji: '⭐', bg: '#fef9c3'},
  {id: 'bunny', label: 'Bunny', emoji: '🐰', bg: '#fce7f3'},
  {id: 'duck', label: 'Duck', emoji: '🐥', bg: '#ffedd5'},
  {id: 'butterfly', label: 'Butterfly', emoji: '🦋', bg: '#e0e7ff'},
  {id: 'elephant', label: 'Elephant', emoji: '🐘', bg: '#dcfce7'},
  {id: 'moon', label: 'Moon', emoji: '🌙', bg: '#f3e8ff'},
];

const HANSVI_DECK = [
  {id: 'h1', label: 'Side Glance', img: '/images/model/hansvi-baby-model-01.jpg', bg: '#fce7f3'},
  {id: 'h2', label: 'Camera Ready', img: '/images/model/hansvi-baby-model-02.jpg', bg: '#fef9c3'},
  {id: 'h3', label: 'Wow Mood', img: '/images/model/hansvi-baby-model-03.jpg', bg: '#e0e7ff'},
  {id: 'h4', label: 'Cozy Hoodie', img: '/images/model/hansvi-baby-model-15.jpg', bg: '#dcfce7'},
  {id: 'h5', label: 'Pink Cap', img: '/images/model/hansvi-baby-model-12.jpg', bg: '#ffedd5'},
  {id: 'h6', label: 'Teether Time', img: '/images/model/hansvi-baby-model-14.jpg', bg: '#f3e8ff'},
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MemoryGame() {
  const [mode, setMode] = useState('animals'); // 'animals' | 'hansvi' | 'family'
  const [pairCount, setPairCount] = useState(4); // 4 pairs (8 cards) | 6 pairs (12 cards)
  const [customPhotos, setCustomPhotos] = useState([]);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [busy, setBusy] = useState(false);
  const ctxRef = useRef(null);
  const fileRef = useRef(null);

  function chime(freq = 523) {
    try {
      if (!ctxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        ctxRef.current = new AudioCtx();
      }
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch {
      // ignore audio errors
    }
  }

  function buildDeck(nextMode = mode, nextPairs = pairCount, nextCustom = customPhotos) {
    let source = ANIMAL_DECK;
    if (nextMode === 'hansvi') source = HANSVI_DECK;
    if (nextMode === 'family' && nextCustom.length >= 2) {
      source = nextCustom.map((url, idx) => ({
        id: `fam-${idx}`,
        label: `Family ${idx + 1}`,
        img: url,
        bg: ANIMAL_DECK[idx % ANIMAL_DECK.length].bg,
      }));
    }
    const chosen = source.slice(0, Math.min(nextPairs, source.length));
    const doubled = [...chosen, ...chosen].map((item, idx) => ({...item, uid: `${item.id}-${idx}`}));
    setCards(shuffle(doubled));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setBusy(false);
  }

  useEffect(() => {
    buildDeck('animals', 4, []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => {
    customPhotos.forEach((url) => URL.revokeObjectURL(url));
    if (ctxRef.current) ctxRef.current.close().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function flipCard(uid, pairId) {
    if (busy || flipped.includes(uid) || matched.includes(pairId)) return;
    chime(392);
    const nextFlipped = [...flipped, uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setBusy(true);
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      const second = cards.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.id === second.id) {
        window.setTimeout(() => {
          setMatched((prev) => {
            const updated = [...prev, first.id];
            if (updated.length === cards.length / 2) {
              chime(523);
              window.setTimeout(() => chime(659), 150);
              window.setTimeout(() => chime(784), 300);
            } else {
              chime(659);
            }
            return updated;
          });
          setFlipped([]);
          setBusy(false);
        }, 380);
      } else {
        window.setTimeout(() => {
          setFlipped([]);
          setBusy(false);
        }, 800);
      }
    }
  }

  function uploadFamilyPhotos(event) {
    const files = Array.from(event.target.files || []).slice(0, 6);
    if (files.length < 2) return;
    customPhotos.forEach((url) => URL.revokeObjectURL(url));
    const urls = files.map((file) => URL.createObjectURL(file));
    setCustomPhotos(urls);
    setMode('family');
    buildDeck('family', urls.length, urls);
  }

  const totalPairs = cards.length / 2;
  const won = totalPairs > 0 && matched.length === totalPairs;

  return (
    <div className="gameWrap">
      <div className="gameControls">
        <div className="swatchRow" role="group" aria-label="Game theme">
          <button
            type="button"
            className={`filterPill${mode === 'animals' ? ' isActive' : ''}`}
            aria-pressed={mode === 'animals'}
            onClick={() => { setMode('animals'); buildDeck('animals', pairCount, customPhotos); }}
          >
            Cute Animals
          </button>
          <button
            type="button"
            className={`filterPill${mode === 'hansvi' ? ' isActive' : ''}`}
            aria-pressed={mode === 'hansvi'}
            onClick={() => { setMode('hansvi'); buildDeck('hansvi', pairCount, customPhotos); }}
          >
            Hansvi Moods
          </button>
          <label className="filterPill filePill">
            {mode === 'family' ? 'Change family photos' : 'Use family photos'}
            <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={uploadFamilyPhotos} />
          </label>
        </div>

        <div className="gameRight">
          <div className="langToggle" role="group" aria-label="Difficulty">
            <button type="button" className={pairCount === 4 ? 'isActive' : ''} aria-pressed={pairCount === 4} onClick={() => { setPairCount(4); buildDeck(mode === 'family' ? 'animals' : mode, 4, customPhotos); }}>
              Easy (8)
            </button>
            <button type="button" className={pairCount === 6 ? 'isActive' : ''} aria-pressed={pairCount === 6} onClick={() => { setPairCount(6); buildDeck(mode === 'family' ? 'animals' : mode, 6, customPhotos); }}>
              Fun (12)
            </button>
          </div>
          <span className="gameStat">Moves: <strong>{moves}</strong></span>
          <button type="button" className="btn secondary compactBtn" onClick={() => buildDeck(mode, pairCount, customPhotos)}>
            Shuffle
          </button>
        </div>
      </div>

      {won && (
        <div className="gameWin" role="status" aria-live="polite">
          <span>🎉 Yay! All {totalPairs} pairs matched in {moves} moves!</span>
          <button type="button" className="btn compactBtn" onClick={() => buildDeck(mode, pairCount, customPhotos)}>Play again</button>
        </div>
      )}

      <div className={`memoryGrid${cards.length > 8 ? ' isLarge' : ''}`}>
        {cards.map((card) => {
          const isOpen = flipped.includes(card.uid) || matched.includes(card.id);
          const isDone = matched.includes(card.id);
          return (
            <button
              key={card.uid}
              type="button"
              className={`memoryCard${isOpen ? ' isOpen' : ''}${isDone ? ' isDone' : ''}`}
              onClick={() => flipCard(card.uid, card.id)}
              aria-label={isOpen ? card.label : 'Flip hidden card'}
              aria-pressed={isOpen}
            >
              <span className="memoryFace memoryBack" aria-hidden="true">?</span>
              <span className="memoryFace memoryFront" style={{background: card.bg}}>
                {card.img ? (
                  <img src={card.img} alt={card.label} draggable={false} />
                ) : (
                  <span className="memoryEmoji" aria-hidden="true">{card.emoji}</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <p className="note">Custom family photos stay strictly on your device and are never uploaded. Great for toddlers and older siblings!</p>
    </div>
  );
}
