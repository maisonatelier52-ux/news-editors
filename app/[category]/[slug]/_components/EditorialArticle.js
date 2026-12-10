import Link from 'next/link';
import ContentImage from '@/components/ContentImage';
import Breadcrumb from '@/components/Breadcrumb';
import RelatedPosts from '@/components/RelatedPosts';
import ArticleTrustFooter from '@/components/ArticleTrustFooter';
import Newsletter from '@/components/Newsletter';
import { formatDate, getAuthorBySlug } from '@/lib/data';
import ShareButton from './ShareButton';
import EditorialBlocks from './EditorialBlocks';
import EditorialSectionNav from './EditorialSectionNav';
import EditorialReadingProgress from './EditorialReadingProgress';
import { SourceLedger } from './ArticleContext';

/**
 * Editorial article layout — a long-read treatment used when a post sets
 * `"layout": "editorial"` in its category JSON (see page.js).
 *
 * Built from small parts so each can be reused or restyled on its own:
 *   EditorialHeader   kicker, split headline, deck, byline + share
 *   EditorialHero     edge-to-edge image on phones, rounded card on desktop
 *   EditorialBrief    "In brief" key points + why it matters
 *   EditorialSectionNav  sticky outline (desktop) / collapsible (phones)
 *   EditorialBlocks   numbered sections, lede, timeline, closing statement
 * No post-type label is shown: the header carries only the section name.
 */

const BODY_ID = 'editorial-body';

function readingMinutes(post) {
  const words = (post.content || [])
    .flatMap((b) => [
      b.text || '',
      ...(b.items || []).map((it) => (typeof it === 'string' ? it : [it.label, it.title, it.note].join(' '))),
    ])
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

// "Main idea: the longer qualifier" reads better as two lines. The h1 text is
// unchanged (the colon stays), only the styling differs.
function SplitTitle({ title }) {
  const at = title.indexOf(': ');
  if (at < 12 || at > title.length - 12) return title;
  return (
    <>
      <span className="block">{title.slice(0, at + 1)}</span>
      <span className="mt-2 block text-[0.78em] font-bold leading-[1.15] tracking-[-0.015em] text-ink-light">
        {title.slice(at + 2)}
      </span>
    </>
  );
}

function EditorialHeader({ post, category, author, shareUrl, minutes }) {
  const shareText = post.subtitle || post.excerpt || post.title;

  return (
    <header className="mx-auto max-w-[1000px] px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs font-extrabold uppercase tracking-[0.16em]">
        {category && (
          <Link href={`/${category.slug}`} className="inline-flex items-center gap-2 text-brand hover:underline">
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-brand" />
            {category.name}
          </Link>
        )}
        <span aria-hidden="true" className="h-3 w-px bg-slate-300" />
        <time dateTime={post.date} className="text-slate-500">
          {formatDate(post.date)}
        </time>
      </div>

      <h1 className="mt-5 max-w-[920px] font-serif text-[2rem] font-black leading-[1.08] tracking-[-0.025em] text-ink [text-wrap:balance] sm:text-5xl sm:leading-[1.05] lg:text-[3.35rem]">
        <SplitTitle title={post.title} />
      </h1>

      {post.subtitle && (
        <p className="mt-6 max-w-[800px] border-l-4 border-brand pl-4 font-serif text-[1.2rem] italic leading-[1.55] text-ink-light sm:pl-5 sm:text-[1.5rem] sm:leading-[1.5]">
          {post.subtitle}
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-slate-200 pt-5">
        <div className="flex items-center gap-3">
          {author?.avatar && (
            <Link href={`/author/${author.slug}`} className="shrink-0" tabIndex={-1} aria-hidden="true">
              <ContentImage
                src={author.avatar}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border border-slate-200 bg-white object-cover"
              />
            </Link>
          )}
          <div className="min-w-0 leading-tight">
            <p className="font-sans text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-slate-500">By</p>
            {author ? (
              <Link href={`/author/${author.slug}`} className="font-serif text-[1.05rem] font-bold text-ink hover:text-brand">
                {author.name}
              </Link>
            ) : (
              <span className="font-serif text-[1.05rem] font-bold text-ink">Staff writer</span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ShareButton title={post.title} url={shareUrl} text={shareText} />
          <a
            href="#sources"
            className="hidden items-center rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand sm:inline-flex"
          >
            Sources &amp; notes
          </a>
        </div>
      </div>
    </header>
  );
}

function EditorialHero({ post }) {
  if (!post.image) return null;

  return (
    <figure className="mx-auto max-w-[1000px] sm:px-6">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100 sm:rounded-2xl sm:shadow-[0_18px_40px_-22px_rgba(15,23,42,0.55)]">
        <ContentImage
          src={post.image}
          alt={post.imageCaption || post.title}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 1000px"
        />
      </div>
      {(post.imageCaption || post.imageCredit) && (
        <figcaption className="mt-3 flex flex-col gap-1 px-4 font-sans text-[13px] leading-5 text-ink-muted sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 sm:px-0 sm:text-sm">
          {post.imageCaption && <span>{post.imageCaption}</span>}
          {post.imageCredit && (
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              {post.imageCredit}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function EditorialBrief({ post }) {
  const points = post.keyTakeaways || [];
  if (!points.length && !post.whyItMatters) return null;

  return (
    <section
      aria-labelledby="editorial-brief-heading"
      className="mb-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
    >
      <div className="p-4 sm:p-7">
        <p className="font-sans text-xs font-extrabold uppercase tracking-[0.2em] text-brand">In brief</p>
        <h2 id="editorial-brief-heading" className="sr-only">
          Key points
        </h2>
        <ol className="mt-3 space-y-4 sm:mt-4 sm:space-y-5">
          {points.map((point, i) => (
            <li key={i} className="flex gap-3 sm:gap-4">
              <span
                aria-hidden="true"
                className="w-5 shrink-0 font-serif text-2xl font-black leading-[1.1] text-brand/40 sm:w-8 sm:text-3xl sm:leading-[1.05]"
              >
                {i + 1}
              </span>
              <p className="font-sans text-[0.92rem] leading-[1.65] text-slate-700 sm:text-base sm:leading-[1.7]">{point}</p>
            </li>
          ))}
        </ol>
      </div>

      {post.whyItMatters && (
        <div className="border-t border-slate-200 bg-white p-4 sm:p-7">
          <p className="font-sans text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">Why it matters</p>
          <p className="mt-2 font-serif text-[1rem] leading-[1.65] text-ink sm:mt-2.5 sm:text-lg sm:leading-[1.7]">{post.whyItMatters}</p>
        </div>
      )}
    </section>
  );
}

export default function EditorialArticle({ post, category, related, shareUrl, breadcrumbItems }) {
  const author = getAuthorBySlug(post.author);
  const minutes = readingMinutes(post);
  const sections = (post.content || [])
    .filter((b) => b.type === 'heading' && b.id)
    .map((b) => ({ id: b.id, text: b.text }));
  const hasSources = (post.sources || []).length > 0 || Boolean(post.reportingNote);

  return (
    <article>
      <EditorialReadingProgress targetId={BODY_ID} />

      {/* Header band */}
      <div className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-[1000px] px-4 pt-5 sm:px-6 sm:pt-6">
          <Breadcrumb items={breadcrumbItems} />
        </div>
        <EditorialHeader post={post} category={category} author={author} shareUrl={shareUrl} minutes={minutes} />
      </div>

      <div className="-mt-px pt-6 sm:pt-8">
        <EditorialHero post={post} />
      </div>

      {/* Body: outline rail + reading column */}
      <div className="mx-auto max-w-[1000px] px-4 pb-4 pt-8 sm:px-6 sm:pt-10">
        <div className="grid gap-7 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
          <aside className="min-w-0 lg:pt-2">
            <EditorialSectionNav sections={sections} hasSources={hasSources} />
          </aside>

          <div className="min-w-0 max-w-[704px]">
            <EditorialBrief post={post} />

            <div id={BODY_ID}>
              <EditorialBlocks blocks={post.content} />
            </div>

            <SourceLedger post={post} />
            <ArticleTrustFooter />
            <Newsletter variant="article" />
          </div>
        </div>

        <RelatedPosts posts={related} categoryName={category?.name} />
      </div>
    </article>
  );
}
