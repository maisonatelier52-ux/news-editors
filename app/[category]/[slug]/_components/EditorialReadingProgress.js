'use client';

import { useEffect, useRef } from 'react';

/**
 * Thin reading-progress bar pinned to the top of the viewport. It tracks how
 * far the reader has scrolled through the element with the given id (the
 * article body), and writes straight to the DOM so scrolling never re-renders
 * React.
 */
export default function EditorialReadingProgress({ targetId }) {
  const barRef = useRef(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    const bar = barRef.current;
    if (!target || !bar) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
      bar.style.transform = `scaleX(${total > 0 ? done / total : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-brand will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
