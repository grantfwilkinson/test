import Link from 'next/link';
import { getAllPages } from '@/lib/handbook';

export const dynamic = 'force-dynamic';

export default function Home() {
  const pages = getAllPages();

  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Employee Handbook</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Welcome to our handbook. Here you'll find everything you need to know about our policies, benefits, and culture.
          </p>
        </header>

        <div className="flex justify-end mb-6">
          <Link
            href="/new"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            + Create New Page
          </Link>
        </div>

        <nav className="space-y-4">
          {pages.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="mb-4">No pages yet. Create your first handbook page!</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {pages.map((page) => (
                <li key={page.slug} className="border-b border-gray-200 dark:border-gray-800 pb-2">
                  <Link
                    href={`/handbook/${page.slug}`}
                    className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 text-lg transition-colors"
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </div>
    </div>
  );
}
