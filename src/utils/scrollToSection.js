// Scrolling is left to the browser: no scroll library, no per-frame script.
// Programmatic scrolls (section links, back to top) use native smooth scrolling.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Scroll the page to `top`. Smooth unless asked otherwise or the user prefers reduced motion. */
export function scrollToY(top, { smooth = true } = {}) {
  window.scrollTo({ top, behavior: smooth && !reducedMotion() ? 'smooth' : 'instant' });
}

export function sectionTop(el) {
  const nav = document.querySelector('.site-nav');
  const header = nav ? nav.getBoundingClientRect().bottom : 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.min(max, Math.max(0, el.getBoundingClientRect().top + window.scrollY - header - 16));
}

// Scroll so a section sits just under the fixed header, then re-check when the scroll ends.
// Lazy images can change the page height mid-scroll, which would leave a one-shot
// scroll short of its target: up to 3 corrective hops, no observers.
export function scrollToSection(el, hops = 3) {
  if (!el) return;
  let done = false;
  const verify = () => {
    if (done) return;
    done = true;
    window.removeEventListener('scrollend', verify);
    if (hops > 0 && Math.abs(window.scrollY - sectionTop(el)) > 2) scrollToSection(el, hops - 1);
  };
  scrollToY(sectionTop(el));
  // `scrollend` where the browser has it, a timer everywhere else
  window.addEventListener('scrollend', verify, { once: true });
  setTimeout(verify, 900);
}
