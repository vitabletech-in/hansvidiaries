'use client';

import {useState} from 'react';

const DECKS = {
  animals: {
    label: 'Animals',
    emoji: '🦁',
    accent: '#c2410c',
    cards: [
      {emoji: '🐶', word: 'Dog', hindi: 'Kutta', bg: '#ffedd5'},
      {emoji: '🐱', word: 'Cat', hindi: 'Billi', bg: '#fce7f3'},
      {emoji: '🐘', word: 'Elephant', hindi: 'Haathi', bg: '#e0e7ff'},
      {emoji: '🐮', word: 'Cow', hindi: 'Gaay', bg: '#dcfce7'},
      {emoji: '🦁', word: 'Lion', hindi: 'Sher', bg: '#fef3c7'},
      {emoji: '🐰', word: 'Rabbit', hindi: 'Khargosh', bg: '#f3e8ff'},
    ],
  },
  fruits: {
    label: 'Fruits',
    emoji: '🍎',
    accent: '#ca1263',
    cards: [
      {emoji: '🍎', word: 'Apple', hindi: 'Seb', bg: '#fee2e2'},
      {emoji: '🍌', word: 'Banana', hindi: 'Kela', bg: '#fef9c3'},
      {emoji: '🥭', word: 'Mango', hindi: 'Aam', bg: '#ffedd5'},
      {emoji: '🍇', word: 'Grapes', hindi: 'Angoor', bg: '#f3e8ff'},
      {emoji: '🍊', word: 'Orange', hindi: 'Santra', bg: '#ffedd5'},
      {emoji: '🍉', word: 'Watermelon', hindi: 'Tarbooz', bg: '#dcfce7'},
    ],
  },
  colors: {
    label: 'Colors',
    emoji: '🌈',
    accent: '#6d28d9',
    cards: [
      {swatch: '#ef4444', word: 'Red', hindi: 'Laal', bg: '#fee2e2'},
      {swatch: '#3b82f6', word: 'Blue', hindi: 'Neela', bg: '#dbeafe'},
      {swatch: '#facc15', word: 'Yellow', hindi: 'Peela', bg: '#fef9c3'},
      {swatch: '#22c55e', word: 'Green', hindi: 'Hara', bg: '#dcfce7'},
      {swatch: '#ec4899', word: 'Pink', hindi: 'Gulaabi', bg: '#fce7f3'},
      {swatch: '#f97316', word: 'Orange', hindi: 'Narangi', bg: '#ffedd5'},
    ],
  },
  numbers: {
    label: 'Numbers',
    emoji: '🔢',
    accent: '#0369a1',
    cards: [
      {big: '1', word: 'One', hindi: 'Ek', bg: '#e0f2fe'},
      {big: '2', word: 'Two', hindi: 'Do', bg: '#fce7f3'},
      {big: '3', word: 'Three', hindi: 'Teen', bg: '#fef9c3'},
      {big: '4', word: 'Four', hindi: 'Chaar', bg: '#dcfce7'},
      {big: '5', word: 'Five', hindi: 'Paanch', bg: '#f3e8ff'},
      {big: '6', word: 'Six', hindi: 'Chhah', bg: '#ffedd5'},
    ],
  },
  family: {
    label: 'Family',
    emoji: '👨‍👩‍👧',
    accent: '#15803d',
    cards: [
      {emoji: '👩', word: 'Mumma', hindi: 'Maa', bg: '#fce7f3'},
      {emoji: '👨', word: 'Papa', hindi: 'Pita Ji', bg: '#e0f2fe'},
      {emoji: '👵', word: 'Dadi', hindi: 'Grandmother', bg: '#fef3c7'},
      {emoji: '👴', word: 'Dada', hindi: 'Grandfather', bg: '#dcfce7'},
      {emoji: '👩‍🦳', word: 'Nani', hindi: 'Maternal Grandma', bg: '#f3e8ff'},
      {emoji: '👨‍🦳', word: 'Nana', hindi: 'Maternal Grandpa', bg: '#ffedd5'},
    ],
  },
};

export function Flashcards() {
  const [deckKey, setDeckKey] = useState('animals');
  const [showHindi, setShowHindi] = useState(true);
  const deck = DECKS[deckKey];

  function speak(word) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'en-IN';
    u.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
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

      <div className="flashGrid">
        {deck.cards.map((card) => (
          <button
            key={card.word}
            type="button"
            className="flashCard"
            style={{background: card.bg, '--card-accent': deck.accent}}
            onClick={() => speak(showHindi ? `${card.word}. ${card.hindi}` : card.word)}
            aria-label={`Hear ${card.word}`}
          >
            {card.swatch ? (
              <span className="flashSwatch" style={{background: card.swatch}} aria-hidden="true" />
            ) : card.big ? (
              <span className="flashBig" aria-hidden="true">{card.big}</span>
            ) : (
              <span className="flashEmoji" aria-hidden="true">{card.emoji}</span>
            )}
            <strong>{card.word}</strong>
            {showHindi && <span className="flashHindi">{card.hindi}</span>}
          </button>
        ))}
      </div>

      <p className="note">Tap any card to hear it spoken aloud, or click <strong>Print A4 PDF</strong> to print all 6 flashcards cleanly (cut along the borders!).</p>
    </div>
  );
}
