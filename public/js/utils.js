export function nonEmpty(v) {
  if (v === null || v === undefined) return false;
  if (typeof v === "string" && v.trim() === "") return false;
  return true;
}

//create 1 single row for details page
export function labeledRow(label, value) {
  if (!nonEmpty(value)) return "";
  return `<p><strong>${label}:</strong> ${value}</p>`;
}

// A guaranteed-to-render placeholder (inline SVG, no network request, can't 404).
// This is the last stop in the fallback chain - if we ever reach it, we stop trying
// anything else, which is what prevents the flicker/glitch of repeated failed loads.
export const NO_PHOTO_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E" +
  "%3Crect width='100%25' height='100%25' fill='%23e0e0e0'/%3E" +
  "%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' " +
  "font-family='Arial' font-size='20' fill='%23888888'%3ENo Photo%3C/text%3E%3C/svg%3E";

// Attaches a self-limiting fallback chain to an <img>:
//   1st failure -> try the species default (e.g. /animals/Cat.png)
//   2nd failure -> stop retrying, show the inline placeholder for good
// This is what stops the "glitching"/flicker you'd get from an image that
// keeps failing and re-triggering onerror against the same broken path.
export function attachImageFallback(imgEl, speciesDefaultSrc) {
  let attempts = 0;
  imgEl.onerror = () => {
    attempts++;
    if (attempts === 1 && speciesDefaultSrc) {
      imgEl.src = speciesDefaultSrc;
    } else {
      imgEl.onerror = null;
      imgEl.src = NO_PHOTO_PLACEHOLDER;
    }
  };
}

//determines best animal image source
export function getImageSrc(animal) {
  if (nonEmpty(animal.image_url)) return "/animals/" + animal.image_url;
  if (nonEmpty(animal.animal)) return "/animals/" + animal.animal + ".png";
  return NO_PHOTO_PLACEHOLDER;
};