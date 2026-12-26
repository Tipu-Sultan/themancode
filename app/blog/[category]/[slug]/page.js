// app/blog/[category]/[slug]/page.jsx
import { Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getAllBlogs, getBlogBySlug } from '@/lib/server/client/blogApi';

export const revalidate = 300;

export async function generateStaticParams() {
  try {
    const blogs = await getAllBlogs();
    return blogs.map((b) => ({
      category: b.category.toLowerCase().replace(/\s+/g, '-'),
      slug: b.slug,
    }));
  } catch {
    return [];
  }
}
import BlogPostContent from './BlogPostContent';

export async function generateMetadata({ params }) {
  try {
    const blog = await getBlogBySlug(params.slug);
    if (!blog) return { title: "Blog" };
    const description = blog.excerpt || `${blog.title} — article by Tipu Sultan.`;
    return {
      title: blog.title,
      description,
      alternates: { canonical: `/blog/${params.category}/${params.slug}` },
      openGraph: {
        type: "article",
        title: blog.title,
        description,
        url: `/blog/${params.category}/${params.slug}`,
        images: blog.image ? [{ url: blog.image, alt: blog.title }] : undefined,
      },
      twitter: { card: "summary_large_image", title: blog.title, description },
    };
  } catch {
    return { title: "Blog" };
  }
}
import BlogSkeleton from '../../BlogSkeleton';

export default async function BlogPostPage({ params }) {
  const { slug } = params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return (
      <section className="min-h-screen py-16 px-4 bg-background">
        <div className="container max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold">Post Not Found</h1>
          <div className="h-1 w-24 sm:w-32 bg-gradient-to-r from-primary to-transparent rounded-full mx-auto my-4" />
          <p className="text-muted-foreground mt-4">This blog post doesn't exist.</p>
          <Button variant="outline" className="mt-6" asChild>
            <Link href="/blog">Back to Blog</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-16 px-4 bg-background">
      <div className="container max-w-4xl mx-auto">
        <Suspense fallback={<BlogSkeleton />}>
          <BlogPostContent blog={blog} />
        </Suspense>
      </div>
    </section>
  );
}