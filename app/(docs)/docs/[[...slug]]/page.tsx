import type { Metadata } from 'next';
import { DocsArticle } from '@/components/docs/docs-article';
import { DocsHome } from '@/components/docs/docs-home';
import { DOC_BY_SLUG } from '@/lib/docs/content';

type Params = { slug?: string[] };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const key = slug?.join('/') ?? '';
  const doc = DOC_BY_SLUG.get(key);
  return {
    title: doc ? `${doc.title} | Nyaya Setu guide` : 'Nyaya Setu user guide',
    description: doc?.summary,
    robots: { index: false, follow: false },
  };
}

export default async function DocsPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (!slug?.length) return <DocsHome />;
  return <DocsArticle slug={slug.join('/')} />;
}
