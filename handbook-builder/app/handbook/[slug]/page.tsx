import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPageBySlug, getAllPages } from '@/lib/handbook';

export const dynamic = 'force-dynamic';

export default async function HandbookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            ← Back to Handbook
          </Link>
          <div className="flex gap-2">
            <Link
              href={`/handbook/${slug}/edit`}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Edit Page
            </Link>
          </div>
        </div>

        <article className="prose prose-lg dark:prose-invert max-w-none">
          <h1>{page.title}</h1>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {page.content}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const pages = getAllPages();
  return pages.map((page) => ({
    slug: page.slug,
  }));
}
