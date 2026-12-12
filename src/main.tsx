import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  window.addEventListener(
    'error',
    (e) => {
      if (
        typeof e.message === 'string' &&
        e.message.includes('ResizeObserver loop')
      ) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    },
    true
  );

  const NativeResizeObserver = window.ResizeObserver;
  if (NativeResizeObserver) {
    window.ResizeObserver = class extends NativeResizeObserver {
      constructor(callback: ResizeObserverCallback) {
        let rafId = 0;
        super((entries, observer) => {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            callback(entries, observer);
          });
        });
      }
    };
  }
}

const rootEl = document.getElementById('root')!;
if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}


// Speed (12 Dec 2026): CSS animations inside a homepage section that is far off-screen are
// paused, and carry on from the same spot when the section comes back. Nothing looks different
// on screen; the phone just stops animating things nobody can see.
if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
  try {
    const st = document.createElement('style');
    st.textContent =
      '.rw-off *,.rw-off *::before,.rw-off *::after{animation-play-state:paused!important}';
    document.head.appendChild(st);
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) en.target.classList.toggle('rw-off', !en.isIntersecting);
      },
      { rootMargin: '300px 0px' }
    );
    const scan = () => {
      document
        .querySelectorAll('#root main > div[id], #root main > div > div[id], #footer')
        .forEach((el) => {
          if (el.id === 'hero' || seen.has(el)) return;
          seen.add(el);
          io.observe(el);
        });
    };
    const start = () => {
      scan();
      window.setInterval(scan, 2000);
    };
    if (document.readyState === 'complete') window.setTimeout(start, 500);
    else window.addEventListener('load', () => window.setTimeout(start, 500), { once: true });
  } catch {}
}
