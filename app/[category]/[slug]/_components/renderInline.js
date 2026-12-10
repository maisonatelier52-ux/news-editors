// Inline text renderer shared by the article body layouts.
//
// A paragraph block can carry two optional, authored annotations next to its
// `text` (see data/categories/*.json):
//   bold:  ["exact phrase", ...]            every occurrence is wrapped in <strong>
//   links: [{ text, href }, ...]            the first occurrence of `text` becomes a link
//
// `text` stays plain text, so search, SEO and the content audit keep reading
// the paragraph exactly as written. Links to other sites open in a new tab.

const EXTERNAL = /^https?:\/\//i;

function findMarks(text, bold, links) {
  const marks = [];

  for (const link of links) {
    if (!link?.text || !link?.href) continue;
    const start = text.indexOf(link.text);
    if (start >= 0) marks.push({ start, end: start + link.text.length, link });
  }

  for (const phrase of bold) {
    if (!phrase) continue;
    let from = 0;
    for (;;) {
      const start = text.indexOf(phrase, from);
      if (start < 0) break;
      marks.push({ start, end: start + phrase.length, bold: true });
      from = start + phrase.length;
    }
  }

  // Left to right; on a tie the longer mark wins, then links win over bold.
  marks.sort(
    (a, b) =>
      a.start - b.start ||
      b.end - b.start - (a.end - a.start) ||
      (b.link ? 1 : 0) - (a.link ? 1 : 0)
  );

  // Drop any mark that overlaps one already kept.
  const kept = [];
  let cursor = 0;
  for (const mark of marks) {
    if (mark.start < cursor) continue;
    kept.push(mark);
    cursor = mark.end;
  }
  return kept;
}

export default function renderInline(
  text,
  {
    bold = [],
    links = [],
    boldClassName = 'font-bold text-brand',
    linkClassName = 'font-semibold text-brand underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand',
    renderLinkSuffix = null,
  } = {}
) {
  if (!text) return text;
  const marks = findMarks(text, bold, links);
  if (!marks.length) return text;

  const out = [];
  let cursor = 0;
  marks.forEach((mark, i) => {
    if (mark.start > cursor) out.push(<span key={`t${i}`}>{text.slice(cursor, mark.start)}</span>);
    const label = text.slice(mark.start, mark.end);

    if (mark.link) {
      const external = EXTERNAL.test(mark.link.href);
      out.push(
        <a
          key={`l${i}`}
          href={mark.link.href}
          className={linkClassName}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {label}
          {external && renderLinkSuffix}
        </a>
      );
    } else {
      out.push(
        <strong key={`b${i}`} className={boldClassName}>
          {label}
        </strong>
      );
    }
    cursor = mark.end;
  });
  if (cursor < text.length) out.push(<span key="tail">{text.slice(cursor)}</span>);
  return out;
}
