'use client';

import {useEffect, useState} from 'react';

const INSTALL_DISMISS_KEY = 'hansvi-install-dismissed';

export function PwaManager() {
  const [offline, setOffline] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIosHint, setIsIosHint] = useState(false);

  useEffect(() => {
    setOffline(!navigator.onLine);
    const goOffline = () => setOffline(true);
    const goOnline = () => setOffline(false);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);

    // Register service worker only in production so `npm run dev` never caches stale chunks
    let onVisibility = null;
    let onControllerChange = null;
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      let refreshing = false;

      onControllerChange = () => {
        if (!hadController || refreshing) return;
        refreshing = true;
        window.location.reload();
      };
      navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);

      navigator.serviceWorker
        .register('/sw.js', {scope: '/', updateViaCache: 'none'})
        .then((reg) => {
          reg.update().catch(() => {});
          onVisibility = () => {
            if (document.visibilityState === 'visible') reg.update().catch(() => {});
          };
          document.addEventListener('visibilitychange', onVisibility);
        })
        .catch(() => {});
    }

    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    let dismissed = false;
    try {
      dismissed = window.sessionStorage.getItem(INSTALL_DISMISS_KEY) === '1';
    } catch {
      dismissed = false;
    }

    const onBeforeInstall = (event) => {
      event.preventDefault();
      if (isStandalone || dismissed) return;
      setDeferredPrompt(event);
      setIsIosHint(false);
      setShowBanner(true);
    };

    const onInstalled = () => {
      setShowBanner(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);

    // Subtle iOS Safari install tip (only on mobile Safari when not already installed)
    const ua = navigator.userAgent || '';
    const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    if (isIos && isSafari && !isStandalone && !dismissed) {
      setIsIosHint(true);
      setShowBanner(true);
    }

    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
      if (onVisibility) document.removeEventListener('visibilitychange', onVisibility);
      if (onControllerChange && 'serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
      }
    };
  }, []);

  async function installApp() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try {
      await deferredPrompt.userChoice;
    } catch {
      // ignore
    }
    setDeferredPrompt(null);
    setShowBanner(false);
  }

  function dismissBanner() {
    setShowBanner(false);
    try {
      window.sessionStorage.setItem(INSTALL_DISMISS_KEY, '1');
    } catch {
      // ignore
    }
  }

  return (
    <>
      {offline && (
        <div className="offlinePill" role="status" aria-live="polite">
          Offline mode · Storybook, Milestones &amp; Sleep work
        </div>
      )}

      {showBanner && (
        <aside className="installBar" aria-label="Install Hansvi Diaries app">
          <img src="/icon-192.png" alt="" width={36} height={36} />
          <div className="installCopy">
            <strong>Install Hansvi Diaries</strong>
            <span>
              {isIosHint
                ? 'Tap Share → Add to Home Screen for offline use'
                : 'Use Storybook, Milestones & Sleep offline like an app'}
            </span>
          </div>
          {!isIosHint && (
            <button type="button" className="btn compactBtn" onClick={installApp}>
              Install
            </button>
          )}
          <button type="button" className="installClose" onClick={dismissBanner} aria-label="Dismiss install banner">
            ×
          </button>
        </aside>
      )}
    </>
  );
}
