import { useEffect } from 'react';

/**
 * Call this ONCE at the app root (e.g. in App.jsx, right where ThemeProvider
 * wraps everything). It listens for mouse movement across the whole app and,
 * for whichever ".glow-hover" / ".glow-border" element the cursor is
 * currently over, updates that element's --mx / --my CSS variables — which
 * spotlight.css uses to position the radial glow.
 *
 * One listener handles every glow element on every page (dashboard, auth,
 * modals, etc.) — you never need to attach this per-component.
 */
export default function useSpotlight() {
  useEffect(() => {
    const handleMove = (e) => {
      const target = e.target.closest('.glow-hover, .glow-border');
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      target.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    document.addEventListener('mousemove', handleMove, { passive: true });
    return () => document.removeEventListener('mousemove', handleMove);
  }, []);
}