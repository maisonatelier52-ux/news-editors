import ContentImage from '@/components/ContentImage';
import renderInline from './renderInline';

// Block renderers for the editorial article layout (EditorialArticle.js).
// Same content blocks as the standard layout (heading / paragraph / quote /
// list / image) plus two layout-specific ones:
//   { type: 'timeline', title, items: [{ label, title, note }] }
//   { type: 'paragraph', variant: 'closing', ... }   closing statement

const linkSuffix = (
  <>
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ml-0.5 inline-block h-[0.7em] w-[0.7em] -translate-y-[0.12em] align-baseline"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
    <span className="sr-only"> (opens in a new tab)</span>
  </>
);

const inlineOptions = (block) => ({
  bold: block.bold,
  links: block.links,
  renderLinkSuffix: linkSuffix,
});

function SectionHeading({ block, number }) {
  return (
    <div className="mb-5 mt-14 sm:mt-16">
      <p
        aria-hidden="true"
        className="flex items-center gap-3 font-sans text-xs font-extrabold tracking-[0.22em] text-brand"
      >
        {String(number).padStart(2, '0')}
        <span className="h-px flex-1 bg-slate-200" />
      </p>
      <h2
        id={block.id}
        className="mt-3 scroll-mt-24 font-serif text-[1.65rem] font-black leading-[1.15] tracking-[-0.015em] text-ink [text-wrap:balance] sm:text-[2rem]"
      >
        {block.text}
      </h2>
    </div>
  );
}

function Paragraph({ block, lede }) {
  if (block.variant === 'closing') {
    return (
      <p className="mt-12 border-t-2 border-ink pt-6 font-serif text-[1.35rem] font-bold leading-[1.45] text-ink sm:text-[1.6rem] sm:leading-[1.45]">
        {renderInline(block.text, inlineOptions(block))}
        <span aria-hidden="true" className="ml-2 inline-block h-3 w-3 bg-brand align-baseline" />
      </p>
    );
  }

  if (lede) {
    return (
      <p className="mb-6 font-serif text-[1.22rem] leading-[1.7] text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:font-serif first-letter:text-[4.4rem] first-letter:font-black first-letter:leading-[0.78] first-letter:text-brand sm:text-[1.36rem] sm:leading-[1.7]">
        {renderInline(block.text, inlineOptions(block))}
      </p>
    );
  }

  return (
    <p className="mb-6 font-serif text-[1.1rem] leading-[1.82] text-slate-800 sm:text-[1.19rem] sm:leading-[1.88]">
      {renderInline(block.text, inlineOptions(block))}
    </p>
  );
}

// Ordered stages, e.g. the legal record: a vertical rail on phones, three
// connected columns from md up.
function Timeline({ block }) {
  const items = block.items || [];
  if (!items.length) return null;

  return (
    <figure className="my-9 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-6 sm:px-7 sm:py-7">
      {block.title && (
        <figcaption className="flex items-center gap-3 font-sans text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">
          <span aria-hidden="true" className="h-4 w-1 rounded-sm bg-brand" />
          {block.title}
        </figcaption>
      )}

      <ol className="relative mt-6 space-y-7 md:grid md:grid-cols-3 md:gap-6 md:space-y-0">
        {/* connecting line: vertical on phones, horizontal from md up */}
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[0.45rem] top-2 w-px bg-slate-300 md:bottom-auto md:left-2 md:right-2 md:top-[0.45rem] md:h-px md:w-auto"
        />
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="relative pl-8 md:pl-0 md:pt-8">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1 h-[0.95rem] w-[0.95rem] rounded-full border-[3px] border-slate-50 md:top-0 ${
                i === items.length - 1 ? 'bg-brand ring-2 ring-brand/30' : 'bg-ink ring-2 ring-slate-300'
              }`}
            />
            <p className="font-sans text-xs font-extrabold uppercase tracking-[0.16em] text-brand">
              {item.label}
            </p>
            <p className="mt-1 font-serif text-lg font-bold leading-snug text-ink">{item.title}</p>
            {item.note && (
              <p className="mt-1.5 font-sans text-sm leading-6 text-slate-600">{item.note}</p>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Block({ block, headingNumber, lede }) {
  switch (block.type) {
    case 'heading':
      return <SectionHeading block={block} number={headingNumber} />;
    case 'paragraph':
      return <Paragraph block={block} lede={lede} />;
    case 'timeline':
      return <Timeline block={block} />;
    case 'quote':
      return (
        <blockquote className="my-9 border-l-4 border-brand pl-5 font-serif text-[1.4rem] font-bold italic leading-snug text-ink sm:pl-7 sm:text-[1.65rem]">
          {block.text}
        </blockquote>
      );
    case 'list':
      return (
        <ul className="mb-7 space-y-3 font-serif text-[1.1rem] leading-8 text-slate-800 marker:text-brand sm:text-[1.19rem]">
          {block.items?.map((item, i) => (
            <li key={i} className="ml-5 list-disc pl-1">
              {item}
            </li>
          ))}
        </ul>
      );
    case 'image':
      return (
        <figure className="my-9">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-gray-100">
            <ContentImage
              src={block.src}
              alt={block.caption || ''}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 700px"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-2 font-sans text-sm text-ink-muted">{block.caption}</figcaption>
          )}
        </figure>
      );
    default:
      return null;
  }
}

export default function EditorialBlocks({ blocks = [] }) {
  let headings = 0;
  let firstParagraphSeen = false;

  return blocks.map((block, i) => {
    if (block.type === 'heading') headings += 1;
    // The opening paragraph (only if it comes before the first heading) is the lede.
    const lede = block.type === 'paragraph' && !firstParagraphSeen && headings === 0 && !block.variant;
    if (block.type === 'paragraph') firstParagraphSeen = true;
    return <Block key={i} block={block} headingNumber={headings} lede={lede} />;
  });
}
