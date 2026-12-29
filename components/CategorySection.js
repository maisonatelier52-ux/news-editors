import Link from 'next/link';
import Icon from '@/components/Icon';
import PostCard from '@/components/PostCard';
import { getPostsByCategory, getCategoryBySlug } from '@/lib/data';

export default function CategorySection({ categorySlug, limit = 4, excludeSlugs = [], pins = [] }) {
  const category = getCategoryBySlug(categorySlug);

  // Strictly respect excludeSlugs so the homepage never repeats a story.
  // (Previously this topped up from the full category, which re-introduced duplicates.)
  const all = getPostsByCategory(categorySlug, excludeSlugs);

  // Pinned stories keep a fixed position; the rest stay sorted by date.
  const pinned = pins.map((p) => p.slug);
  const posts = all.filter((p) => !pinned.includes(p.slug)).slice(0, limit - pins.length);
  for (const { slug, index } of pins) {
    const post = all.find((p) => p.slug === slug);
    if (post) posts.splice(index, 0, post);
  }

  if (!category || posts.length === 0) return null;

  const [featured, ...others] = posts;

  return (
    <section>
      <div className="flex items-center justify-between mb-5 pb-2 border-b border-[#808080]/40">
        <h2 className="font-serif font-bold text-sm uppercase tracking-wide text-[#2c6ca3]">
          {category.name}
        </h2>
        <Link
          href={`/${category.slug}`}
          className="flex items-center gap-1 text-xs font-serif uppercase tracking-wide text-[#595959] hover:text-[#2c6ca3] transition-colors"
        >
          View all
          <Icon name="chevronRight" className="w-3.5 h-3.5" filled={false} />
        </Link>
      </div>
      <div className={others.length > 0 ? 'grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch' : 'grid grid-cols-1'}>
        <PostCard post={featured} variant="hero" showReadMore />
        {others.length > 0 && (
          <div className="flex flex-col gap-4 h-full">
            {others.map((post) => (
              <div key={post.slug} className="flex-1 min-h-0">
                <PostCard post={post} variant="horizontal" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
