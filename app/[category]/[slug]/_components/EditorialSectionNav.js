'use client';

import { useEffect, useState } from 'react';

/**
 * "In this piece" navigation for the editorial article layout.
 *  - Desktop (lg+): a sticky rail with numbered sections; the section being
 *    read is highlighted as the reader scrolls.
 *  - Phones / tablets: a compact collapsible card above the article, so the
 *    outline never costs a screen of space.
 * Section headings are in the server-rendered body; this component only
 * watches them by id, so the article text itself stays plain HTML.
 */
export default function EditorialSectionNav({ sections = [], hasSources = true }) {
  const [active, setActive] = useState(sections[0]?.id || null);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return undefined;

    const onScroll = () => {
      // The active section is the last heading that has passed the top 30%
      // of the viewport.
      const line = window.innerHeight * 0.3;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections]);

  if (!sections.length) return null;

  return (
    <nav aria-label="In this piece" className="lg:sticky lg:top-8">
      {/* Phones and tablets: collapsible */}
      <details className="group rounded-xl border border-slate-200 bg-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 font-sans text-sm font-extrabold uppercase tracking-[0.14em] text-ink [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-4 w-1 rounded-sm bg-brand" />
            In this piece
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-180"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </summary>
        <ol className="border-t border-slate-200 px-4 py-2">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="flex items-baseline gap-3 py-2.5 font-serif text-[1.02rem] font-bold leading-snug text-ink hover:text-brand"
              >
                <span className="w-6 shrink-0 font-sans text-xs font-extrabold tracking-[0.14em] text-brand">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {s.text}
              </a>
            </li>
          ))}
          {hasSources && (
            <li className="border-t border-slate-100">
              <a
                href="#sources"
                className="flex items-baseline gap-3 py-2.5 font-sans text-sm font-bold text-slate-600 hover:text-brand"
              >
                <span aria-hidden="true" className="w-6 shrink-0 text-center text-brand">
                  ↳
                </span>
                Sources &amp; reading notes
              </a>
            </li>
          )}
        </ol>
      </details>

      {/* Desktop: sticky rail */}
      <div className="hidden lg:block">
        <p className="font-sans text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">
          In this piece
        </p>
        <ol className="mt-4 space-y-1 border-l border-slate-200">
          {sections.map((s, i) => {
            const isActive = s.id === active;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`-ml-px flex gap-3 border-l-2 py-2 pl-4 pr-2 font-serif text-[0.95rem] leading-snug transition-colors ${
                    isActive
                      ? 'border-brand font-bold text-ink'
                      : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-ink'
                  }`}
                >
                  <span
                    className={`pt-0.5 font-sans text-[0.68rem] font-extrabold tracking-[0.14em] ${
                      isActive ? 'text-brand' : 'text-slate-400'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{s.text}</span>
                </a>
              </li>
            );
          })}
        </ol>
        {hasSources && (
          <a
            href="#sources"
            className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-bold text-slate-600 hover:text-brand"
          >
            <span aria-hidden="true" className="text-brand">
              ↳
            </span>
            Sources &amp; reading notes
          </a>
        )}
      </div>
    </nav>
  );
}
