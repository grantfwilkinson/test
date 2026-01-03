# Handbook Builder

A modern, editable handbook website inspired by [Basecamp's Employee Handbook](https://basecamp.com/handbook). Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **📝 Markdown-based content** - Write your handbook pages in simple Markdown
- **✏️ Built-in editor** - Create and edit pages directly in the browser
- **🎨 Clean, minimal design** - Inspired by Basecamp's handbook aesthetic
- **🌓 Dark mode support** - Automatic dark/light theme switching
- **📱 Responsive** - Works beautifully on all devices
- **🔍 Easy navigation** - Clear table of contents on the homepage
- **📂 File-based storage** - All content stored as markdown files for easy version control

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production

Build for production:

```bash
npm run build
npm start
```

## How It Works

### Content Structure

All handbook pages are stored as Markdown files in the `content/handbook/` directory. Each file includes frontmatter with metadata:

```markdown
---
title: Page Title
order: 1
---

## Your Content Here

Write your handbook content using **Markdown** formatting.
```

### Creating Pages

1. Click "Create New Page" on the homepage
2. Enter a URL slug (e.g., `getting-started`)
3. Add a title and content
4. Set the order for sorting
5. Click "Create Page"

### Editing Pages

1. Navigate to any handbook page
2. Click "Edit Page"
3. Modify the title, order, or content
4. Click "Save Changes"

### Organizing Content

Pages are sorted on the homepage by their `order` field (lower numbers appear first). You can reorganize your handbook by editing the order values.

## Technology Stack

- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[react-markdown](https://github.com/remarkjs/react-markdown)** - Markdown rendering
- **[gray-matter](https://github.com/jonschlinkert/gray-matter)** - Frontmatter parsing

## Project Structure

```
handbook-builder/
├── app/                    # Next.js app directory
│   ├── api/               # API routes for CRUD operations
│   ├── handbook/          # Handbook page routes
│   ├── new/               # Create new page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── content/
│   └── handbook/          # Markdown content files
├── lib/
│   ├── handbook.ts        # File system utilities
│   └── types.ts           # TypeScript types
└── components/            # React components (future use)
```

## Customization

### Styling

Edit `app/globals.css` to customize colors, fonts, and other design elements. The project uses Tailwind CSS for easy customization.

### Content

All sample content is in `content/handbook/`. Delete or modify these files to create your own handbook.

## Inspired By

This project is inspired by [Basecamp's open-source employee handbook](https://github.com/basecamp/handbook), which pioneered the transparent, public handbook format.

## License

ISC
