// Screenshots are stored as large PNGs (2880px wide). Pages show a WebP copy at
// 1440px, about a tenth of the weight, and keep the PNG for the full-size view.

/** The lighter WebP that sits next to a PNG screenshot. Other formats are returned as they are. */
export const lightSrc = (src) => (/\.png$/i.test(src || '') ? src.replace(/\.png$/i, '.webp') : src);

/** onError handler: fall back to the original file, then to the placeholder. */
export const fallbackTo = (original) => (e) => {
  const img = e.currentTarget;
  const tried = img.dataset.fallback || '';
  if (!tried && original && !img.src.endsWith(original)) {
    img.dataset.fallback = 'original';
    img.src = original;
  } else if (tried !== 'placeholder') {
    img.dataset.fallback = 'placeholder';
    img.src = '/images/projects/default.svg';
  }
};
