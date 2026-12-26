import SnippetSkeleton from './SnippetSkeleton';

export default function Loading() {
  return (
    <section className="py-12 md:py-16">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <SnippetSkeleton />
      </div>
    </section>
  );
}
