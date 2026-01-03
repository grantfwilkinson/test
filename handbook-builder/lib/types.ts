export interface HandbookPage {
  slug: string;
  title: string;
  content: string;
  order: number;
}

export interface HandbookSection {
  id: string;
  name: string;
  pages: HandbookPage[];
}
