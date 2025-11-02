import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPost, getAllBlogPosts } from "@/lib/blog-data";
import type { Metadata } from "next";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-block mb-8 text-blue-600 dark:text-blue-400 hover:underline font-medium"
        >
          ← Back to Blog
        </Link>

        <article className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 p-8 sm:p-12">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400 mb-6">
              <span>By {post.author}</span>
              <span>•</span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
            <p className="text-xl text-zinc-600 dark:text-zinc-400">
              {post.description}
            </p>
          </header>

          <div
            className="prose prose-zinc dark:prose-invert max-w-none
              prose-headings:font-bold prose-headings:text-black dark:prose-headings:text-zinc-50
              prose-p:text-zinc-700 dark:prose-p:text-zinc-300
              prose-ul:text-zinc-700 dark:prose-ul:text-zinc-300
              prose-li:text-zinc-700 dark:prose-li:text-zinc-300
              prose-code:text-blue-600 dark:prose-code:text-blue-400
              prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-800
              prose-strong:text-black dark:prose-strong:text-zinc-50"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </div>
    </div>
  );
}
