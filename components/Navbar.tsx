'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/content/site';

const isActive = (href: string, pathname: string) =>
  href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, ''));

export default function Navbar() {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const current = nav.find((n) => isActive(n.href, pathname));

  // close the mobile menu on navigation or Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="pointer-events-none sticky top-0 z-50 flex justify-center bg-gradient-to-b from-paper via-paper/80 to-transparent px-4 pb-6 pt-4">
      <div className="pointer-events-auto relative">
        <nav
          aria-label="Main"
          className="flex items-center gap-0.5 rounded-full border border-fg/15 bg-white/85 p-1 shadow-[0_10px_40px_-10px_rgba(32,33,36,0.25)] ring-1 ring-inset ring-fg/[0.03] backdrop-blur-xl"
        >
          <Link
            href="/"
            aria-label="Home"
            aria-current={pathname === '/' ? 'page' : undefined}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ${
              pathname === '/' ? 'bg-accent/10 text-accent' : 'text-fg/75 hover:bg-fg/[0.06] hover:text-fg'
            }`}
          >
            <HomeIcon />
          </Link>

          {/* ≥ sm: every link inline */}
          {nav.map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative hidden h-9 items-center rounded-full px-4 text-sm transition-colors duration-300 sm:flex ${
                  active ? 'bg-accent/10 text-accent' : 'text-fg/75 hover:bg-fg/[0.06] hover:text-fg'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <span aria-hidden className="mx-1 hidden h-4 w-px bg-fg/15 sm:block" />
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-full btn-gradient px-4 text-sm font-semibold transition-opacity hover:opacity-90 sm:flex"
          >
            Résumé <span aria-hidden>↗</span>
          </a>

          {/* < sm: current page + menu toggle */}
          {current && <span className="px-3 text-sm text-fg sm:hidden">{current.label}</span>}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-9 items-center gap-2 rounded-full btn-gradient px-4 text-sm font-semibold transition-opacity hover:opacity-90 sm:hidden"
          >
            Menu
            <span aria-hidden className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
              +
            </span>
          </button>
        </nav>

        {open && (
          <div
            id="mobile-menu"
            className="fade-up absolute left-1/2 top-full mt-2 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-fg/15 bg-white p-1.5 shadow-[0_20px_50px_-10px_rgba(32,33,36,0.3)] backdrop-blur-xl sm:hidden"
          >
            {nav.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] transition-colors ${
                    active ? 'bg-accent/10 text-accent' : 'text-fg/75 hover:bg-fg/[0.06] hover:text-fg'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center justify-between rounded-xl btn-gradient px-4 py-3 text-[0.95rem] font-semibold"
            >
              Résumé <span aria-hidden>↗</span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}
