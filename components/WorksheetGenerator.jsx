'use client';

import {useState} from 'react';

const COUNT_EMOJIS = ['🍎', '⭐', '🌸', '🐥', '🦋', '🎈', '🍓', '🐶'];

function makeMathItems(maxNum, op, seed) {
  const items = [];
  for (let i = 0; i < 8; i++) {
    const a = ((seed * (i + 3) * 7) % maxNum) + 1;
    const b = ((seed * (i + 5) * 3) % maxNum) + 1;
    if (op === 'sub') {
      const hi = Math.max(a, b);
      const lo = Math.min(a, b);
      items.push(`${hi} − ${lo} = `);
    } else {
      items.push(`${a} + ${b} = `);
    }
  }
  return items;
}

function makeCountItems(seed) {
  return Array.from({length: 6}, (_, i) => ({
    emoji: COUNT_EMOJIS[(seed + i) % COUNT_EMOJIS.length],
    count: ((seed * (i + 2) * 5) % 6) + 2,
  }));
}

export function WorksheetGenerator() {
  const [childName, setChildName] = useState('Hansvi');
  const [mode, setMode] = useState('letters'); // 'letters' | 'numbers' | 'math' | 'count'
  const [mathMax, setMathMax] = useState(5);
  const [mathOp, setMathOp] = useState('add');
  const [seed, setSeed] = useState(1);

  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
  const mathItems = makeMathItems(mathMax, mathOp, seed);
  const countItems = makeCountItems(seed);

  return (
    <div className="wsWrap">
      <div className="toolPanel wsControls wsHidePrint">
        <div className="toolFieldGrid">
          <label>
            <span>Child&apos;s name <small>printed at top</small></span>
            <input type="text" maxLength={24} value={childName} onChange={(e) => setChildName(e.target.value)} />
          </label>
          <div>
            <span className="toolLabel">Worksheet type</span>
            <div className="swatchRow" role="group" aria-label="Worksheet mode">
              {[
                {id: 'letters', label: 'Trace ABC'},
                {id: 'numbers', label: 'Trace 123'},
                {id: 'math', label: 'Simple Math'},
                {id: 'count', label: 'Count & Circle'},
              ].map((m) => (
                <button key={m.id} type="button" className={`filterPill${mode === m.id ? ' isActive' : ''}`} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {mode === 'math' && (
          <div className="swatchRow">
            <div className="langToggle" role="group" aria-label="Math operation">
              <button type="button" className={mathOp === 'add' ? 'isActive' : ''} aria-pressed={mathOp === 'add'} onClick={() => setMathOp('add')}>Addition (+)</button>
              <button type="button" className={mathOp === 'sub' ? 'isActive' : ''} aria-pressed={mathOp === 'sub'} onClick={() => setMathOp('sub')}>Subtraction (−)</button>
            </div>
            <div className="langToggle" role="group" aria-label="Math range">
              <button type="button" className={mathMax === 5 ? 'isActive' : ''} aria-pressed={mathMax === 5} onClick={() => setMathMax(5)}>1–5</button>
              <button type="button" className={mathMax === 10 ? 'isActive' : ''} aria-pressed={mathMax === 10} onClick={() => setMathMax(10)}>1–10</button>
              <button type="button" className={mathMax === 20 ? 'isActive' : ''} aria-pressed={mathMax === 20} onClick={() => setMathMax(20)}>1–20</button>
            </div>
          </div>
        )}

        <div className="toolActions">
          {(mode === 'math' || mode === 'count') && (
            <button type="button" className="btn secondary compactBtn" onClick={() => setSeed((s) => s + 1)}>
              🎲 New questions
            </button>
          )}
          <button type="button" className="btn compactBtn" onClick={() => window.print()}>
            Print A4 Worksheet PDF
          </button>
        </div>
      </div>

      <article className="wsSheet">
        <header className="wsHeader">
          <div>
            <p className="lookbookEyebrow">Hansvi Diaries · Kids Learning Sheet</p>
            <h2>{mode === 'letters' ? 'Trace the Letters (A–H)' : mode === 'numbers' ? 'Trace the Numbers (1–8)' : mode === 'math' ? 'Fun Maths Practice' : 'Count & Write the Number'}</h2>
          </div>
          <div className="wsMeta">
            <span>Name: <strong>{childName.trim() || '______________'}</strong></span>
            <span>Date: <strong>____ / ____ / ____</strong></span>
          </div>
        </header>

        {mode === 'letters' && (
          <div className="wsTraceList">
            {letters.map((ch) => (
              <div key={ch} className="wsTraceRow">
                <span className="wsTraceSolid">{ch}{ch.toLowerCase()}</span>
                {[0, 1, 2, 3].map((k) => <span key={k} className="wsTraceDotted">{ch}{ch.toLowerCase()}</span>)}
              </div>
            ))}
          </div>
        )}

        {mode === 'numbers' && (
          <div className="wsTraceList">
            {numbers.map((num) => (
              <div key={num} className="wsTraceRow">
                <span className="wsTraceSolid">{num}</span>
                {[0, 1, 2, 3].map((k) => <span key={k} className="wsTraceDotted">{num}</span>)}
                <span className="wsDots">{'●'.repeat(num)}</span>
              </div>
            ))}
          </div>
        )}

        {mode === 'math' && (
          <div className="wsMathGrid">
            {mathItems.map((expr, i) => (
              <div key={i} className="wsMathBox">
                <span className="wsQNum">{i + 1}.</span>
                <strong>{expr}</strong>
                <span className="wsAnswerBox" />
              </div>
            ))}
          </div>
        )}

        {mode === 'count' && (
          <div className="wsCountList">
            {countItems.map((row, i) => (
              <div key={i} className="wsCountRow">
                <div className="wsCountEmojis">
                  {Array.from({length: row.count}, (_, j) => <span key={j}>{row.emoji}</span>)}
                </div>
                <span className="wsAnswerBox" />
              </div>
            ))}
          </div>
        )}

        <footer className="wsFooter">Free printable worksheet · hansvidiaries.vitabletech.in</footer>
      </article>
    </div>
  );
}
