'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Info,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DOC_BY_SLUG,
  GROUPS,
  neighbours,
  readingMinutes,
  type DocBlock,
} from '@/lib/docs/content';
import { VideoBlock } from './video-block';

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function withHeadingIds(blocks: DocBlock[]) {
  const seen = new Map<string, number>();
  const ids = new Map<number, string>();
  const toc: { id: string; text: string }[] = [];
  blocks.forEach((block, index) => {
    if (block.type !== 'h2') return;
    const base = slugify(block.text);
    const count = seen.get(base) ?? 0;
    const id = count ? `${base}-${count + 1}` : base;
    seen.set(base, count + 1);
    ids.set(index, id);
    toc.push({ id, text: block.text });
  });
  return { ids, toc };
}

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={index} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

function Feedback({ slug }: { slug: string }) {
  const key = `docs:helpful:${slug}`;
  const [vote, setVote] = React.useState<'up' | 'down' | null>(null);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      setVote(saved === 'up' || saved === 'down' ? saved : null);
    } catch {
      setVote(null);
    }
  }, [key]);

  const choose = (next: 'up' | 'down') => {
    setVote(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      /* private mode */
    }
  };

  return (
    <div className="mt-12 flex flex-col gap-3 rounded-xl border border-border bg-card px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[13px] font-medium text-foreground">Was this page helpful?</p>
        <p className="mt-0.5 text-[12px] text-muted-foreground">
          {vote ? 'Thanks. Your answer is saved on this browser.' : 'Your answer stays on this browser.'}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => choose('up')}
          aria-pressed={vote === 'up'}
          className={cn(
            'inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[12px] transition-colors',
            vote === 'up'
              ? 'border-primary/30 bg-primary/10 text-primary'
              : 'border-border text-muted-foreground hover:bg-accent hover:text-foreground',
          )}
        >
          <ThumbsUp className="size-3.5" />
          Yes
        </button>
        <button
          type="button"
          onClick={() => choose('down')}
          aria-pressed={vote === 'down'}
          className={cn(
            'inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[12px] transition-colors',
            vote === 'down'
              ? 'border-lisa-accent/40 bg-lisa-accent/10 text-foreground'
              : 'border-border text-muted-foreground hover:bg-accent hover:text-foreground',
          )}
        >
          <ThumbsDown className="size-3.5" />
          Not quite
        </button>
      </div>
    </div>
  );
}

function Block({
  block,
  id,
}: {
  block: DocBlock;
  id?: string;
}) {
  switch (block.type) {
    case 'p':
      return <p className="text-[15px] leading-7 text-foreground/85"><Inline text={block.text} /></p>;
    case 'h2':
      return (
        <h2 id={id} className="scroll-mt-24 pt-3 font-serif text-[25px] leading-[1.2] tracking-[-0.01em] text-foreground">
          {block.text}
        </h2>
      );
    case 'h3':
      return <h3 className="pt-1 text-[15px] font-semibold text-foreground">{block.text}</h3>;
    case 'steps':
      return (
        <ol className="space-y-3">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-[11px] font-semibold tabular-nums text-primary">
                {index + 1}
              </span>
              <span className="min-w-0 text-[14.5px] leading-[26px] text-foreground/85"><Inline text={item} /></span>
            </li>
          ))}
        </ol>
      );
    case 'list':
      return (
        <ul className="space-y-2.5">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-3">
              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-primary/60" />
              <span className="min-w-0 text-[14.5px] leading-[26px] text-foreground/85"><Inline text={item} /></span>
            </li>
          ))}
        </ul>
      );
    case 'note':
      return (
        <div className="flex gap-3 rounded-xl border border-border bg-accent/45 px-4 py-3.5">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" />
          <div className="min-w-0">
            {block.title && <p className="text-[13px] font-semibold text-foreground">{block.title}</p>}
            <p className="mt-0.5 text-[13px] leading-6 text-foreground/80"><Inline text={block.text} /></p>
          </div>
        </div>
      );
    case 'expected':
      return (
        <div className="flex gap-2.5 rounded-lg border border-primary/20 bg-primary/[0.055] px-4 py-3">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
          <p className="text-[13px] leading-6 text-foreground/85">
            <span className="font-semibold text-foreground">Expected result: </span>
            <Inline text={block.text} />
          </p>
        </div>
      );
    case 'availability':
      return (
        <div className="flex gap-2.5 rounded-lg border border-lisa-accent/30 bg-lisa-accent/[0.08] px-4 py-3">
          <Info className="mt-0.5 size-4 shrink-0 text-lisa-accent" />
          <p className="text-[13px] leading-6 text-foreground/85"><Inline text={block.text} /></p>
        </div>
      );
    case 'links':
      return (
        <div className="space-y-2.5">
          {block.title && <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{block.title}</p>}
          <div className="flex flex-wrap gap-2">
            {block.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[12.5px] font-medium text-foreground transition-colors hover:border-primary/30 hover:bg-accent"
              >
                {item.label}
                <ArrowRight className="size-3 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full border-collapse text-left text-[13.5px]">
            <thead className="bg-muted/60">
              <tr>
                {block.head.map((head) => (
                  <th key={head} className="whitespace-nowrap px-3.5 py-2.5 font-semibold text-foreground">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t border-border">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-3.5 py-2.5 align-top leading-6 text-foreground/80">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export function DocsArticle({ slug }: { slug: string }) {
  const doc = DOC_BY_SLUG.get(slug);

  if (!doc) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Guide</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">This page is not in the guide</h1>
        <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
          The link may be old, or the section may have moved. The guide home lists every page.
        </p>
        <Link href="/docs" className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-primary hover:underline">
          <ArrowLeft className="size-3.5" />
          Back to the guide
        </Link>
      </div>
    );
  }

  const { ids, toc } = withHeadingIds(doc.blocks);
  const group = GROUPS.find((item) => item.id === doc.group);
  const { prev, next } = neighbours(doc.slug);
  const minutes = readingMinutes(doc);

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 py-8 sm:px-7 lg:px-10 lg:py-12">
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_196px] xl:gap-14">
        <article className="min-w-0">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-muted-foreground">
            <Link href="/docs" className="hover:text-foreground">Guide</Link>
            <ChevronRight className="size-3" />
            {group && <span>{group.title}</span>}
            <ChevronRight className="size-3" />
            <span className="text-foreground/70">{doc.navLabel}</span>
          </nav>

          <header className="mt-4">
            <h1 className="font-serif text-[34px] leading-[1.1] tracking-[-0.018em] text-foreground sm:text-[42px]">
              {doc.title}
            </h1>
            <p className="mt-3 max-w-[68ch] text-[15.5px] leading-7 text-muted-foreground">{doc.summary}</p>
            <p className="mt-3 text-[11.5px] text-muted-foreground/80">Version 1.0 · December 2026 · {minutes} min read</p>
          </header>

          {doc.video && <VideoBlock video={doc.video} className="mt-6" />}

          <div className="mt-8 space-y-5">
            {doc.blocks.map((block, index) => (
              <Block key={index} block={block} id={ids.get(index)} />
            ))}
          </div>

          <Feedback slug={doc.slug} />

          {(prev || next) && (
            <nav aria-label="Guide pagination" className="mt-8 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
              {prev ? (
                <Link
                  href={prev.slug ? `/docs/${prev.slug}` : '/docs'}
                  className="group flex min-h-20 flex-col justify-center rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/30 hover:bg-accent/40"
                >
                  <span className="flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <ArrowLeft className="size-3" /> Previous
                  </span>
                  <span className="mt-1 text-[13.5px] font-medium text-foreground group-hover:text-primary">{prev.title}</span>
                </Link>
              ) : <span />}
              {next && (
                <Link
                  href={next.slug ? `/docs/${next.slug}` : '/docs'}
                  className="group flex min-h-20 flex-col items-end justify-center rounded-xl border border-border bg-card px-4 py-3 text-right transition-colors hover:border-primary/30 hover:bg-accent/40"
                >
                  <span className="flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Next <ArrowRight className="size-3" />
                  </span>
                  <span className="mt-1 text-[13.5px] font-medium text-foreground group-hover:text-primary">{next.title}</span>
                </Link>
              )}
            </nav>
          )}
        </article>

        {toc.length > 0 && (
          <aside className="hidden xl:block">
            <div className="sticky top-20">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">On this page</p>
              <ul className="mt-3 space-y-1.5 border-l border-border pl-3">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="block text-[12px] leading-5 text-muted-foreground transition-colors hover:text-foreground">
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-border pt-4">
                <Link href="/docs/troubleshooting" className="text-[11.5px] text-muted-foreground hover:text-foreground">
                  Something not working?
                </Link>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
