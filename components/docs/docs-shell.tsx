'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { ArrowLeft, Menu, Moon, Search, Sun } from 'lucide-react';
import { pb } from '@/lib/os/pb';
import { NyayaSetuLogo, NyayaSetuMark } from '@/components/brand';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { DocsNav } from './docs-nav';
import { DocsSearch } from './docs-search';

type AuthState = 'checking' | 'ok';

function useDocsAuth(): AuthState {
  const router = useRouter();
  const [state, setState] = React.useState<AuthState>('checking');

  React.useEffect(() => {
    const toLogin = () => {
      const next = typeof window === 'undefined' ? '/docs' : window.location.pathname + window.location.search;
      router.replace(`/login?next=${encodeURIComponent(next)}`);
    };
    if (!pb().authStore.isValid) {
      toLogin();
      return;
    }
    const record: any = pb().authStore.record;
    if (record?.platform_admin && !record?.firm) {
      router.replace('/platform');
      return;
    }
    setState('ok');
    let cancelled = false;
    pb().collection('users').authRefresh().catch((error: any) => {
      if (cancelled) return;
      if (error?.status === 401 || error?.status === 403 || error?.status === 404) {
        pb().authStore.clear();
        toLogin();
      }
    });
    const off = pb().authStore.onChange(() => {
      if (!pb().authStore.isValid) toLogin();
    });
    return () => {
      cancelled = true;
      off();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}

function DocsSkeleton() {
  return (
    <div className="grid min-h-dvh place-items-center bg-background px-6 text-foreground">
      <div className="flex flex-col items-center text-center">
        <span className="grid size-12 place-items-center rounded-2xl border border-border bg-card shadow-sm">
          <NyayaSetuMark className="size-6" keystoneClassName="text-lisa-accent" />
        </span>
        <p className="mt-4 text-[13.5px] font-medium">Opening the guide</p>
        <p className="mt-1 text-[12.5px] text-muted-foreground">Checking your Nyaya Setu session.</p>
      </div>
    </div>
  );
}

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === 'dark';
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      title={dark ? 'Switch to light appearance' : 'Switch to dark appearance'}
      aria-label={dark ? 'Switch to light appearance' : 'Switch to dark appearance'}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}

export function DocsShell({ children }: { children: React.ReactNode }) {
  const auth = useDocsAuth();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.dataset.os = '1';
    return () => {
      delete document.documentElement.dataset.os;
    };
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (event.key === '/' && !typing) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (auth !== 'ok') return <DocsSkeleton />;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a
        href="#guide-main"
        className="sr-only z-50 rounded-md bg-foreground px-4 py-2 text-sm text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to the guide
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-background/88 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center gap-2 px-3 sm:px-5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="grid size-9 place-items-center rounded-lg text-foreground/75 transition-colors hover:bg-accent hover:text-foreground lg:hidden"
            aria-label="Open the guide menu"
          >
            <Menu className="size-5" />
          </button>

          <Link href="/docs" className="flex min-w-0 items-center gap-2.5 rounded-md py-1 pr-1">
            <NyayaSetuLogo className="text-[14.5px]" markClassName="size-[1.3em]" />
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span className="hidden text-[12.5px] text-muted-foreground sm:block">User guide</span>
          </Link>

          <div className="flex flex-1 items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-2.5 text-[12.5px] text-muted-foreground shadow-xs transition-colors hover:border-border/80 hover:bg-accent/60 hover:text-foreground sm:w-56 sm:justify-start"
              aria-label="Search the guide"
            >
              <Search className="size-3.5 shrink-0" />
              <span className="hidden flex-1 text-left sm:block">Search the guide</span>
              <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] leading-none text-muted-foreground sm:block">Ctrl K</kbd>
            </button>

            <span className="mx-1 hidden h-5 w-px bg-border sm:block" />

            <Button variant="ghost" size="sm" asChild className="hidden text-[12.5px] sm:inline-flex">
              <Link href="/today">
                <ArrowLeft className="size-3.5" />
                Back to Nyaya Setu
              </Link>
            </Button>
            <Button variant="ghost" size="icon-sm" asChild className="sm:hidden" title="Back to Nyaya Setu">
              <Link href="/today" aria-label="Back to Nyaya Setu">
                <ArrowLeft className="size-4" />
              </Link>
            </Button>
            <ThemeButton />
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px]">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-[264px] shrink-0 overflow-y-auto border-r border-border lg:block">
          <DocsNav />
        </aside>

        <main id="guide-main" className="min-w-0 flex-1">
          {children}
          <footer className="border-t border-border px-4 py-6 sm:px-8 lg:px-10">
            <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-2 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <p>Nyaya Setu user guide. Written for the version in your workspace.</p>
              <div className="flex items-center gap-4">
                <Link href="/docs/troubleshooting" className="hover:text-foreground">Troubleshooting</Link>
                <Link href="/today" className="hover:text-foreground">Open Nyaya Setu</Link>
              </div>
            </div>
          </footer>
        </main>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[300px] gap-0 p-0">
          <SheetTitle className="sr-only">Guide navigation</SheetTitle>
          <SheetDescription className="sr-only">Sections of the Nyaya Setu user guide.</SheetDescription>
          <div className="border-b border-border px-5 py-4">
            <NyayaSetuLogo className="text-[14.5px]" markClassName="size-[1.3em]" />
            <p className="mt-1 text-[11.5px] text-muted-foreground">User guide</p>
          </div>
          <div className="h-[calc(100dvh-5.5rem)] overflow-y-auto">
            <DocsNav onNavigate={() => setMobileOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>

      <DocsSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
