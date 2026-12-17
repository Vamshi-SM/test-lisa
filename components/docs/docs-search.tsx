'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Search } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { DOCS, GROUPS } from '@/lib/docs/content';
import { cn } from '@/lib/utils';

type Entry = {
  slug: string;
  title: string;
  group: string;
  headings: string[];
  text: string;
};

const HOME_TEXT =
  'Nyaya Setu is a private AI workspace for legal teams. Give it an objective, review the plan, approve the work and read cited work product.';

function blockText(block: (typeof DOCS)[number]['blocks'][number]): string {
  switch (block.type) {
    case 'p':
    case 'h2':
    case 'h3':
    case 'note':
    case 'expected':
    case 'availability':
      return block.text;
    case 'steps':
    case 'list':
      return block.items.join(' ');
    case 'links':
      return block.items.map((item) => item.label).join(' ');
    case 'table':
      return [...block.head, ...block.rows.flat()].join(' ');
    default:
      return '';
  }
}

const INDEX: Entry[] = [
  {
    slug: '',
    title: 'Welcome to Nyaya Setu',
    group: 'Guide home',
    headings: ['Quick start', 'The core loop', 'Browse the guide'],
    text: HOME_TEXT,
  },
  ...DOCS.map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    group: GROUPS.find((group) => group.id === doc.group)?.title ?? '',
    headings: doc.blocks.filter((block) => block.type === 'h2').map((block) => ('text' in block ? block.text : '')),
    text: [doc.summary, ...doc.blocks.map(blockText)].join(' '),
  })),
];

function score(entry: Entry, tokens: string[]) {
  const title = entry.title.toLowerCase();
  const headings = entry.headings.join(' ').toLowerCase();
  const text = entry.text.toLowerCase();
  let total = 0;
  for (const token of tokens) {
    if (title.includes(token)) total += 8;
    if (headings.includes(token)) total += 4;
    if (text.includes(token)) total += 1;
  }
  return total;
}

export function DocsSearch({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = React.useState('');
  const router = useRouter();
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!open) setQuery('');
    else window.setTimeout(() => inputRef.current?.focus(), 40);
  }, [open]);

  const results = React.useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) {
      return ['quick-start', 'signing-in', 'new-case', 'plan', 'documents', 'approvals']
        .map((slug) => INDEX.find((entry) => entry.slug === slug))
        .filter((entry): entry is Entry => Boolean(entry));
    }
    return INDEX
      .map((entry) => ({ entry, score: score(entry, tokens) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
      .slice(0, 10)
      .map((item) => item.entry);
  }, [query]);

  const go = (slug: string) => {
    onOpenChange(false);
    router.push(slug ? `/docs/${slug}` : '/docs');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="top-[10%] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Search the Nyaya Setu guide</DialogTitle>
        <DialogDescription className="sr-only">Search for a task, a screen or a term in the user guide.</DialogDescription>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && results[0]) {
                event.preventDefault();
                go(results[0].slug);
              }
            }}
            placeholder="Search a task, screen or term"
            aria-label="Search the guide"
            className="h-12 w-full bg-transparent text-[14px] outline-none placeholder:text-muted-foreground/70"
          />
          <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">Esc</kbd>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {!query.trim() && <p className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Popular pages</p>}
          {results.length ? (
            <ul className="space-y-0.5">
              {results.map((entry) => (
                <li key={entry.slug || 'home'}>
                  <button
                    type="button"
                    onClick={() => go(entry.slug)}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                      'hover:bg-accent focus-visible:bg-accent focus-visible:outline-none',
                    )}
                  >
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md border border-border bg-card text-muted-foreground">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13.5px] font-medium text-foreground">{entry.title}</span>
                      <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">
                        {entry.group}
                        {entry.headings[0] ? ` \u00b7 ${entry.headings[0]}` : ''}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-[13.5px] font-medium text-foreground">No page matches that search</p>
              <p className="mt-1 text-[12.5px] leading-5 text-muted-foreground">
                Try a shorter phrase, or open the troubleshooting page to check the problem directly.
              </p>
              <button
                type="button"
                onClick={() => go('troubleshooting')}
                className="mt-3 text-[12.5px] font-medium text-primary hover:underline"
              >
                Open troubleshooting
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
