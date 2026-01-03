'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewPage() {
  const router = useRouter();
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [order, setOrder] = useState(999);
  const [saving, setSaving] = useState(false);

  const handleSlugChange = (value: string) => {
    // Convert to URL-friendly slug
    const cleanSlug = value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    setSlug(cleanSlug);
  };

  const handleSave = async () => {
    if (!slug || !title) {
      alert('Please provide both a slug and title');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, title, content, order }),
      });

      if (response.ok) {
        router.push(`/handbook/${slug}`);
      } else {
        const error = await response.json();
        alert(error.error || 'Error creating page');
      }
    } catch (error) {
      console.error('Error creating page:', error);
      alert('Error creating page');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen p-8 pb-20 sm:p-20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            ← Cancel
          </Link>
        </div>

        <h1 className="text-4xl font-bold mb-8">Create New Page</h1>

        <div className="space-y-6">
          <div>
            <label htmlFor="slug" className="block text-sm font-medium mb-2">
              URL Slug (e.g., "getting-started")
            </label>
            <input
              type="text"
              id="slug"
              value={slug}
              onChange={(e) => handleSlugChange(e.target.value)}
              placeholder="getting-started"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-sm text-gray-500 mt-1">
              This will be the URL: /handbook/{slug || 'your-slug'}
            </p>
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Getting Started"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="order" className="block text-sm font-medium mb-2">
              Order (for sorting on homepage)
            </label>
            <input
              type="number"
              id="order"
              value={order}
              onChange={(e) => setOrder(parseInt(e.target.value))}
              className="w-32 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-medium mb-2">
              Content (Markdown)
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={20}
              placeholder="## Welcome&#10;&#10;Write your content here using **Markdown** formatting..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving || !slug || !title}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors disabled:opacity-50"
          >
            {saving ? 'Creating...' : 'Create Page'}
          </button>
        </div>
      </div>
    </div>
  );
}
