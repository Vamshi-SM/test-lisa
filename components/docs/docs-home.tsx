'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, CirclePlay, ShieldCheck, Sparkles } from 'lucide-react';
import { DOC_BY_SLUG, GROUPS, NAV } from '@/lib/docs/content';
import { VideoBlock } from './video-block';

const CORE_LOOP = [
  {
    title: 'Give the objective',
    body: 'Describe the outcome you want on the Plan tab, in your own words.',
  },
  {
    title: 'Review the plan',
    body: 'Nyaya Setu proposes the steps, their risk level and the policy checks.',
  },
  {
    title: 'Approve the work',
    body: 'Nothing runs, and nothing leaves the firm, until a person approves it.',
  },
  {
    title: 'Read the cited result',
    body: 'Every answer and draft points back to the evidence it relies on.',
  },
];

export function DocsHome() {
  const featured = DOC_BY_SLUG.get('new-case')?.video;

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 py-8 sm:px-7 lg:px-10 lg:py-12">
      <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-lisa-accent" />
            Nyaya Setu / User guide
          </p>
          <h1 className="mt-4 max-w-[13ch] font-serif text-[40px] leading-[1.03] tracking-[-0.022em] text-foreground sm:text-[54px]">
            Everything you need to use Nyaya Setu.
          </h1>
          <p className="mt-4 max-w-[54ch] text-[16px] leading-7 text-muted-foreground">
            A private AI workspace for legal teams. Tell it what you want to achieve on a case. It reads the documents, proposes a plan, drafts the work and keeps a record. You stay in control.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Link
              href="/docs/quick-start"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-[13px] font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              Start the quick tour
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/docs/new-case"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-accent"
            >
              <BookOpen className="size-3.5 text-muted-foreground" />
              Open a new case
            </Link>
          </div>
          <p className="mt-4 text-[12px] text-muted-foreground">For lawyers, paralegals, knowledge lawyers and firm administrators.</p>
        </div>

        <figure className="min-w-0">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="relative aspect-[16/10]">
              <Image
                src="/marketing/product/today.webp"
                alt="Nyaya Setu Today screen with cases, tasks and approvals"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <figcaption className="mt-2.5 text-[12px] text-muted-foreground">Today, the screen you land on after signing in.</figcaption>
        </figure>
      </section>

      <section className="mt-14 grid gap-10 border-t border-border pt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <CirclePlay className="size-3.5 text-lisa-accent" />
            The core loop
          </p>
          <h2 className="mt-3 max-w-[18ch] font-serif text-[30px] leading-[1.12] tracking-[-0.015em]">Four steps, repeated on every case.</h2>
          <p className="mt-3 max-w-[44ch] text-[14px] leading-6 text-muted-foreground">
            The product is built around one idea: the lawyer makes the judgment call. Nyaya Setu does the reading, the drafting and the record keeping around it.
          </p>
          {featured && <VideoBlock video={featured} className="mt-6" />}
        </div>

        <ol className="grid content-start gap-0 sm:grid-cols-2">
          {CORE_LOOP.map((item, index) => (
            <li key={item.title} className="border-t border-border px-0 py-5 sm:px-5 sm:first:pl-0 sm:[&:nth-child(2)]:pr-0">
              <span className="font-serif text-[22px] leading-none text-primary/60">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-[14px] font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-[13px] leading-6 text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="flex gap-3">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
            <div>
              <h3 className="text-[13.5px] font-semibold">Private to your firm</h3>
              <p className="mt-1 text-[12.5px] leading-6 text-muted-foreground">Case data stays in your firm&rsquo;s workspace. On the India site, it is stored and processed in India.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-lisa-accent" />
            <div>
              <h3 className="text-[13.5px] font-semibold">Evidence, not assertions</h3>
              <p className="mt-1 text-[12.5px] leading-6 text-muted-foreground">Every answer shows its evidence: a passage, a transcript line or a cited authority.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <BookOpen className="mt-0.5 size-4 shrink-0 text-primary" />
            <div>
              <h3 className="text-[13.5px] font-semibold">Written for the work</h3>
              <p className="mt-1 text-[12.5px] leading-6 text-muted-foreground">Open the page for the task in front of you. Each one is a short set of steps, not a manual chapter.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="sections" className="mt-14 border-t border-border pt-10">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Browse the guide</p>
        <h2 className="mt-2 font-serif text-[30px] leading-tight tracking-[-0.015em]">Find the task you are doing.</h2>
        <div className="mt-7 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {GROUPS.map((group) => {
            const items = NAV.find((entry) => entry.group.id === group.id)?.items ?? [];
            return (
              <section key={group.id}>
                <h3 className="text-[13.5px] font-semibold text-foreground">{group.title}</h3>
                <p className="mt-1 text-[12.5px] leading-5 text-muted-foreground">{group.description}</p>
                <ul className="mt-3 border-t border-border">
                  {items.map((doc) => (
                    <li key={doc.slug} className="border-b border-border/70">
                      <Link
                        href={`/docs/${doc.slug}`}
                        className="group flex items-center justify-between gap-3 py-2.5 text-[13px] text-foreground/80 transition-colors hover:text-primary"
                      >
                        <span className="min-w-0 truncate">{doc.navLabel}</span>
                        <ArrowRight className="size-3.5 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>

      <section className="mt-12 rounded-xl border border-border bg-accent/35 px-4 py-4 sm:px-5">
        <p className="text-[13px] font-semibold text-foreground">A guide to the product you have, not a brochure</p>
        <p className="mt-1 max-w-[90ch] text-[12.5px] leading-6 text-muted-foreground">
          Every page describes a feature that is in the workspace today. Some features appear only when your firm turns them on; those pages say so. If something described here is missing from your sidebar, ask your firm administrator.
        </p>
      </section>
    </div>
  );
}
