'use client';

import Image from 'next/image';
import {AnimatePresence, LazyMotion, m, useInView, useReducedMotion} from 'framer-motion';
import {useEffect, useId, useRef, useState, useSyncExternalStore} from 'react';
import {photos} from '../data/photos';
import {ALL_TOOLS_COUNT, TOOL_CATEGORIES} from '../data/tools';
import {getStories} from './storyData';
import {StoryArt} from './StoryArt';

const loadMotion = () => import('./motion-features').then((module) => module.default);
const ease = [0.22, 1, 0.36, 1];
const pageTurn = {
  enter: (direction) => ({opacity: direction ? 0 : 1, rotateY: 34 * direction}),
  open: (direction) => ({opacity: 1, rotateY: 0, transition: {duration: direction ? 0.28 : 0, ease}}),
  exit: (direction) => ({
    opacity: direction ? 0 : 1,
    rotateY: -34 * direction,
    transition: {duration: direction ? 0.22 : 0, ease: 'easeIn'},
  }),
};

export function SiteMotion({children}) {
  return <LazyMotion features={loadMotion} strict>{children}</LazyMotion>;
}

function useEntrance(delay = 0) {
  const ref = useRef(null);
  const inView = useInView(ref, {once: true, amount: 'some'});
  const reduced = useReducedMotion();

  return {
    ref,
    initial: false,
    animate: inView && !reduced ? {
      opacity: [0.75, 1],
      y: [12, 0],
      transition: {duration: 0.55, delay, ease},
    } : {opacity: 1, y: 0},
  };
}

function ArrowIcon({direction = 'right'}) {
  return (
    <svg className={`icon icon-${direction}`} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M7 5h8v8M15 5 5 15" />
    </svg>
  );
}

const mobileDestinations = [
  {id: 'home', label: 'Home', href: '/#site-top', icon: 'M2.5 9.5 10 3l7.5 6.5M4.5 8v9h4v-5h3v5h4V8'},
  {id: 'portfolio', label: 'Portfolio', href: '/model/', icon: 'M5 3.5h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM3 13l4-4 3 3 2-2 5 5M12.5 7h.01'},
  {id: 'tools', label: 'Tools', href: '/tools/', icon: 'M3.5 3.5h5.5v5.5H3.5zm7.5 0h5.5v5.5H11zm-7.5 7.5h5.5v5.5H3.5zm7.5 0h5.5v5.5H11z'},
  {id: 'sleep', label: 'Sleep', href: '/sleep/', icon: 'M13.8 3.2a6.8 6.8 0 1 0 3 10.6 5.6 5.6 0 1 1-3-10.6Z'},
  {id: 'storybook', label: 'Story', href: '/#storybook', icon: 'M10 5.5C8 4 5 4 3 4.5v11c2-.5 5-.5 7 1 2-1.5 5-1.5 7-1v-11c-2-.5-5-.5-7 1Zm0 0v11'},
];

function subscribeToLocation(onChange) {
  window.addEventListener('hashchange', onChange);
  window.addEventListener('popstate', onChange);
  return () => {
    window.removeEventListener('hashchange', onChange);
    window.removeEventListener('popstate', onChange);
  };
}

function getMobileDestination() {
  const {pathname, hash} = window.location;
  if (pathname.startsWith('/model')) return 'portfolio';
  if (pathname.startsWith('/sleep')) return 'sleep';
  if (
    pathname.startsWith('/tools') ||
    pathname.startsWith('/milestones') ||
    pathname.startsWith('/collage') ||
    pathname.startsWith('/studio') ||
    pathname.startsWith('/rattle') ||
    pathname.startsWith('/piano') ||
    pathname.startsWith('/game') ||
    pathname.startsWith('/flashcards') ||
    pathname.startsWith('/vaccines') ||
    pathname.startsWith('/activities') ||
    pathname.startsWith('/worksheets') ||
    pathname.startsWith('/quiz') ||
    pathname.startsWith('/invites') ||
    pathname.startsWith('/rewards') ||
    pathname.startsWith('/coloring') ||
    pathname.startsWith('/names')
  ) return 'tools';
  if (pathname !== '/') return null;
  if (hash === '#storybook') return 'storybook';
  return 'home';
}

function ChevronIcon() {
  return (
    <svg className="icon chevronIcon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 7.5 10 12.5l5-5" />
    </svg>
  );
}

function MobileTabBar({onOpenTools, toolsOpen}) {
  const active = useSyncExternalStore(subscribeToLocation, getMobileDestination, () => null);
  return (
    <nav className="mobileTabBar" aria-label="Mobile navigation">
      {mobileDestinations.map(({id, label, href, icon}) => {
        if (id === 'tools') {
          const isCurrent = toolsOpen || active === 'tools';
          return (
            <button
              key={id}
              type="button"
              className="mobileTabBtn"
              aria-expanded={toolsOpen}
              aria-controls="mobile-tools-sheet"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={onOpenTools}
            >
              <span className="mobileTabIcon">
                <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              <span>{label}</span>
            </button>
          );
        }
        return (
          <a
            key={id}
            href={href}
            aria-current={active === id && !toolsOpen ? (id === 'storybook' ? 'location' : 'page') : undefined}
          >
            <span className="mobileTabIcon">
              <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d={icon} />
              </svg>
            </span>
            <span>{label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function Nav() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const megaRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileSheetOpen(false);
      }
    }
    function onClickOutside(e) {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileSheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileSheetOpen]);

  function openMega() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setMegaOpen(true);
  }

  function scheduleCloseMega() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 160);
  }

  return (
    <>
      <header className="nav" id="site-top">
        <div className="navInner">
          <a className="logo" href="/" aria-label="Hansvi Diaries home">
            Hansvi <span>Diaries</span>
          </a>
          <nav className="desktopNav" aria-label="Primary navigation">
            <a href="/model/">Portfolio</a>

            <div
              className="megaWrap"
              ref={megaRef}
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                className={`megaTrigger${megaOpen ? ' isOpen' : ''}`}
                aria-expanded={megaOpen}
                aria-controls="desktop-mega-menu"
                onClick={() => setMegaOpen((v) => !v)}
              >
                Parent tools <ChevronIcon />
              </button>

              {megaOpen && (
                <div
                  id="desktop-mega-menu"
                  className="megaPanel"
                  role="region"
                  aria-label="All free parent and kids tools"
                >
                  <div className="megaGrid">
                    {TOOL_CATEGORIES.map((cat) => (
                      <div key={cat.id} className="megaCol">
                        <p className="megaColTitle">{cat.shortTitle}</p>
                        <ul>
                          {cat.items.map((tool) => (
                            <li key={tool.href}>
                              <a href={tool.href} onClick={() => setMegaOpen(false)}>
                                <span className="megaItemIcon" style={{background: tool.tileBg}} aria-hidden="true">
                                  {tool.emoji}
                                </span>
                                <span className="megaItemText">
                                  <strong>{tool.short}</strong>
                                  <small>{tool.blurb}</small>
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="megaFooter">
                    <span>{ALL_TOOLS_COUNT} free tools · Private on device · Works offline</span>
                    <a href="/tools/" onClick={() => setMegaOpen(false)}>Explore full Tools Hub →</a>
                  </div>
                </div>
              )}
            </div>

            <a href="/vaccines/">Vaccines</a>
            <a href="/#storybook">Storybook</a>
            <a className="navAction" href="https://www.instagram.com/hansvidiaries/">
              Instagram DM <ExternalIcon />
            </a>
          </nav>
        </div>
      </header>

      <MobileTabBar
        toolsOpen={mobileSheetOpen}
        onOpenTools={() => setMobileSheetOpen((v) => !v)}
      />

      {mobileSheetOpen && (
        <div
          className="appSheetBackdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileSheetOpen(false);
          }}
        >
          <aside
            id="mobile-tools-sheet"
            className="appSheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="app-sheet-title"
          >
            <div className="appSheetHandle" aria-hidden="true" />
            <header className="appSheetHeader">
              <div>
                <p className="eyebrow">{ALL_TOOLS_COUNT} free tools · Offline ready</p>
                <h2 id="app-sheet-title">Parent &amp; Kids Apps</h2>
              </div>
              <button
                type="button"
                className="familySetupClose"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close tools menu"
              >
                ×
              </button>
            </header>

            <div className="appSheetBody">
              {TOOL_CATEGORIES.map((cat) => (
                <section key={cat.id} className="appSheetGroup">
                  <h3>{cat.title}</h3>
                  <div className="appIconGrid">
                    {cat.items.map((tool) => (
                      <a
                        key={tool.href}
                        href={tool.href}
                        className="appTile"
                        onClick={() => setMobileSheetOpen(false)}
                      >
                        <span className="appTileIcon" style={{background: tool.tileBg}} aria-hidden="true">
                          {tool.emoji}
                        </span>
                        <span className="appTileLabel">{tool.short}</span>
                      </a>
                    ))}
                  </div>
                </section>
              ))}
              <a
                href="/tools/"
                className="btn appSheetAllBtn"
                onClick={() => setMobileSheetOpen(false)}
              >
                View all {ALL_TOOLS_COUNT} tools hub →
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export function Hero() {
  const photo = photos[2];
  const copyEntrance = useEntrance();
  const portraitEntrance = useEntrance(0.1);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <m.div className="heroText" {...copyEntrance}>
        <p className="eyebrow">Parent-managed baby diary and model portfolio</p>
        <h1 id="hero-title">Tiny human.<br /><em>Big attitude.</em></h1>
        <p className="lead">
          Hansvi ke everyday expressions, playful moments aur brand-ready baby model portfolio sab ek warm little corner mein.
        </p>
        <div className="cta">
          <a className="btn" href="/model/">View model portfolio <ArrowIcon /></a>
          <a className="btn secondary" href="https://www.youtube.com/@hansvidiaries">Watch Shorts <ExternalIcon /></a>
        </div>
        <dl className="stats" aria-label="Hansvi Diaries publishing details">
          <div><dt>Reels</dt><dd>Daily moments</dd></div>
          <div><dt>Shorts</dt><dd>3 every day</dd></div>
          <div><dt>Enquiries</dt><dd>Parent-managed</dd></div>
        </dl>
      </m.div>
      <m.figure className="heroPortrait" {...portraitEntrance}>
        <div className="photoFrame">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            priority
            sizes="(max-width: 850px) 92vw, 43vw"
          />
          <span className="portraitHandle">@hansvidiaries</span>
          <span className="portraitSticker">Hello, guys!</span>
        </div>
      </m.figure>
    </section>
  );
}

function HeartIcon({filled = false}) {
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden="true" style={filled ? {fill: 'currentColor'} : undefined}>
      <path d="M10 16.5s-6-3.7-6-8.2A3.3 3.3 0 0 1 7.3 5c1.1 0 2.1.6 2.7 1.5A3.3 3.3 0 0 1 12.7 5 3.3 3.3 0 0 1 16 8.3c0 4.5-6 8.2-6 8.2Z" />
    </svg>
  );
}

function PrintIcon() {
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6 7V3h8v4M5 14H3.5A1.5 1.5 0 0 1 2 12.5v-3A2.5 2.5 0 0 1 4.5 7h11A2.5 2.5 0 0 1 18 9.5v3a1.5 1.5 0 0 1-1.5 1.5H15M6 11h8v6H6z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M7 7h8a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 15 17H7a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 7 7ZM4.5 13H4a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 4 3h8a1.5 1.5 0 0 1 1.5 1.5V5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4.5 10.5 8 14l7.5-8" />
    </svg>
  );
}

const SHORTLIST_KEY = 'hansvi-brand-shortlist';

function slugifyTag(tag) {
  return tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function Gallery({limit, enableTools = false}) {
  const [index, setIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [savedSrcs, setSavedSrcs] = useState([]);
  const [copied, setCopied] = useState(false);
  const openerRef = useRef(null);
  const reduced = useReducedMotion();

  const tags = enableTools ? [...new Set(photos.map((p) => p.tag))] : [];
  const baseList = limit ? photos.slice(0, limit) : photos;
  const savedPhotos = enableTools ? photos.filter((p) => savedSrcs.includes(p.src)) : [];

  const list = !enableTools
    ? baseList
    : activeFilter === 'all'
      ? photos
      : activeFilter === 'shortlist'
        ? savedPhotos
        : photos.filter((p) => slugifyTag(p.tag) === activeFilter);

  useEffect(() => {
    if (!enableTools) return;
    try {
      const raw = window.localStorage.getItem(SHORTLIST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((src) => photos.some((p) => p.src === src));
          setSavedSrcs(valid);
        }
      }
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }

    const hash = window.location.hash.replace(/^#/, '').toLowerCase();
    if (hash === 'shortlist') {
      setActiveFilter('shortlist');
    } else if (tags.some((tag) => slugifyTag(tag) === hash)) {
      setActiveFilter(hash);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enableTools]);

  useEffect(() => {
    if (!enableTools || activeFilter !== 'shortlist') return;
    if (savedSrcs.length === 0) selectFilter('all');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedSrcs.length, activeFilter, enableTools]);

  function selectFilter(next) {
    setActiveFilter(next);
    setIndex(null);
    if (!enableTools) return;
    const url = new URL(window.location.href);
    url.hash = next === 'all' ? '' : next;
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  function toggleSaved(src) {
    setCopied(false);
    setSavedSrcs((prev) => {
      const next = prev.includes(src) ? prev.filter((item) => item !== src) : [...prev, src];
      try {
        window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }

  function clearShortlist() {
    setCopied(false);
    setSavedSrcs([]);
    try {
      window.localStorage.removeItem(SHORTLIST_KEY);
    } catch {
      // Ignore storage errors.
    }
  }

  async function copyEnquiry() {
    const lines = [
      'Hi @hansvidiaries! We’d love to enquire about a brand collaboration with Hansvi.',
      '',
      'Selected portraits:',
      ...savedPhotos.map((p) => `- ${p.title} (${p.tag})`),
      '',
      'Portfolio: https://hansvidiaries.vitabletech.in/model/',
    ];
    const message = lines.join('\n');
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const area = document.createElement('textarea');
      area.value = message;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 3200);
  }

  function dismiss() {
    setIndex(null);
    requestAnimationFrame(() => openerRef.current?.focus({preventScroll: true}));
  }

  const filterLabel = activeFilter === 'all'
    ? `Showing all ${photos.length} portraits`
    : activeFilter === 'shortlist'
      ? `Showing ${list.length} shortlisted portrait${list.length === 1 ? '' : 's'}`
      : `Showing ${list.length} of ${photos.length} portraits`;

  return (
    <>
      {enableTools && (
        <div className="galleryToolbar">
          <div className="filterBar" role="group" aria-label="Filter portraits by look">
            <button
              type="button"
              className={`filterPill${activeFilter === 'all' ? ' isActive' : ''}`}
              aria-pressed={activeFilter === 'all'}
              onClick={() => selectFilter('all')}
            >
              All <span>{photos.length}</span>
            </button>
            {tags.map((tag) => {
              const slug = slugifyTag(tag);
              const count = photos.filter((p) => p.tag === tag).length;
              return (
                <button
                  key={tag}
                  type="button"
                  className={`filterPill${activeFilter === slug ? ' isActive' : ''}`}
                  aria-pressed={activeFilter === slug}
                  onClick={() => selectFilter(slug)}
                >
                  {tag} <span>{count}</span>
                </button>
              );
            })}
            {savedPhotos.length > 0 && (
              <button
                type="button"
                className={`filterPill filterShortlist${activeFilter === 'shortlist' ? ' isActive' : ''}`}
                aria-pressed={activeFilter === 'shortlist'}
                onClick={() => selectFilter('shortlist')}
              >
                <HeartIcon filled /> Shortlist <span>{savedPhotos.length}</span>
              </button>
            )}
          </div>
          <div className="toolbarMeta">
            <p className="filterCount" aria-live="polite">{filterLabel}</p>
            <button type="button" className="btn secondary compactBtn" onClick={() => window.print()}>
              <PrintIcon /> Save lookbook PDF
            </button>
          </div>
        </div>
      )}

      <div className={`grid${enableTools ? ' gridFiltered' : ''}`}>
        {list.map((photo, position) => {
          const isSaved = enableTools && savedSrcs.includes(photo.src);
          const cardButton = (
            <button
              type="button"
              className="photoCard"
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setIndex(position);
              }}
              aria-label={`Open ${photo.title} portrait`}
              aria-haspopup="dialog"
            >
              <span className="photoImage">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  fetchPriority="low"
                  draggable={false}
                  onContextMenu={(event) => event.preventDefault()}
                />
                <span className="photoCategory">{photo.tag}</span>
                <span className="photoOpen" aria-hidden="true"><ExternalIcon /></span>
              </span>
              <span className="photoCaption">
                <strong>{photo.title}</strong>
              </span>
            </button>
          );

          if (!enableTools) {
            return <div key={photo.src} className="photoSlot">{cardButton}</div>;
          }

          return (
            <m.article
              key={`${activeFilter}-${photo.src}`}
              className="photoCardWrap"
              initial={reduced ? false : {opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.28, delay: Math.min(position * 0.025, 0.2), ease}}
            >
              {cardButton}
              <button
                type="button"
                className={`photoSave${isSaved ? ' isSaved' : ''}`}
                aria-pressed={isSaved}
                aria-label={isSaved ? `Remove ${photo.title} from brand shortlist` : `Save ${photo.title} to brand shortlist`}
                title={isSaved ? 'Remove from shortlist' : 'Save for brand enquiry'}
                onClick={() => toggleSaved(photo.src)}
              >
                <HeartIcon filled={isSaved} />
              </button>
            </m.article>
          );
        })}
      </div>

      {enableTools && (
        <div className="printLookbook" aria-hidden="true">
          <div className="lookbookHeader">
            <div>
              <p className="lookbookEyebrow">Hansvi Diaries · Brand Lookbook</p>
              <p className="lookbookTitle">Hansvi Singh</p>
              <p>Parent-managed baby model portfolio · India · Enquiries via Instagram DM @hansvidiaries</p>
              <p>© 2026 VitableTech · Preview only — no reuse, repost, or editing without prior written permission.</p>
            </div>
            <div className="lookbookFacts">
              <div><strong>Categories</strong><span>Clothing · Toys · Baby Care</span></div>
              <div><strong>Formats</strong><span>Stills · Reels · Shorts</span></div>
              <div><strong>Portraits</strong><span>{list.length} selected</span></div>
            </div>
          </div>
          <div className="lookbookGrid">
            {list.map((photo) => (
              <figure key={photo.src} className="lookbookItem">
                <img src={photo.src} alt={photo.alt} />
                <figcaption><strong>{photo.title}</strong><span>{photo.tag}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {enableTools && savedPhotos.length > 0 && (
        <aside className="shortlistBar" aria-label="Brand shortlist actions">
          <div className="shortlistSummary">
            <HeartIcon filled />
            <span><strong>{savedPhotos.length}</strong> portrait{savedPhotos.length === 1 ? '' : 's'} saved</span>
          </div>
          <div className="shortlistActions">
            <button type="button" className="btn compactBtn shortlistCopy" onClick={copyEnquiry}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span>{copied ? 'Copied!' : 'Copy DM message'}</span>
            </button>
            <a className="btn secondary compactBtn" href="https://www.instagram.com/hansvidiaries/">
              Instagram DM <ExternalIcon />
            </a>
            <button type="button" className="shortlistClear" onClick={clearShortlist} aria-label="Clear shortlist">
              Clear
            </button>
          </div>
        </aside>
      )}

      {index !== null && list[index] && (
        <PortraitViewer
          photo={list[index]}
          index={index}
          count={list.length}
          dismiss={dismiss}
          move={(step) => setIndex((current) => (current + step + list.length) % list.length)}
        />
      )}
    </>
  );
}

function PortraitViewer({photo, index, count, dismiss, move}) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchStart = useRef(null);
  const direction = useRef(0);
  const titleId = useId();
  const reduced = useReducedMotion();
  const [failedSrc, setFailedSrc] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    closeRef.current.focus({preventScroll: true});
    document.body.style.overflow = 'hidden';
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function navigate(step) {
    direction.current = step;
    move(step);
  }

  function handleKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      navigate(event.key === 'ArrowLeft' ? -1 : 1);
    }
    if (event.key === 'Tab') {
      const buttons = dialogRef.current.querySelectorAll('button');
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey ? event.target === first : event.target === last) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
  }

  return (
    <dialog
      className="lightbox"
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onKeyDown={handleKeys}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <m.div
        className="lightboxPanel"
        initial={reduced ? false : {opacity: 0, scale: 0.98}}
        animate={{opacity: 1, scale: 1}}
        transition={{duration: 0.3, ease}}
      >
        <header className="lightboxHeader">
          <span>Portrait {index + 1} of {count}</span>
          <button type="button" ref={closeRef} className="viewerButton" onClick={dismiss} aria-label="Close portrait">
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <div
          className="lightboxStage"
          onTouchStart={(event) => {
            const touch = event.touches[0];
            touchStart.current = event.touches.length === 1 ? {x: touch.clientX, y: touch.clientY} : null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            const touch = event.changedTouches[0];
            touchStart.current = null;
            if (!start || !touch) return;
            const x = touch.clientX - start.x;
            const y = touch.clientY - start.y;
            if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) navigate(x < 0 ? 1 : -1);
          }}
        >
          {failedSrc === photo.src ? <p role="status">This portrait could not be loaded.</p> : (
            <m.div
              className="lightboxImage"
              key={photo.src}
              initial={reduced ? false : {opacity: 0.45, x: direction.current * 18}}
              animate={{opacity: 1, x: 0}}
              transition={{duration: 0.32, ease}}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="eager"
                draggable={false}
                onContextMenu={(event) => event.preventDefault()}
                onError={() => setFailedSrc(photo.src)}
              />
            </m.div>
          )}
        </div>
        <footer className="lightboxCaption">
          <button type="button" className="viewerButton" onClick={() => navigate(-1)} aria-label="Previous portrait">
            <ArrowIcon direction="left" />
          </button>
          <div aria-live="polite" aria-atomic="true">
            <h2 id={titleId}>{photo.title}</h2>
            <span>{photo.tag}</span>
          </div>
          <button type="button" className="viewerButton" onClick={() => navigate(1)} aria-label="Next portrait">
            <ArrowIcon />
          </button>
        </footer>
      </m.div>
    </dialog>
  );
}

function SpeakerIcon() {
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 8h3l4-3.5v11L7 12H4zM14 7.5a3.5 3.5 0 0 1 0 5M16.2 5.3a6.5 6.5 0 0 1 0 9.4" />
    </svg>
  );
}

export function Storybook() {
  const [name, setName] = useState('Hansvi');
  const [from, setFrom] = useState('Mumma & Papa');
  const [storyId, setStoryId] = useState('star');
  const [lang, setLang] = useState('hinglish');
  const [page, setPage] = useState(0);
  const [photo, setPhoto] = useState('/images/model/hansvi-baby-model-02.jpg');
  const [isObjectUrl, setIsObjectUrl] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [canSpeak, setCanSpeak] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [copiedStory, setCopiedStory] = useState(false);
  const fileRef = useRef(null);
  const touchStart = useRef(null);
  const direction = useRef(0);
  const reduced = useReducedMotion();

  const stories = getStories(name, from);
  const currentStory = stories.find((item) => item.id === storyId) || stories[0];
  const safeName = name.trim() || 'Baby';

  const pages = [
    {
      type: 'cover',
      badge: currentStory.badge,
      heading: currentStory.coverTitle[lang],
      text: currentStory.dedication[lang],
      scene: `${currentStory.theme}-cover`,
    },
    ...currentStory.pages[lang].map((item) => ({type: 'story', ...item})),
    {
      type: 'end',
      badge: lang === 'hinglish' ? 'The end' : 'The End',
      heading: currentStory.ending[lang],
      text: currentStory.dedication[lang],
      scene: `${currentStory.theme}-end`,
    },
  ];

  useEffect(() => {
    setCanSpeak(typeof window !== 'undefined' && 'speechSynthesis' in window);
  }, []);

  useEffect(() => () => {
    if (isObjectUrl && photo) URL.revokeObjectURL(photo);
  }, [isObjectUrl, photo]);

  useEffect(() => () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  function stopSpeaking() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function selectStory(nextId) {
    stopSpeaking();
    direction.current = 0;
    setStoryId(nextId);
    setPage(0);
    setCopiedStory(false);
  }

  function toggleLang(nextLang) {
    stopSpeaking();
    setLang(nextLang);
    setCopiedStory(false);
  }

  function choosePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    if (isObjectUrl && photo) URL.revokeObjectURL(photo);
    setPhoto(URL.createObjectURL(file));
    setIsObjectUrl(true);
    direction.current = 0;
    setPage(0);
  }

  function useHansviPhoto() {
    setPhotoError('');
    if (isObjectUrl && photo) URL.revokeObjectURL(photo);
    setPhoto('/images/model/hansvi-baby-model-02.jpg');
    setIsObjectUrl(false);
    if (fileRef.current) fileRef.current.value = '';
    direction.current = 0;
    setPage(0);
  }

  function clearPhoto() {
    if (isObjectUrl && photo) URL.revokeObjectURL(photo);
    setPhoto('');
    setIsObjectUrl(false);
    if (fileRef.current) fileRef.current.value = '';
  }

  function turnPage(step) {
    stopSpeaking();
    direction.current = step;
    setPage((current) => Math.max(0, Math.min(current + step, pages.length - 1)));
  }

  function jumpToPage(target) {
    stopSpeaking();
    direction.current = target > page ? 1 : -1;
    setPage(target);
  }

  function readAloud() {
    if (!canSpeak) return;
    if (speaking) {
      stopSpeaking();
      return;
    }
    const active = pages[page];
    const utterance = new SpeechSynthesisUtterance(`${active.heading}. ${active.text}`);
    utterance.lang = lang === 'hinglish' ? 'en-IN' : 'en-US';
    utterance.rate = 0.88;
    utterance.pitch = 1.05;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  async function copyFullStory() {
    const lines = [
      `${currentStory.emoji} ${currentStory.coverTitle[lang]}`,
      '',
      ...currentStory.pages[lang].map((p, i) => `${i + 1}. ${p.heading}\n${p.text}`),
      '',
      currentStory.ending[lang],
      currentStory.dedication[lang],
    ];
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedStory(true);
    window.setTimeout(() => setCopiedStory(false), 3000);
  }

  const activePage = pages[page];

  return (
    <div className="storyBox">
      <div className="storyPicker" role="group" aria-label="Choose a storybook theme">
        {stories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`storyChoice theme-${item.theme}${item.id === storyId ? ' isActive' : ''}`}
            aria-pressed={item.id === storyId}
            onClick={() => selectStory(item.id)}
          >
            <span className="storyChoiceTop">
              <span className="storyChoiceEmoji" aria-hidden="true">{item.emoji}</span>
              <span className="storyChoiceBadge">{item.badge}</span>
            </span>
            <strong>{item.title[lang]}</strong>
            <small>{item.subtitle[lang]}</small>
          </button>
        ))}
      </div>

      <div className="storyControlsCard">
        <div className="controls">
          <label>
            <span>Baby&apos;s name</span>
            <input value={name} maxLength={24} placeholder="Hansvi" onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            <span>With love from</span>
            <input value={from} maxLength={32} placeholder="Mumma & Papa" onChange={(event) => setFrom(event.target.value)} />
          </label>
          <label>
            <span>Cover photo <small>stays on device</small></span>
            <input ref={fileRef} type="file" accept="image/*" onChange={choosePhoto} />
          </label>
        </div>

        <div className="storySubControls">
          <div className="langToggle" role="group" aria-label="Story language">
            <button type="button" className={lang === 'hinglish' ? 'isActive' : ''} aria-pressed={lang === 'hinglish'} onClick={() => toggleLang('hinglish')}>
              Hinglish
            </button>
            <button type="button" className={lang === 'english' ? 'isActive' : ''} aria-pressed={lang === 'english'} onClick={() => toggleLang('english')}>
              English
            </button>
          </div>
          <div className="photoQuickActions">
            {photo !== '/images/model/hansvi-baby-model-02.jpg' && (
              <button type="button" className="textLink" onClick={useHansviPhoto}>Use Hansvi&apos;s photo</button>
            )}
            {photo && (
              <button type="button" className="textLink" onClick={clearPhoto}>Remove photo</button>
            )}
          </div>
        </div>
        {photoError && <p className="note" role="status">{photoError}</p>}
      </div>

      <div
        className={`bookStage theme-${currentStory.theme}`}
        tabIndex={0}
        aria-label="Interactive storybook preview. Use left and right arrow keys to turn pages."
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' && page < pages.length - 1) turnPage(1);
          if (event.key === 'ArrowLeft' && page > 0) turnPage(-1);
        }}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1 ? {x: touch.clientX, y: touch.clientY} : null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const touch = event.changedTouches[0];
          touchStart.current = null;
          if (!start || !touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0 && page < pages.length - 1) turnPage(1);
            if (dx > 0 && page > 0) turnPage(-1);
          }
        }}
      >
        <div className="bookStack" aria-hidden="true" />
        <article className="bookPage bookPreview">
          <div className="srOnly" role="status">
            Page {page + 1} of {pages.length}. {activePage.heading}. {activePage.text}
          </div>
          <AnimatePresence key={`${storyId}-${lang}`} initial={false} mode="wait" custom={reduced ? 0 : direction.current}>
            <m.div
              className={`bookPageInner is-${activePage.type}`}
              key={page}
              custom={reduced ? 0 : direction.current}
              variants={pageTurn}
              initial="enter"
              animate="open"
              exit="exit"
            >
              <div className="bookPageTop">
                <span className="bookChapter">
                  {activePage.type === 'cover' ? `${currentStory.emoji} ${activePage.badge}` : activePage.type === 'end' ? activePage.badge : `${currentStory.title[lang]}`}
                </span>
                <span className="pageNumber">{page + 1} / {pages.length}</span>
              </div>

              {activePage.type === 'cover' ? (
                photo ? (
                  <div className="bookCoverPhotoWrap">
                    <img
                      src={photo}
                      alt={`${safeName}'s storybook cover`}
                      onError={() => {
                        clearPhoto();
                        setPhotoError('This photo could not be opened. Choose another image.');
                      }}
                    />
                  </div>
                ) : (
                  <StoryArt scene={activePage.scene} theme={currentStory.theme} />
                )
              ) : (
                <StoryArt scene={activePage.scene} theme={currentStory.theme} />
              )}

              <div className="bookCopy">
                <h3>{activePage.heading}</h3>
                <p>{activePage.text}</p>
              </div>

              <div className="bookPageDots" aria-hidden="true">
                {pages.map((_, idx) => (
                  <span key={idx} className={idx === page ? 'isActive' : ''} />
                ))}
              </div>
            </m.div>
          </AnimatePresence>
        </article>
      </div>

      <div className="pageDotsNav" role="tablist" aria-label="Jump to storybook page">
        {pages.map((p, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === page}
            aria-label={`Go to page ${idx + 1}: ${p.heading}`}
            className={`pageDotBtn${idx === page ? ' isActive' : ''}`}
            onClick={() => jumpToPage(idx)}
          >
            {idx === 0 ? 'Cover' : idx === pages.length - 1 ? 'End' : idx + 1}
          </button>
        ))}
      </div>

      <div className="storybookActions">
        <button type="button" className="btn secondary" disabled={page === 0} onClick={() => turnPage(-1)}>
          <ArrowIcon direction="left" /> Previous
        </button>
        <button type="button" className="btn" disabled={page === pages.length - 1} onClick={() => turnPage(1)}>
          {page === 0 ? 'Start reading' : 'Next page'} <ArrowIcon />
        </button>
        {canSpeak && (
          <button type="button" className={`btn secondary${speaking ? ' isSpeaking' : ''}`} onClick={readAloud}>
            <SpeakerIcon /> {speaking ? 'Stop reading' : 'Read aloud'}
          </button>
        )}
        <button type="button" className="btn secondary" onClick={copyFullStory}>
          {copiedStory ? <CheckIcon /> : <CopyIcon />} {copiedStory ? 'Story copied!' : 'Copy story'}
        </button>
        <button type="button" className="btn secondary printButton" onClick={() => window.print()}>
          <PrintIcon /> Save PDF book
        </button>
      </div>
      <p className="note">Personalize, read aloud at bedtime, copy to WhatsApp, or print a 6-page keepsake PDF. Uploaded photos stay strictly on your device.</p>

      <div className="printBook">
        {pages.map((p, i) => (
          <article className={`bookPage theme-${currentStory.theme}`} key={i}>
            <div className={`bookPageInner is-${p.type}`}>
              <div className="bookPageTop">
                <span className="bookChapter">{p.type === 'cover' ? currentStory.badge : p.type === 'end' ? p.badge : currentStory.title[lang]}</span>
                <span className="pageNumber">Page {i + 1} of {pages.length}</span>
              </div>
              {p.type === 'cover' && photo ? (
                <div className="bookCoverPhotoWrap">
                  <img src={photo} alt={`${safeName}'s storybook cover`} />
                </div>
              ) : (
                <StoryArt scene={p.scene} theme={currentStory.theme} />
              )}
              <div className="bookCopy">
                <h3>{p.heading}</h3>
                <p>{p.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Reveal({children, className = ''}) {
  const entrance = useEntrance();
  return <m.div className={className} {...entrance}>{children}</m.div>;
}
