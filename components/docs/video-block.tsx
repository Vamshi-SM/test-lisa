'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Film } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DocVideo } from '@/lib/docs/content';

export function VideoBlock({ video, className }: { video: DocVideo; className?: string }) {
  const [failed, setFailed] = React.useState(false);

  if (video.status === 'ready' && video.src && !failed) {
    return (
      <figure className={cn('not-prose', className)}>
        <div className="overflow-hidden rounded-xl border border-border bg-black shadow-sm">
          <video
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            className="aspect-video w-full bg-black object-cover"
            onError={() => setFailed(true)}
          >
            <source src={video.src} type="video/mp4" />
            Your browser cannot play this video.
          </video>
        </div>
        {video.caption && (
          <figcaption className="mt-2.5 flex items-start gap-2 text-[12.5px] leading-5 text-muted-foreground">
            <Film className="mt-0.5 size-3.5 shrink-0 text-lisa-accent" />
            <span>{video.caption}</span>
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className={cn('not-prose', className)}>
      <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
        {video.poster ? (
          <Image
            src={video.poster}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 760px"
            className="object-cover object-top opacity-45 saturate-[0.85]"
          />
        ) : null}
        <div className="absolute inset-0 bg-background/35" />
        <div className="absolute inset-0 grid place-items-center p-6">
          <div className="max-w-sm rounded-xl border border-border/80 bg-card/95 px-5 py-4 text-center shadow-sm backdrop-blur">
            <span className="mx-auto grid size-9 place-items-center rounded-full bg-lisa-accent/15 text-lisa-accent">
              <Film className="size-4" />
            </span>
            <p className="mt-3 text-[13.5px] font-medium text-foreground">Tutorial recording in progress</p>
            <p className="mt-1 text-[12.5px] leading-5 text-muted-foreground">The written steps below cover this task today.</p>
          </div>
        </div>
      </div>
      {video.caption && (
        <figcaption className="mt-2.5 flex items-start gap-2 text-[12.5px] leading-5 text-muted-foreground">
          <Film className="mt-0.5 size-3.5 shrink-0 text-lisa-accent" />
          <span>{video.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
