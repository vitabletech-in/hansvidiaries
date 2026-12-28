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

const MIN_FAMILY_PHOTOS = 2;
const MAX_FAMILY_PHOTOS = 6;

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
  const [customPhotos, setCustomPhotos] = useState([]); // [{id, url, name}]
  const [showFamilySetup, setShowFamilySetup] = useState(false);
  const [uploadNotice, setUploadNotice] = useState('');
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [busy, setBusy] = useState(false);
  const ctxRef = useRef(null);
  const fileRef = useRef(null);
  const customPhotosRef = useRef([]);

  useEffect(() => {
    customPhotosRef.current = customPhotos;
  }, [customPhotos]);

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
    if (nextMode === 'family') {
      if (nextCustom.length < MIN_FAMILY_PHOTOS) return;
      source = nextCustom.map((item, idx) => ({
        id: item.id,
        label: item.name || `Family ${idx + 1}`,
        img: item.url,
        bg: ANIMAL_DECK[idx % ANIMAL_DECK.length].bg,
      }));
    }
    const desired = nextMode === 'family' ? source.length : Math.min(nextPairs, source.length);
    const chosen = source.slice(0, desired);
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
    customPhotosRef.current.forEach((item) => URL.revokeObjectURL(item.url));
    if (ctxRef.current) ctxRef.current.close().catch(() => {});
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

  function handleAddPhotos(event) {
    const picked = Array.from(event.target.files || []);
    if (!picked.length) return;
    if (fileRef.current) fileRef.current.value = '';

    const remaining = MAX_FAMILY_PHOTOS - customPhotos.length;
    if (remaining <= 0) {
      setUploadNotice(`Maximum ${MAX_FAMILY_PHOTOS} photos reached. Remove one to add a different photo.`);
      return;
    }

    const imageFiles = picked.filter((f) => f.type.startsWith('image/'));
    if (!imageFiles.length) {
      setUploadNotice('Please select image files (JPG, PNG, or WebP).');
      return;
    }

    const toAdd = imageFiles.slice(0, remaining).map((file, idx) => ({
      id: `fam-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      url: URL.createObjectURL(file),
      name: `Family ${customPhotos.length + idx + 1}`,
    }));

    const next = [...customPhotos, ...toAdd];
    setCustomPhotos(next);

    if (imageFiles.length > remaining) {
      setUploadNotice(`Added ${toAdd.length} photo${toAdd.length === 1 ? '' : 's'} (limit is ${MAX_FAMILY_PHOTOS} photos max).`);
    } else if (next.length < MIN_FAMILY_PHOTOS) {
      setUploadNotice(`Add at least ${MIN_FAMILY_PHOTOS - next.length} more photo to start the Family game.`);
    } else {
      setUploadNotice('');
    }
  }

  function removePhoto(id) {
    const target = customPhotos.find((p) => p.id === id);
    if (target) URL.revokeObjectURL(target.url);
    const next = customPhotos.filter((p) => p.id !== id);
    setCustomPhotos(next);
    setUploadNotice(
      next.length < MIN_FAMILY_PHOTOS
        ? `Add at least ${MIN_FAMILY_PHOTOS - next.length} more photo to start.`
        : ''
    );
    if (mode === 'family' && next.length >= MIN_FAMILY_PHOTOS) {
      buildDeck('family', next.length, next);
    } else if (mode === 'family' && next.length < MIN_FAMILY_PHOTOS) {
      setMode('animals');
      buildDeck('animals', pairCount, next);
    }
  }

  function clearAllFamilyPhotos() {
    customPhotos.forEach((p) => URL.revokeObjectURL(p.url));
    setCustomPhotos([]);
    setUploadNotice('');
    if (mode === 'family') {
      setMode('animals');
      buildDeck('animals', pairCount, []);
    }
  }

  function startFamilyGame() {
    if (customPhotos.length < MIN_FAMILY_PHOTOS) {
      setUploadNotice(`Please add at least ${MIN_FAMILY_PHOTOS} photos first (4–6 photos is best!).`);
      return;
    }
    setUploadNotice('');
    setMode('family');
    setShowFamilySetup(false);
    buildDeck('family', customPhotos.length, customPhotos);
  }

  const totalPairs = cards.length / 2;
  const won = totalPairs > 0 && matched.length === totalPairs;
  const readyCount = customPhotos.length;

  return (
    <div className="gameWrap">
      <div className="gameControls">
        <div className="swatchRow" role="group" aria-label="Game theme">
          <button
            type="button"
            className={`filterPill${mode === 'animals' ? ' isActive' : ''}`}
            aria-pressed={mode === 'animals'}
            onClick={() => {
              setShowFamilySetup(false);
              setMode('animals');
              buildDeck('animals', pairCount, customPhotos);
            }}
          >
            Cute Animals
          </button>
          <button
            type="button"
            className={`filterPill${mode === 'hansvi' ? ' isActive' : ''}`}
            aria-pressed={mode === 'hansvi'}
            onClick={() => {
              setShowFamilySetup(false);
              setMode('hansvi');
              buildDeck('hansvi', pairCount, customPhotos);
            }}
          >
            Hansvi Moods
          </button>
          <button
            type="button"
            className={`filterPill${mode === 'family' || showFamilySetup ? ' isActive' : ''}`}
            aria-expanded={showFamilySetup}
            aria-controls="family-setup-panel"
            onClick={() => setShowFamilySetup((open) => !open)}
          >
            {mode === 'family' ? `Family Photos (${customPhotos.length})` : 'Use family photos'}
          </button>
        </div>

        <div className="gameRight">
          {mode !== 'family' && (
            <div className="langToggle" role="group" aria-label="Difficulty">
              <button
                type="button"
                className={pairCount === 4 ? 'isActive' : ''}
                aria-pressed={pairCount === 4}
                onClick={() => {
                  setPairCount(4);
                  buildDeck(mode, 4, customPhotos);
                }}
              >
                Easy (8)
              </button>
              <button
                type="button"
                className={pairCount === 6 ? 'isActive' : ''}
                aria-pressed={pairCount === 6}
                onClick={() => {
                  setPairCount(6);
                  buildDeck(mode, 6, customPhotos);
                }}
              >
                Fun (12)
              </button>
            </div>
          )}
          <span className="gameStat">Moves: <strong>{moves}</strong></span>
          <button type="button" className="btn secondary compactBtn" onClick={() => buildDeck(mode, pairCount, customPhotos)}>
            Shuffle
          </button>
        </div>
      </div>

      {showFamilySetup && (
        <section id="family-setup-panel" className="familySetupPanel" aria-labelledby="family-setup-title">
          <div className="familySetupHeader">
            <div>
              <p className="eyebrow">Custom Family Mode · Private on device</p>
              <h2 id="family-setup-title">Make a &ldquo;Match the Family!&rdquo; game</h2>
            </div>
            <button
              type="button"
              className="familySetupClose"
              onClick={() => setShowFamilySetup(false)}
              aria-label="Close family photo guide"
            >
              ×
            </button>
          </div>

          <ol className="familySteps">
            <li>
              <strong>Upload {MIN_FAMILY_PHOTOS} to {MAX_FAMILY_PHOTOS} photos</strong>
              <span>Minimum <strong>{MIN_FAMILY_PHOTOS} photos</strong> (4 cards). For best fun, add <strong>4 photos</strong> (8 cards) or <strong>6 photos</strong> (12 cards) — e.g., Mumma, Papa, Baby, Dadi, Dada, Nani.</span>
            </li>
            <li>
              <strong>Add one-by-one or all together</strong>
              <span>On mobile you can tap <em>Add photos</em> multiple times to pick photos one by one, or select up to {MAX_FAMILY_PHOTOS} at once.</span>
            </li>
            <li>
              <strong>Tap Start Family Game</strong>
              <span>Each photo automatically becomes a matching pair. Flip two cards at a time to match faces!</span>
            </li>
          </ol>

          <div className="familyUploadRow">
            <label className={`btn compactBtn familyAddBtn${readyCount >= MAX_FAMILY_PHOTOS ? ' isDisabled' : ''}`}>
              + Add photos ({readyCount}/{MAX_FAMILY_PHOTOS})
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                hidden
                disabled={readyCount >= MAX_FAMILY_PHOTOS}
                onChange={handleAddPhotos}
              />
            </label>
            <button
              type="button"
              className="btn secondary compactBtn"
              disabled={readyCount < MIN_FAMILY_PHOTOS}
              onClick={startFamilyGame}
            >
              {readyCount < MIN_FAMILY_PHOTOS
                ? `Add ${MIN_FAMILY_PHOTOS - readyCount} more to start`
                : `Start game (${readyCount * 2} cards)`}
            </button>
            {readyCount > 0 && (
              <button type="button" className="textLink" onClick={clearAllFamilyPhotos}>
                Clear all
              </button>
            )}
          </div>

          {uploadNotice && (
            <p className="familyNotice" role="status" aria-live="polite">{uploadNotice}</p>
          )}

          {readyCount > 0 ? (
            <div className="familyThumbs" aria-label="Added family photos">
              {customPhotos.map((item, idx) => (
                <div key={item.id} className="familyThumb">
                  <img src={item.url} alt={`Family photo ${idx + 1}`} />
                  <button
                    type="button"
                    className="familyThumbRemove"
                    aria-label={`Remove photo ${idx + 1}`}
                    onClick={() => removePhoto(item.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="familyEmptyHint">No photos added yet — tap <strong>+ Add photos</strong> above to begin. Photos stay 100% inside your browser and are never uploaded.</p>
          )}
        </section>
      )}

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

      <p className="note"><strong>How to play:</strong> Tap any two cards to flip them. Match all pairs to win! Want custom faces? Tap <strong>Use family photos</strong> and add 2–6 photos (100% private on your device, never uploaded).</p>
    </div>
  );
}
