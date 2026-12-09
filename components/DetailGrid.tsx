'use client';

import { useEffect, useRef, useState } from 'react';
import Figure from './Figure';

export type DetailItem = {
  title: string;
  year?: string;
  image?: string;
  imagePosition?: string;
  /** small line above the title in the dialog, after the year */
  meta?: string;
  /** award or role */
  subtitle: string;
  note?: string;
  description: string;
};

/** Image + title cards in two columns; clicking one opens its details in a dialog. */
export default function DetailGrid({ items }: { items: DetailItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<DetailItem | null>(null);

  useEffect(() => {
    if (!active) return;
    dialog.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [active]);

  const close = () => dialog.current?.close();

  return (
    <>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {items.map((e) => (
          <button
            key={e.title}
            type="button"
            aria-haspopup="dialog"
            onClick={() => setActive(e)}
            className="group block self-start rounded-md text-left"
          >
            <Figure src={e.image} position={e.imagePosition} alt="" title={e.title} caption={e.meta} />
            <span className="mt-4 flex items-start justify-between gap-4">
              <span className="font-display text-xl leading-tight text-fg">
                {e.title} {e.year && <span className="text-fg/75">({e.year})</span>}
              </span>
              <span aria-hidden className="text-xl leading-tight text-fg/75 transition-colors group-hover:text-fg">
                +
              </span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="detail-title"
        onClose={() => setActive(null)}
        onClick={(ev) => ev.target === ev.currentTarget && close()}
        className="m-auto max-h-[90svh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-lg border border-fg/20 bg-white p-0 text-fg/90 backdrop:bg-fg/70 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div>
            {active.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={active.image} alt={active.title} className="max-h-[55svh] w-full bg-fg/[0.03] object-contain" />
            )}
            <div className="relative p-6 pr-16 sm:p-8 sm:pr-20">
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-fg/25 text-xl leading-none text-fg transition-colors hover:bg-fg hover:text-white"
              >
                ×
              </button>
              <p className="text-[0.8rem] text-fg/75">
                {[active.year, active.meta].filter(Boolean).join(' · ')}
              </p>
              <h3 id="detail-title" className="mt-2 font-display text-2xl leading-tight text-fg">
                {active.title}
              </h3>
              <p className="mt-1 font-semibold text-accent">{active.subtitle}</p>
              {active.note && <p className="mt-3 text-[0.8rem] text-fg/75">{active.note}</p>}
              <p className="mt-4 leading-relaxed text-fg/90">{active.description}</p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
