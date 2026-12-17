'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, LifeBuoy, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV } from '@/lib/docs/content';

export function DocsNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Guide sections" className="flex h-full flex-col">
      <div className="px-4 pt-6 pb-2">
        <Link
          href="/docs"
          onClick={onNavigate}
          className={cn(
            'flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] font-medium transition-colors',
            pathname === '/docs' ? 'bg-accent text-foreground' : 'text-foreground/80 hover:bg-accent/60 hover:text-foreground',
          )}
        >
          <BookOpen className="size-4 text-primary" />
          Guide home
        </Link>
      </div>

      <div className="flex-1 space-y-6 px-3 pb-8">
        {NAV.map(({ group, items }) => (
          <section key={group.id} aria-labelledby={`nav-${group.id}`}>
            <h2 id={`nav-${group.id}`} className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {group.title}
            </h2>
            <ul className="space-y-0.5">
              {items.map((doc) => {
                const href = `/docs/${doc.slug}`;
                const active = pathname === href;
                return (
                  <li key={doc.slug}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'block rounded-md px-2 py-1.5 text-[13px] leading-5 transition-colors',
                        active
                          ? 'bg-accent font-medium text-foreground shadow-[inset_2px_0_0_var(--primary)]'
                          : 'text-foreground/70 hover:bg-accent/60 hover:text-foreground',
                      )}
                    >
                      {doc.navLabel}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className="border-t border-border px-4 py-4">
        <Link
          href="/docs/troubleshooting"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[12.5px] text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
        >
          <LifeBuoy className="size-3.5" />
          Stuck? Start with troubleshooting
        </Link>
      </div>
    </nav>
  );
}

export function DocsSearchHint() {
  return (
    <span className="hidden items-center gap-1.5 text-[11.5px] text-muted-foreground sm:flex">
      <Search className="size-3.5" />
      Search the guide
    </span>
  );
}
