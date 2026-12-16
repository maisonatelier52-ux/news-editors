import PostCard from '@/components/PostCard';
import { getMostViewedPosts, getPostBySlug } from '@/lib/data';

// `leadSlug` pins one story to the first card and the other two cards fill from
// the usual list. The homepage also lists that slug in `excludeSlugs` (it holds
// the story back from every other section), so it is skipped in the fill and
// shown only as the lead.
//
// `pins` fixes further stories to a card position, e.g. { slug, index: 2 }
// keeps that story in the 3rd card. A pinned story takes the place of one of
// the "most viewed" fill cards, so the row always keeps its three cards.
export default function MostViewedCarousel({
  excludeSlugs = [],
  leadSlug = null,
  pins = [],
}) {
  const lead = leadSlug ? getPostBySlug(leadSlug) : null;
  const pinned = pins
    .map(({ slug, index }) => ({ post: getPostBySlug(slug), index }))
    .filter((x) => x.post && x.post.slug !== leadSlug)
    .sort((a, b) => a.index - b.index);
  const pinnedSlugs = pinned.map((x) => x.post.slug);

  const fixed = (lead ? 1 : 0) + pinned.length;
  const fill = getMostViewedPosts(Math.max(3 - fixed, 0), [
    ...excludeSlugs,
    ...(leadSlug ? [leadSlug] : []),
    ...pinnedSlugs,
  ]);
  const posts = lead ? [lead, ...fill] : fill;
  pinned.forEach(({ post, index }) => {
    posts.splice(Math.min(index, posts.length), 0, post);
  });
  if (posts.length === 0) return null;

  return (
    <div>
      <h2 className="font-serif font-bold text-sm uppercase tracking-wide text-[#2c6ca3] pb-2 mb-5 border-b border-[#808080]/40">
        Editor&apos;s picks
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} variant="hero" />
        ))}
      </div>
      <div className="flex justify-center gap-1.5 mt-4">
        <span className="w-1.5 h-1.5 rounded-full bg-[#2c6ca3]" />
        <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
      </div>
    </div>
  );
}
