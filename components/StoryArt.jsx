export function StoryArt({scene, theme}) {
  if (theme === 'star') {
    if (scene === 'star-smile') {
      return (
        <svg className="storyArt" viewBox="0 0 220 120" aria-hidden="true">
          <circle cx="110" cy="60" r="44" fill="#fde68a" opacity="0.35" />
          <path d="M110 22l9.5 22.5L144 47l-18.5 16 5.5 24-21-12.5L89 87l5.5-24L76 47l24.5-2.5L110 22Z" fill="#fbbf24" />
          <circle cx="101" cy="57" r="3" fill="#4c1d95" />
          <circle cx="119" cy="57" r="3" fill="#4c1d95" />
          <path d="M102 65q8 7 16 0" stroke="#4c1d95" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="36" r="4" fill="#fcd34d" />
          <circle cx="176" cy="40" r="3.5" fill="#f9a8d4" />
          <circle cx="164" cy="88" r="4.5" fill="#c4b5fd" />
          <circle cx="58" cy="84" r="3" fill="#fde68a" />
        </svg>
      );
    }
    if (scene === 'star-clouds') {
      return (
        <svg className="storyArt" viewBox="0 0 220 120" aria-hidden="true">
          <path d="M40 78a16 16 0 0 1 12-27 22 22 0 0 1 42-4 15 15 0 0 1 14 31H40Z" fill="#fff" opacity="0.95" />
          <path d="M116 90a14 14 0 0 1 10-23 18 18 0 0 1 35-3 13 13 0 0 1 13 26h-58Z" fill="#ede9fe" />
          <path d="M158 24l4 10 10 1.2-8 7 2.4 10.2-8.4-5.4-8.4 5.4 2.4-10.2-8-7 10-1.2 4-10Z" fill="#fbbf24" />
          <circle cx="52" cy="28" r="3" fill="#fde68a" />
          <circle cx="112" cy="24" r="2.5" fill="#fff" />
          <circle cx="192" cy="64" r="3" fill="#f9a8d4" />
        </svg>
      );
    }
    return (
      <svg className="storyArt" viewBox="0 0 220 120" aria-hidden="true">
        <path d="M126 24a34 34 0 1 0 32 54 28 28 0 1 1-32-54Z" fill="#fde68a" />
        <path d="M72 30l4 9 9.5 1-7.2 6.4 2.2 9.6-8.5-5-8.5 5 2.2-9.6-7.2-6.4 9.5-1 4-9Z" fill="#fbbf24" />
        <path d="M168 28l2.5 5.5 6 .6-4.5 4 1.3 6-5.3-3.2-5.3 3.2 1.3-6-4.5-4 6-.6 2.5-5.5Z" fill="#f9a8d4" />
        <path d="M40 94a12 12 0 0 1 10-19 16 16 0 0 1 31-2 11 11 0 0 1 9 21H40Z" fill="#fff" opacity="0.88" />
        <circle cx="182" cy="88" r="3.5" fill="#c4b5fd" />
        <circle cx="98" cy="22" r="2.5" fill="#fff" />
      </svg>
    );
  }

  if (theme === 'garden') {
    if (scene === 'garden-butterfly') {
      return (
        <svg className="storyArt" viewBox="0 0 220 120" aria-hidden="true">
          <path d="M110 62C92 32 58 28 60 56c1 17 20 22 50 6Z" fill="#f472b6" />
          <path d="M110 62c18-30 52-34 50-6-1 17-20 22-50 6Z" fill="#fb7185" />
          <path d="M110 66c-16 10-38 22-30 34 6 9 22 0 30-18Z" fill="#fbbf24" />
          <path d="M110 66c16 10 38 22 30 34-6 9-22 0-30-18Z" fill="#f59e0b" />
          <rect x="106" y="42" width="8" height="44" rx="4" fill="#4c1d95" />
          <path d="M108 42q-8-14-16-12M112 42q8-14 16-12" stroke="#4c1d95" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="42" cy="88" r="5" fill="#fde047" />
          <circle cx="178" cy="84" r="6" fill="#fda4af" />
          <circle cx="166" cy="28" r="4" fill="#86efac" />
        </svg>
      );
    }
    return (
      <svg className="storyArt" viewBox="0 0 220 120" aria-hidden="true">
        <circle cx="174" cy="30" r="18" fill="#fde047" />
        <path d="M10 100q55-26 100-4t100-2v26H10Z" fill="#bbf7d0" />
        <g transform="translate(64 62)">
          <line x1="0" y1="10" x2="0" y2="42" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="-2" r="9" fill="#f472b6" />
          <circle cx="10" cy="6" r="9" fill="#f472b6" />
          <circle cx="6" cy="18" r="9" fill="#f472b6" />
          <circle cx="-6" cy="18" r="9" fill="#f472b6" />
          <circle cx="-10" cy="6" r="9" fill="#f472b6" />
          <circle cx="0" cy="9" r="7" fill="#fde047" />
        </g>
        <g transform="translate(128 68) scale(0.85)">
          <line x1="0" y1="10" x2="0" y2="40" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="-2" r="9" fill="#c084fc" />
          <circle cx="10" cy="6" r="9" fill="#c084fc" />
          <circle cx="6" cy="18" r="9" fill="#c084fc" />
          <circle cx="-6" cy="18" r="9" fill="#c084fc" />
          <circle cx="-10" cy="6" r="9" fill="#c084fc" />
          <circle cx="0" cy="9" r="7" fill="#fde68a" />
        </g>
        <circle cx="38" cy="40" r="3" fill="#fff" />
        <circle cx="96" cy="28" r="4" fill="#fbcfe8" />
      </svg>
    );
  }

  if (theme === 'moon') {
    if (scene === 'moon-morning') {
      return (
        <svg className="storyArt" viewBox="0 0 220 120" aria-hidden="true">
          <circle cx="110" cy="72" r="34" fill="#fbbf24" />
          <path d="M110 18v12M56 36l9 8M164 36l-9 8M38 74h12M170 74h12" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          <path d="M36 96a16 16 0 0 1 14-24 22 22 0 0 1 42-2 14 14 0 0 1 12 26H36Z" fill="#fff" />
          <path d="M118 98a14 14 0 0 1 12-22 18 18 0 0 1 36-2 13 13 0 0 1 12 24h-60Z" fill="#fff7ed" />
          <circle cx="100" cy="68" r="2.8" fill="#78350f" />
          <circle cx="120" cy="68" r="2.8" fill="#78350f" />
          <path d="M103 75q7 6 14 0" stroke="#78350f" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      );
    }
    return (
      <svg className="storyArt" viewBox="0 0 220 120" aria-hidden="true">
        <path d="M112 18a38 38 0 1 0 38 58 31 31 0 1 1-38-58Z" fill="#fef08a" />
        <path d="M34 86a15 15 0 0 1 12-24 21 21 0 0 1 40-3 14 14 0 0 1 12 27H34Z" fill="#e0e7ff" />
        <path d="M126 92a13 13 0 0 1 10-20 18 18 0 0 1 34-2 12 12 0 0 1 10 22h-54Z" fill="#fff" opacity="0.95" />
        <circle cx="62" cy="34" r="3.5" fill="#fde68a" />
        <circle cx="168" cy="28" r="3" fill="#fff" />
        <circle cx="184" cy="52" r="2.5" fill="#fbcfe8" />
        <circle cx="48" cy="52" r="2" fill="#fff" />
      </svg>
    );
  }

  // BINGO / sunshine theme
  return (
    <svg className="storyArt" viewBox="0 0 220 120" aria-hidden="true">
      <path d="M40 96a70 70 0 0 1 140 0" fill="none" stroke="#f472b6" strokeWidth="10" strokeLinecap="round" opacity="0.85" />
      <path d="M54 96a56 56 0 0 1 112 0" fill="none" stroke="#fbbf24" strokeWidth="10" strokeLinecap="round" opacity="0.9" />
      <path d="M68 96a42 42 0 0 1 84 0" fill="none" stroke="#60a5fa" strokeWidth="10" strokeLinecap="round" opacity="0.85" />
      <g transform="translate(88 44)">
        <path d="M12 34V8l24-6v26" stroke="#ca1263" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="7" cy="36" r="7" fill="#ca1263" />
        <circle cx="31" cy="30" r="7" fill="#ca1263" />
      </g>
      <circle cx="44" cy="34" r="4" fill="#fbbf24" />
      <circle cx="176" cy="30" r="4.5" fill="#f472b6" />
      <path d="M172 62l3 7 7 .8-5.3 4.8 1.6 7.2-6.3-3.8-6.3 3.8 1.6-7.2-5.3-4.8 7-.8 3-7Z" fill="#fbbf24" />
    </svg>
  );
}
