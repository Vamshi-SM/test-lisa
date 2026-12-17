import type { Metadata } from 'next';
import { DocsShell } from '@/components/docs/docs-shell';

export const metadata: Metadata = {
  title: 'Nyaya Setu user guide',
  description: 'How to use Nyaya Setu: sign in, open a case, plan the work, read documents, review issues and approve work product.',
  robots: { index: false, follow: false },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
