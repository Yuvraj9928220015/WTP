// Vite = SPA, isliye title/meta tags browser me JS se set karte hain.

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content || "");
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

// Cleanup function return karta hai (page chhodne par purana title wapas)
export function applySeo({ title, description, canonical, image }) {
  const prevTitle = document.title;

  if (title) document.title = title;
  upsertMeta("name", "description", description);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  if (canonical) {
    upsertCanonical(canonical);
    upsertMeta("property", "og:url", canonical);
  }
  if (image) upsertMeta("property", "og:image", image);

  return () => {
    document.title = prevTitle;
  };
}