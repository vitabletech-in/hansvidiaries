'use client';

import Image from 'next/image';
import {AnimatePresence, LazyMotion, m, useInView, useReducedMotion} from 'framer-motion';
import {useEffect, useId, useRef, useState, useSyncExternalStore} from 'react';
import {photos} from '../data/photos';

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
  {id: 'storybook', label: 'Storybook', href: '/#storybook', icon: 'M10 5.5C8 4 5 4 3 4.5v11c2-.5 5-.5 7 1 2-1.5 5-1.5 7-1v-11c-2-.5-5-.5-7 1Zm0 0v11'},
  {id: 'bingo', label: 'BINGO', href: '/#bingo', icon: 'M8 14V5l8-2v9M8 14c0 1-1.2 2-2.5 2S3 15.5 3 14.5s1.2-2 2.5-2S8 13 8 14Zm8-2c0 1-1.2 2-2.5 2S11 13.5 11 12.5s1.2-2 2.5-2 2.5.5 2.5 1.5Z'},
  {id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/hansvidiaries/', icon: 'M6 3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm7 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm1-4h.01'},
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
  if (pathname === '/model/' || pathname === '/model') return 'portfolio';
  if (pathname !== '/') return null;
  if (hash === '#storybook' || hash === '#bingo') return hash.slice(1);
  return 'home';
}

function MobileTabBar() {
  const active = useSyncExternalStore(subscribeToLocation, getMobileDestination, () => null);
  return (
    <nav className="mobileTabBar" aria-label="Mobile navigation">
      {mobileDestinations.map(({id, label, href, icon}) => (
        <a
          key={id}
          href={href}
          aria-label={id === 'instagram' ? 'Instagram DM' : undefined}
          aria-current={active === id ? (id === 'bingo' || id === 'storybook' ? 'location' : 'page') : undefined}
        >
          <span className="mobileTabIcon">
            <svg className="icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d={icon} />
            </svg>
          </span>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

export function Nav() {
  return (
    <>
      <header className="nav" id="site-top">
        <div className="navInner">
          <a className="logo" href="/" aria-label="Hansvi Diaries home">
            Hansvi <span>Diaries</span>
          </a>
          <nav className="desktopNav" aria-label="Primary navigation">
            <a href="/model/">Model portfolio</a>
            <a href="/#storybook">Storybook</a>
            <a href="/#bingo">BINGO</a>
            <a className="navAction" href="https://www.instagram.com/hansvidiaries/">
              Instagram DM <ExternalIcon />
            </a>
          </nav>
        </div>
      </header>
      <MobileTabBar />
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
          Hansvi ke everyday expressions, playful moments aur brand-ready baby model portfolio—sab ek warm little corner mein.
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

export function Storybook() {
  const [name, setName] = useState('Hansvi');
  const [story, setStory] = useState('star');
  const [page, setPage] = useState(0);
  const [photo, setPhoto] = useState('');
  const [photoError, setPhotoError] = useState('');
  const fileRef = useRef(null);
  const direction = useRef(0);
  const reduced = useReducedMotion();
  const safeName = name.trim() || 'Baby';

  const stories = {
    star: ['Ek chhoti si star thi', 'Usne sabko smile karna sikhaya', 'Phir woh sapno mein chamakti hui so gayi'],
    garden: ['Bagh mein rang-birange phool the', 'Ek titli uski dost ban gayi', 'Ghar aakar Mumma ko sab bataya'],
    moon: ['Chand mama ne bulaya', 'Badal ki gaadi mein sair hui', 'Subah suraj ne good morning bola'],
    bingo: ['BINGO gaana baja', 'Sab taaliyan bajane lage', `${safeName} muskura uthe aur rona band ho gaya`],
  };
  const pages = [`${safeName} ki kahani`, ...stories[story], 'The end—pyaar ke saath'];

  useEffect(() => () => {
    if (photo) URL.revokeObjectURL(photo);
  }, [photo]);

  function choosePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    setPhoto(URL.createObjectURL(file));
    direction.current = 0;
    setPage(0);
  }

  function clearPhoto() {
    setPhoto('');
    fileRef.current.value = '';
  }

  function turnPage(step) {
    direction.current = step;
    setPage((current) => Math.max(0, Math.min(current + step, pages.length - 1)));
  }

  return (
    <div className="storyBox">
      <div className="controls">
        <label>
          <span>Baby&apos;s name</span>
          <input value={name} maxLength={24} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          <span>Choose a story</span>
          <select value={story} onChange={(event) => {
            direction.current = 0;
            setStory(event.target.value);
            setPage(0);
          }}>
            <option value="star">Chhoti Star</option>
            <option value="garden">Bagh ki Sair</option>
            <option value="moon">Chand Mama</option>
            <option value="bingo">BINGO Dost</option>
          </select>
        </label>
        <label>
          <span>Cover photo <small>optional</small></span>
          <input ref={fileRef} type="file" accept="image/*" onChange={choosePhoto} />
        </label>
      </div>

      {photo && <button type="button" className="textLink removePhoto" onClick={clearPhoto}>Remove cover photo</button>}
      {photoError && <p className="note" role="status">{photoError}</p>}

      <article className="bookPage bookPreview">
        <div className="srOnly" role="status">Page {page + 1} of {pages.length}. {pages[page]}</div>
        <AnimatePresence key={story} initial={false} mode="wait" custom={reduced ? 0 : direction.current}>
          <m.div
            className="bookPageInner"
            key={page}
            custom={reduced ? 0 : direction.current}
            variants={pageTurn}
            initial="enter"
            animate="open"
            exit="exit"
          >
            <span className="pageNumber">Page {page + 1} of {pages.length}</span>
            {photo && page === 0 && (
              <img src={photo} alt={`${safeName}'s storybook cover`} onError={() => {
                clearPhoto();
                setPhotoError('This photo could not be opened. Choose another image.');
              }} />
            )}
            <h3>{pages[page]}</h3>
          </m.div>
        </AnimatePresence>
      </article>

      <div className="storybookActions">
        <button type="button" className="btn secondary" disabled={page === 0} onClick={() => turnPage(-1)}>
          <ArrowIcon direction="left" /> Previous
        </button>
        <button type="button" className="btn" disabled={page === pages.length - 1} onClick={() => turnPage(1)}>
          Next <ArrowIcon />
        </button>
        <button type="button" className="btn secondary printButton" onClick={() => window.print()}>Print or save as PDF</button>
      </div>
      <p className="note">Your photo stays on this device and is never uploaded.</p>

      <div className="printBook">
        {pages.map((text, i) => (
          <article className="bookPage" key={i}>
            <div className="bookPageInner">
              <span className="pageNumber">Page {i + 1} of {pages.length}</span>
              {photo && i === 0 && <img src={photo} alt={`${safeName}'s storybook cover`} />}
              <h3>{text}</h3>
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
