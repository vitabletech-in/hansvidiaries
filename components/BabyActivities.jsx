'use client';

import {useEffect, useState} from 'react';

const STORAGE_KEY = 'hansvi-activities-done';

const GROUPS = [
  {
    id: '0-3',
    label: '0–3 Months',
    focus: 'Visual tracking & gentle interaction',
    emoji: '👀',
    activities: [
      {id: 'a1', title: 'High-Contrast Card Tracking', tag: 'Visual', mins: '5 min', need: 'Black & white card or dark scarf', steps: 'Hold a bold black-and-white card 20–30 cm from baby’s face and move it slowly left to right.', benefit: 'Strengthens early eye focus and visual tracking.'},
      {id: 'a2', title: 'Mirror Smiles & Faces', tag: 'Social', mins: '5 min', need: 'Baby-safe mirror', steps: 'Hold baby near a mirror, smile wide, stick out your tongue softly, and pause for their reaction.', benefit: 'Encourages early bonding, recognition, and smiling.'},
      {id: 'a3', title: 'Soft Rattle Listening', tag: 'Sensory', mins: '4 min', need: 'Gentle rattle or crinkle cloth', steps: 'Gently shake a soft rattle off to the left, wait for baby to turn, then try the right side.', benefit: 'Develops hearing direction and head control.'},
      {id: 'a4', title: 'Chest-to-Chest Tummy Time', tag: 'Tummy Time', mins: '3–5 min', need: 'Just you!', steps: 'Recline slightly and lay baby tummy-down on your chest while talking and singing softly.', benefit: 'Builds neck and shoulder strength comfortably.'},
    ],
  },
  {
    id: '3-6',
    label: '3–6 Months',
    focus: 'Tummy-time & sensory play',
    emoji: '🧸',
    activities: [
      {id: 'b1', title: 'Mirror Tummy Time', tag: 'Tummy Time', mins: '5–10 min', need: 'Play mat + safe mirror', steps: 'Place a safe mirror right in front of baby during tummy time so they lift their head to peek.', benefit: 'Motivates longer, happier tummy-time sessions.'},
      {id: 'b2', title: 'Fabric Texture Basket', tag: 'Sensory', mins: '10 min', need: 'Cotton, soft fleece, silk dupatta', steps: 'Let supervised hands gently touch clean fabrics with different textures while naming each feeling.', benefit: 'Stimulates tactile curiosity and brain connections.'},
      {id: 'b3', title: 'Crinkle Paper Discovery', tag: 'Sensory', mins: '5 min', need: 'Clean baby-safe crinkle toy', steps: 'Let baby kick or squeeze a soft crinkle toy near their feet or palms.', benefit: 'Teaches early cause-and-effect ("I move, it makes sound!").'},
      {id: 'b4', title: 'Bicycle Legs & Song', tag: 'Motor', mins: '5 min', need: 'Warm flat surface', steps: 'Gently cycle baby’s legs in slow circles while singing a happy Hinglish rhyme or BINGO.', benefit: 'Eases tummy gas and builds leg coordination.'},
    ],
  },
  {
    id: '6-12',
    label: '6–12 Months',
    focus: 'Reaching, exploring & interactive games',
    emoji: '🙌',
    activities: [
      {id: 'c1', title: 'Peekaboo Blanket Game', tag: 'Social', mins: '5 min', need: 'Soft muslin cloth', steps: 'Hide your face or a favourite toy halfway under a light cloth and ask "Kahaan hai?" then reveal!', benefit: 'Teaches object permanence and sparks big giggles.'},
      {id: 'c2', title: 'Stack & Knock Down Cups', tag: 'Motor', mins: '10 min', need: 'Soft plastic bowls or stacking cups', steps: 'Build a small 3-cup tower and let baby knock it down excitedly — repeat!', benefit: 'Builds hand-eye coordination and cause-and-effect.'},
      {id: 'c3', title: 'Rolling Ball Exchange', tag: 'Interactive', mins: '10 min', need: 'Soft lightweight ball', steps: 'Sit across from baby and gently roll a soft ball toward them, cheering when they push it back.', benefit: 'Encourages sitting balance, reaching, and turn-taking.'},
      {id: 'c4', title: 'Kitchen Drum Band', tag: 'Sensory', mins: '8 min', need: 'Steel bowl + wooden spoon (supervised)', steps: 'Turn an upside-down steel bowl into a soft drum and tap simple rhythms together.', benefit: 'Develops rhythm, listening, and grasp strength.'},
    ],
  },
  {
    id: '1-3',
    label: '1–3 Years',
    focus: 'Language, movement & creative play',
    emoji: '🎨',
    activities: [
      {id: 'd1', title: 'Color Treasure Hunt', tag: 'Language', mins: '15 min', need: 'Household toys/cushions', steps: 'Pick one color (e.g., Yellow / Peela) and walk together finding 3 yellow things around the room.', benefit: 'Expands vocabulary, observation, and color matching.'},
      {id: 'd2', title: 'Animal Walk Dance', tag: 'Movement', mins: '10 min', need: 'Open floor space', steps: 'Call out animals — hop like a bunny, stomp like an elephant, flap like a bird!', benefit: 'Strengthens gross motor skills and imagination.'},
      {id: 'd3', title: 'Family Photo Storytelling', tag: 'Language', mins: '10 min', need: 'Family photos or Printable Flashcards', steps: 'Look at photos together and ask simple questions: "Who is smiling? Where is Papa?"', benefit: 'Sparks speech, memory, and emotional connection.'},
      {id: 'd4', title: 'Crayon Scribble & Sticker Art', tag: 'Creative', mins: '15 min', need: 'Chunky crayons + blank sheet / Coloring Book', steps: 'Let your toddler scribble freely or peel large stickers onto paper to make their own poster.', benefit: 'Develops fine-motor grip and joyful creativity.'},
    ],
  },
];

export function BabyActivities() {
  const [groupId, setGroupId] = useState('3-6');
  const [doneIds, setDoneIds] = useState([]);
  const [spotlight, setSpotlight] = useState(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setDoneIds(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  function toggleTried(id) {
    setDoneIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  const group = GROUPS.find((g) => g.id === groupId) || GROUPS[0];

  function pickRandom() {
    const pick = group.activities[Math.floor(Math.random() * group.activities.length)];
    setSpotlight(pick.id);
  }

  return (
    <div className="actWrap">
      <div className="actTabs" role="tablist" aria-label="Select baby age group">
        {GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={groupId === g.id}
            className={`storyChoice actTab${groupId === g.id ? ' isActive' : ''}`}
            onClick={() => { setGroupId(g.id); setSpotlight(null); }}
          >
            <span className="storyChoiceEmoji" aria-hidden="true">{g.emoji}</span>
            <strong>{g.label}</strong>
            <small>{g.focus}</small>
          </button>
        ))}
      </div>

      <div className="actBar">
        <p><strong>{group.label}:</strong> {group.focus}</p>
        <button type="button" className="btn secondary compactBtn" onClick={pickRandom}>
          🎲 Surprise activity
        </button>
      </div>

      <div className="actGrid">
        {group.activities.map((a) => {
          const isTried = doneIds.includes(a.id);
          const isSpot = spotlight === a.id;
          return (
            <article key={a.id} className={`actCard${isSpot ? ' isSpotlight' : ''}${isTried ? ' isTried' : ''}`}>
              <div className="actCardTop">
                <span className="vaxTag isIap">{a.tag}</span>
                <span className="vaxRoute">{a.mins}</span>
              </div>
              <h2>{a.title}</h2>
              <p className="actNeed"><strong>What you need:</strong> {a.need}</p>
              <p>{a.steps}</p>
              <p className="actBenefit"><strong>Why it helps:</strong> {a.benefit}</p>
              <button
                type="button"
                className={`btn compactBtn${isTried ? ' secondary' : ''}`}
                aria-pressed={isTried}
                onClick={() => toggleTried(a.id)}
              >
                {isTried ? '✓ Tried it!' : 'Mark as tried'}
              </button>
            </article>
          );
        })}
      </div>

      <p className="note">Always supervise babies closely during play, especially with small items, cloths, or tummy time on firm flat surfaces.</p>
    </div>
  );
}
