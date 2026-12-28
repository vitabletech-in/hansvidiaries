'use client';

import {useEffect, useRef, useState} from 'react';

const DECKS = {
  animals: {
    label: 'Animals',
    emoji: '🦁',
    accent: '#c2410c',
    cards: [
      {id: 'dog', photo: '/images/flashcards/dog.jpg', emoji: '🐶', word: 'Dog', hindi: 'Kutta', bg: '#ffedd5'},
      {id: 'cat', photo: '/images/flashcards/cat.jpg', emoji: '🐱', word: 'Cat', hindi: 'Billi', bg: '#fce7f3'},
      {id: 'elephant', photo: '/images/flashcards/elephant.jpg', emoji: '🐘', word: 'Elephant', hindi: 'Haathi', bg: '#e0e7ff'},
      {id: 'cow', photo: '/images/flashcards/cow.jpg', emoji: '🐮', word: 'Cow', hindi: 'Gaay', bg: '#dcfce7'},
      {id: 'lion', photo: '/images/flashcards/lion.jpg', emoji: '🦁', word: 'Lion', hindi: 'Sher', bg: '#fef3c7'},
      {id: 'rabbit', photo: '/images/flashcards/rabbit.jpg', emoji: '🐰', word: 'Rabbit', hindi: 'Khargosh', bg: '#f3e8ff'},
    ],
  },
  fruits: {
    label: 'Fruits',
    emoji: '🍎',
    accent: '#ca1263',
    cards: [
      {id: 'apple', emoji: '🍎', word: 'Apple', hindi: 'Seb', bg: '#fee2e2'},
      {id: 'banana', emoji: '🍌', word: 'Banana', hindi: 'Kela', bg: '#fef9c3'},
      {id: 'mango', emoji: '🥭', word: 'Mango', hindi: 'Aam', bg: '#ffedd5'},
      {id: 'grapes', emoji: '🍇', word: 'Grapes', hindi: 'Angoor', bg: '#f3e8ff'},
      {id: 'orange', emoji: '🍊', word: 'Orange', hindi: 'Santra', bg: '#ffedd5'},
      {id: 'watermelon', emoji: '🍉', word: 'Watermelon', hindi: 'Tarbooz', bg: '#dcfce7'},
    ],
  },
  colors: {
    label: 'Colors',
    emoji: '🌈',
    accent: '#6d28d9',
    cards: [
      {id: 'red', swatch: '#ef4444', word: 'Red', hindi: 'Laal', bg: '#fee2e2'},
      {id: 'blue', swatch: '#3b82f6', word: 'Blue', hindi: 'Neela', bg: '#dbeafe'},
      {id: 'yellow', swatch: '#facc15', word: 'Yellow', hindi: 'Peela', bg: '#fef9c3'},
      {id: 'green', swatch: '#22c55e', word: 'Green', hindi: 'Hara', bg: '#dcfce7'},
      {id: 'pink', swatch: '#ec4899', word: 'Pink', hindi: 'Gulaabi', bg: '#fce7f3'},
      {id: 'orange-c', swatch: '#f97316', word: 'Orange', hindi: 'Narangi', bg: '#ffedd5'},
    ],
  },
  numbers: {
    label: 'Numbers',
    emoji: '🔢',
    accent: '#0369a1',
    cards: [
      {id: 'n1', big: '1', word: 'One', hindi: 'Ek', bg: '#e0f2fe'},
      {id: 'n2', big: '2', word: 'Two', hindi: 'Do', bg: '#fce7f3'},
      {id: 'n3', big: '3', word: 'Three', hindi: 'Teen', bg: '#fef9c3'},
      {id: 'n4', big: '4', word: 'Four', hindi: 'Chaar', bg: '#dcfce7'},
      {id: 'n5', big: '5', word: 'Five', hindi: 'Paanch', bg: '#f3e8ff'},
      {id: 'n6', big: '6', word: 'Six', hindi: 'Chhah', bg: '#ffedd5'},
    ],
  },
  family: {
    label: 'Family',
    emoji: '👨‍👩‍👧',
    accent: '#15803d',
    cards: [
      {id: 'mumma', emoji: '👩', word: 'Mumma', hindi: 'Maa', bg: '#fce7f3'},
      {id: 'papa', emoji: '👨', word: 'Papa', hindi: 'Pita Ji', bg: '#e0f2fe'},
      {id: 'dadi', emoji: '👵', word: 'Dadi', hindi: 'Grandmother', bg: '#fef3c7'},
      {id: 'dada', emoji: '👴', word: 'Dada', hindi: 'Grandfather', bg: '#dcfce7'},
      {id: 'nani', emoji: '👩‍🦳', word: 'Nani', hindi: 'Maternal Grandma', bg: '#f3e8ff'},
      {id: 'nana', emoji: '👨‍🦳', word: 'Nana', hindi: 'Maternal Grandpa', bg: '#ffedd5'},
    ],
  },
};

export function Flashcards() {
  const [deckKey, setDeckKey] = useState('animals');
  const [showHindi, setShowHindi] = useState(true);
  const [customPhotos, setCustomPhotos] = useState({}); // {cardId: objectUrl}
  const [customLabels, setCustomLabels] = useState({}); // {cardId: string}
  const [brokenPhotos, setBrokenPhotos] = useState({});
  const photosRef = useRef({});
  const deck = DECKS[deckKey];

  useEffect(() => {
    photosRef.current = customPhotos;
  }, [customPhotos]);

  useEffect(() => () => {
    Object.values(photosRef.current).forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function speak(word) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-IN';
    u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }

  function handleUpload(cardId, event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    const nextUrl = URL.createObjectURL(file);
    setCustomPhotos((prev) => {
      if (prev[cardId]) URL.revokeObjectURL(prev[cardId]);
      return {...prev, [cardId]: nextUrl};
    });
    setBrokenPhotos((prev) => ({...prev, [cardId]: false}));
  }

  function removeCustomPhoto(cardId) {
    setCustomPhotos((prev) => {
      if (prev[cardId]) URL.revokeObjectURL(prev[cardId]);
      const copy = {...prev};
      delete copy[cardId];
      return copy;
    });
  }

  return (
    <div className="flashWrap">
      <div className="flashToolbar">
        <div className="swatchRow" role="group" aria-label="Choose flashcard deck">
          {Object.entries(DECKS).map(([key, d]) => (
            <button
              key={key}
              type="button"
              className={`filterPill${deckKey === key ? ' isActive' : ''}`}
              aria-pressed={deckKey === key}
              onClick={() => setDeckKey(key)}
            >
              <span aria-hidden="true">{d.emoji}</span> {d.label}
            </button>
          ))}
        </div>

        <div className="flashMeta">
          <div className="langToggle" role="group" aria-label="Show Hindi labels">
            <button type="button" className={showHindi ? 'isActive' : ''} aria-pressed={showHindi} onClick={() => setShowHindi(true)}>
              EN + Hinglish
            </button>
            <button type="button" className={!showHindi ? 'isActive' : ''} aria-pressed={!showHindi} onClick={() => setShowHindi(false)}>
              EN Only
            </button>
          </div>
          <button type="button" className="btn compactBtn" onClick={() => window.print()}>
            Print A4 PDF
          </button>
        </div>
      </div>

      {deckKey === 'family' && (
        <p className="flashTip flashHidePrint">
          <strong>Add real family photos:</strong> Tap <strong>+ Add photo</strong> on any card to upload Mumma, Papa, Dadi, Dada, Nani, or Nana’s real photo (100% private on your device — never uploaded). You can also edit any card’s label before printing!
        </p>
      )}

      <div className="flashGrid">
        {deck.cards.map((card) => {
          const displayWord = customLabels[card.id] ?? card.word;
          const activePhoto = customPhotos[card.id] || (!brokenPhotos[card.id] ? card.photo : '');
          const isCustom = Boolean(customPhotos[card.id]);

          return (
            <article
              key={card.id}
              className="flashCard"
              style={{background: card.bg, '--card-accent': deck.accent}}
            >
              <button
                type="button"
                className="flashCardMain"
                onClick={() => speak(showHindi ? `${displayWord}. ${card.hindi}` : displayWord)}
                aria-label={`Hear ${displayWord}`}
              >
                {activePhoto ? (
                  <span className="flashPhotoWrap">
                    <img
                      src={activePhoto}
                      alt={displayWord}
                      onError={() => setBrokenPhotos((prev) => ({...prev, [card.id]: true}))}
                    />
                  </span>
                ) : card.swatch ? (
                  <span className="flashSwatch" style={{background: card.swatch}} aria-hidden="true" />
                ) : card.big ? (
                  <span className="flashBig" aria-hidden="true">{card.big}</span>
                ) : (
                  <span className="flashEmoji" aria-hidden="true">{card.emoji}</span>
                )}
                <strong>{displayWord}</strong>
                {showHindi && <span className="flashHindi">{card.hindi}</span>}
              </button>

              <div className="flashCardTools flashHidePrint">
                <label className="flashUploadBtn">
                  {isCustom ? 'Change photo' : '+ Add photo'}
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(event) => handleUpload(card.id, event)}
                  />
                </label>
                {isCustom && (
                  <button
                    type="button"
                    className="flashRemoveBtn"
                    onClick={() => removeCustomPhoto(card.id)}
                    aria-label={`Remove custom photo for ${displayWord}`}
                  >
                    Remove
                  </button>
                )}
                {deckKey === 'family' && (
                  <input
                    type="text"
                    className="flashLabelInput"
                    maxLength={18}
                    value={displayWord}
                    aria-label={`Edit label for ${card.word}`}
                    onChange={(event) => setCustomLabels((prev) => ({...prev, [card.id]: event.target.value}))}
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>

      <p className="note flashHidePrint">
        Tap any card to hear it spoken aloud, upload your own real photos on any card (never leaves your device), or click <strong>Print A4 PDF</strong> to print all 6 flashcards cleanly.
        {deckKey === 'animals' && ' Real animal photos via Wikimedia Commons (CC BY-SA / Unsplash).'}
      </p>
    </div>
  );
}
