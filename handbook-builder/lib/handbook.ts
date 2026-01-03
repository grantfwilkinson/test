import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { HandbookPage } from './types';

const CONTENT_DIR = path.join(process.cwd(), 'content/handbook');

// Ensure content directory exists
if (!fs.existsSync(CONTENT_DIR)) {
  fs.mkdirSync(CONTENT_DIR, { recursive: true });
}

export function getAllPages(): HandbookPage[] {
  try {
    const files = fs.readdirSync(CONTENT_DIR);
    const mdFiles = files.filter(file => file.endsWith('.md'));

    return mdFiles.map(filename => {
      const slug = filename.replace('.md', '');
      const filePath = path.join(CONTENT_DIR, filename);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const { data, content } = matter(fileContent);

      return {
        slug,
        title: data.title || slug,
        content,
        order: data.order || 999,
      };
    }).sort((a, b) => a.order - b.order);
  } catch (error) {
    console.error('Error reading pages:', error);
    return [];
  }
}

export function getPageBySlug(slug: string): HandbookPage | null {
  try {
    const filePath = path.join(CONTENT_DIR, `${slug}.md`);

    if (!fs.existsSync(filePath)) {
      return null;
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    return {
      slug,
      title: data.title || slug,
      content,
      order: data.order || 999,
    };
  } catch (error) {
    console.error('Error reading page:', error);
    return null;
  }
}

export function savePage(slug: string, title: string, content: string, order: number): void {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  const frontmatter = matter.stringify(content, { title, order });
  fs.writeFileSync(filePath, frontmatter);
}

export function deletePage(slug: string): void {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

export function createPage(slug: string, title: string, content: string, order: number): void {
  savePage(slug, title, content, order);
}
