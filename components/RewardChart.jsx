'use client';

import {useEffect, useState} from 'react';

const STORAGE_KEY = 'hansvi-reward-chart';
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DEFAULT_HABITS = [
  'Brushed teeth nicely',
  'Tidied up toys',
  'Shared kindly',
  'Finished healthy meal',
  'Drank water',
  'Bedtime on time',
];

export function RewardChart() {
  const [childName, setChildName] = useState('Hansvi');
  const [reward, setReward] = useState('Extra bedtime storybook!');
  const [goal, setGoal] = useState(20);
  const [habits, setHabits] = useState(DEFAULT_HABITS);
  const [newHabit, setNewHabit] = useState('');
  const [stars, setStars] = useState({}); // {'0-2': true}

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p.childName) setChildName(p.childName);
        if (p.reward) setReward(p.reward);
        if (p.goal) setGoal(Number(p.goal));
        if (Array.isArray(p.habits) && p.habits.length) setHabits(p.habits);
        if (p.stars) setStars(p.stars);
      }
    } catch {
      // ignore
    }
  }, []);

  function save(next) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function toggleStar(hIdx, dIdx) {
    const key = `${hIdx}-${dIdx}`;
    setStars((prev) => {
      const next = {...prev, [key]: !prev[key]};
      save({childName, reward, goal, habits, stars: next});
      return next;
    });
  }

  function addHabit(e) {
    e.preventDefault();
    const cleaned = newHabit.trim();
    if (!cleaned || habits.length >= 10) return;
    const nextHabits = [...habits, cleaned];
    setHabits(nextHabits);
    setNewHabit('');
    save({childName, reward, goal, habits: nextHabits, stars});
  }

  function resetWeek() {
    setStars({});
    save({childName, reward, goal, habits, stars: {}});
  }

  const totalStars = Object.values(stars).filter(Boolean).length;
  const pct = Math.min(100, Math.round((totalStars / Math.max(1, goal)) * 100));

  return (
    <div className="rewardWrap">
      <div className="toolPanel rewardHidePrint">
        <div className="toolFieldGrid">
          <label>
            <span>Child&apos;s name</span>
            <input value={childName} maxLength={24} onChange={(e) => { setChildName(e.target.value); save({childName: e.target.value, reward, goal, habits, stars}); }} />
          </label>
          <label>
            <span>Weekly reward</span>
            <input value={reward} maxLength={40} onChange={(e) => { setReward(e.target.value); save({childName, reward: e.target.value, goal, habits, stars}); }} />
          </label>
        </div>

        <div className="rewardFormRow">
          <form className="rewardAddForm" onSubmit={addHabit}>
            <input value={newHabit} maxLength={32} placeholder="Add a custom habit (e.g., Said please)" onChange={(e) => setNewHabit(e.target.value)} />
            <button type="submit" className="btn secondary compactBtn">+ Add</button>
          </form>
          <div className="rewardBtns">
            <button type="button" className="btn secondary compactBtn" onClick={resetWeek}>Reset week</button>
            <button type="button" className="btn compactBtn" onClick={() => window.print()}>Print chart PDF</button>
          </div>
        </div>
      </div>

      <article className="rewardBoard">
        <header className="rewardHeader">
          <div>
            <p className="lookbookEyebrow">Weekly Star Chart</p>
            <h2>{childName.trim() || 'Super Kid'}&rsquo;s Stars</h2>
            <p>Reward goal ({goal} stars): <strong>{reward}</strong></p>
          </div>
          <div className="rewardScoreBox">
            <span className="rewardBigNum">⭐ {totalStars}</span>
            <span>{totalStars >= goal ? 'Goal unlocked! 🎉' : `${Math.max(0, goal - totalStars)} more to go`}</span>
          </div>
        </header>

        <div className="rewardProgress" aria-label={`Progress: ${pct}%`}>
          <div className="rewardProgressFill" style={{width: `${pct}%`}} />
        </div>

        <div className="rewardTableWrap">
          <table className="rewardTable">
            <thead>
              <tr>
                <th>Daily habit</th>
                {DAYS.map((d) => <th key={d}>{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {habits.map((habit, hIdx) => (
                <tr key={`${habit}-${hIdx}`}>
                  <td className="rewardHabitCell">{habit}</td>
                  {DAYS.map((day, dIdx) => {
                    const earned = Boolean(stars[`${hIdx}-${dIdx}`]);
                    return (
                      <td key={day}>
                        <button
                          type="button"
                          className={`starCell${earned ? ' isEarned' : ''}`}
                          aria-pressed={earned}
                          aria-label={`${habit} on ${day}`}
                          onClick={() => toggleStar(hIdx, dIdx)}
                        >
                          {earned ? '⭐' : '○'}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <p className="note rewardHidePrint">Saved privately in your browser — tap any circle to give a glowing star, or click <strong>Print chart PDF</strong> for the fridge!</p>
    </div>
  );
}
