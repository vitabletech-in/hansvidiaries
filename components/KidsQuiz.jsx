'use client';

import {useRef, useState} from 'react';

const QUESTION_BANK = {
  animals: [
    {q: 'Which animal says “Moo”?', options: ['Cow 🐮', 'Dog 🐶', 'Cat 🐱', 'Duck 🦆'], a: 0},
    {q: 'Which animal loves bananas?', options: ['Lion 🦁', 'Monkey 🐵', 'Fish 🐟', 'Frog 🐸'], a: 1},
    {q: 'Which animal has a long trunk?', options: ['Rabbit 🐰', 'Cat 🐱', 'Elephant 🐘', 'Bird 🐦'], a: 2},
    {q: 'Which animal hops and loves carrots?', options: ['Bear 🐻', 'Rabbit 🐰', 'Goat 🐐', 'Cow 🐮'], a: 1},
    {q: 'Which bird is India’s national bird?', options: ['Sparrow', 'Peacock 🦚', 'Crow', 'Parrot 🦜'], a: 1},
  ],
  colors: [
    {q: 'What color is the daytime sky?', options: ['Blue 🔵', 'Green 🟢', 'Red 🔴', 'Black ⚫'], a: 0},
    {q: 'What color is a ripe banana?', options: ['Purple', 'Yellow 🟡', 'Blue', 'Brown'], a: 1},
    {q: 'How many sides does a triangle have?', options: ['2', '4', '3', '5'], a: 2},
    {q: 'What shape is a round ball?', options: ['Square', 'Circle', 'Triangle', 'Star'], a: 1},
    {q: 'What color is grass?', options: ['Green 🟢', 'Pink', 'Orange', 'Blue'], a: 0},
  ],
  fruits: [
    {q: 'Which fruit is called the “King of Fruits” in India?', options: ['Apple 🍎', 'Mango 🥭', 'Pear', 'Grape 🍇'], a: 1},
    {q: 'Which fruit is red and crunchy?', options: ['Apple 🍎', 'Banana 🍌', 'Kiwi', 'Coconut'], a: 0},
    {q: 'Which vegetable is orange and crunchy?', options: ['Potato', 'Carrot 🥕', 'Onion', 'Pea'], a: 1},
    {q: 'Which fruit is green outside and red inside?', options: ['Watermelon 🍉', 'Lemon', 'Mango', 'Orange'], a: 0},
    {q: 'Which fruit grows in purple or green bunches?', options: ['Grapes 🍇', 'Pineapple', 'Papaya', 'Guava'], a: 0},
  ],
  india: [
    {q: 'What is the capital of India?', options: ['Mumbai', 'New Delhi', 'Jaipur', 'Kolkata'], a: 1},
    {q: 'Which festival is called the “Festival of Lights”?', options: ['Holi', 'Diwali 🪔', 'Eid', 'Pongal'], a: 1},
    {q: 'Which festival is the “Festival of Colors”?', options: ['Holi 🎨', 'Diwali', 'Onam', 'Baisakhi'], a: 0},
    {q: 'How many colors are in the Indian national flag?', options: ['Two', 'Three (plus wheel)', 'Five', 'One'], a: 1},
    {q: 'Which river is known as the Ganga?', options: ['A famous river in India', 'A mountain', 'A desert', 'An ocean'], a: 0},
  ],
  numbers: [
    {q: 'What comes after 4?', options: ['3', '5', '6', '2'], a: 1},
    {q: 'How many fingers are on ONE hand?', options: ['4', '6', '5', '10'], a: 2},
    {q: '1 + 2 = ?', options: ['2', '3', '4', '5'], a: 1},
    {q: 'How many wheels does a bicycle have?', options: ['1', '2', '3', '4'], a: 1},
    {q: 'What comes before 10?', options: ['8', '11', '9', '7'], a: 2},
  ],
};

const TOPICS = [
  {id: 'animals', label: 'Animals 🐶'},
  {id: 'colors', label: 'Colors & Shapes 🌈'},
  {id: 'fruits', label: 'Fruits & Veggies 🍎'},
  {id: 'india', label: 'India Fun 🇮🇳'},
  {id: 'numbers', label: 'Numbers 🔢'},
];

export function KidsQuiz() {
  const [topic, setTopic] = useState('animals');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const ctxRef = useRef(null);

  const questions = QUESTION_BANK[topic];
  const current = questions[idx];

  function playTone(freq) {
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
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.32);
    } catch {
      // ignore
    }
  }

  function switchTopic(next) {
    setTopic(next);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }

  function chooseAnswer(optIdx) {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === current.a) {
      setScore((s) => s + 1);
      playTone(659);
    } else {
      playTone(300);
    }
  }

  function nextQuestion() {
    if (idx + 1 >= questions.length) {
      setDone(true);
      playTone(784);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  }

  return (
    <div className="quizWrap">
      <div className="swatchRow quizTopics" role="group" aria-label="Choose quiz topic">
        {TOPICS.map((t) => (
          <button key={t.id} type="button" className={`filterPill${topic === t.id ? ' isActive' : ''}`} aria-pressed={topic === t.id} onClick={() => switchTopic(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {done ? (
        <div className="quizCard quizDone">
          <span className="quizBigEmoji" aria-hidden="true">{score >= 4 ? '🏆' : '🌟'}</span>
          <h2>Awesome job! You scored {score} / {questions.length}</h2>
          <p>{score === questions.length ? 'Perfect score — superstar!' : score >= 3 ? 'Great work — keep exploring!' : 'Fun try! Play again to beat your score!'}</p>
          <div className="quizStars" aria-hidden="true">{'⭐'.repeat(Math.max(1, score))}</div>
          <button type="button" className="btn" onClick={() => switchTopic(topic)}>Play again</button>
        </div>
      ) : (
        <div className="quizCard">
          <div className="quizTop">
            <span className="pageNumber">Question {idx + 1} of {questions.length}</span>
            <span className="vaxDatePill">Score: {score}</span>
          </div>
          <h2>{current.q}</h2>
          <div className="quizOptions">
            {current.options.map((opt, i) => {
              const cls = picked === null
                ? ''
                : i === current.a
                  ? 'isCorrect'
                  : i === picked
                    ? 'isWrong'
                    : '';
              return (
                <button key={opt} type="button" className={`quizOption ${cls}`} disabled={picked !== null} onClick={() => chooseAnswer(i)}>
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="quizFeedback" role="status" aria-live="polite">
              <span>{picked === current.a ? '🎉 Yay! That’s right!' : `Nice try! Answer: ${current.options[current.a]}`}</span>
              <button type="button" className="btn compactBtn" onClick={nextQuestion}>
                {idx + 1 >= questions.length ? 'See score' : 'Next question →'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
