/** Shown only on drafts, which only appear while running `npm run dev`. */
export default function DraftBadge({ published }: { published: boolean }) {
  if (published) return null;
  return (
    <span className="mb-4 inline-block rounded-sm bg-coral px-2.5 py-1 text-sm font-bold text-ink">
      Draft: hidden on the live site
    </span>
  );
}
