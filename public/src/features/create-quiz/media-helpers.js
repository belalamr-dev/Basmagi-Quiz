// Pure media helpers used by the quiz editor.

/** Detect media type ("image"|"audio"|"video"|null) from a URL string. */
export function detectMediaTypeFromUrl(url) {
  if (!url) return null;
  const clean = url.split("?")[0].split("#")[0].trim().toLowerCase();
  if (/youtube\.com\/watch\?v=|youtu\.be\//i.test(url)) return "video";
  if (/\.(jpe?g|png|gif|webp|svg)$/.test(clean)) return "image";
  if (/\.(mp3|ogg|wav|webm|aac|m4a)$/.test(clean)) return "audio";
  if (/\.(mp4|ogv|mov)$/.test(clean)) return "video";
  return null;
}

/**
 * Builds the raw HTML media tag markdown.js's renderMarkdown() now renders
 * directly (see the "Step -1: Raw HTML media tags" block in markdown.js's
 * _renderMarkdownCore) — an `<img>` tag for images, `<video>`/`<audio>`
 * for everything else. YouTube links are inserted as an ordinary
 * `<video src="youtube-url">` tag too; markdown.js detects the YouTube URL
 * itself and swaps in an iframe embed at render time, so no special case
 * is needed here.
 * @param {"image"|"audio"|"video"} mediaType
 * @param {string} url
 * @param {{width?: number, height?: number, alt?: string}} [opts]
 */
export function buildMediaHtmlTag(mediaType, url, opts = {}) {
  const esc = (v) => String(v ?? "").replace(/"/g, "&quot;");
  if (mediaType === "image") {
    const dims =
      (opts.width ? ` width="${opts.width}"` : "") +
      (opts.height ? ` height="${opts.height}"` : "");
    // alt text intentionally fixed (not the raw filename), matching the
    // alt text already used by migrated legacy image tags ("صورة توضيحية
    // للسؤال" — "illustrative image for the question") for consistency
    // across old and new content.
    const alt = opts.alt ?? "صورة توضيحية للسؤال";
    return `<img${dims} alt="${esc(alt)}" src="${esc(url)}" />`;
  }
  return `<${mediaType} src="${esc(url)}"></${mediaType}>`;
}
