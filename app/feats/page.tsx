import type { Metadata } from 'next';
import DetailGrid from '@/components/DetailGrid';
import PageHeader, { Section } from '@/components/PageHeader';
import { events, hackathons, openSource, profiles } from '@/content/feats';

export const metadata: Metadata = { title: 'Feats' };

const parts = [
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'profiles', label: 'Coding Profiles' },
  { id: 'events', label: 'Events & Workshops' },
  { id: 'open-source', label: 'Open Source' },
];

// rounded down to the nearest ten
const solvedTotal = Math.floor(profiles.reduce((n, p) => n + p.solved, 0) / 10) * 10;

export default function Feats() {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-16 sm:px-8 sm:py-24">
      <PageHeader title="Feats" />

      <nav aria-label="On this page" className="mb-14 flex flex-wrap gap-x-6 gap-y-2">
        {parts.map((p) => (
          <a
            key={p.id}
            href={`#${p.id}`}
            className="link-underline font-semibold text-accent"
          >
            {p.label}
          </a>
        ))}
      </nav>

      <Section id="hackathons" label="Hackathons">
        <DetailGrid
          items={hackathons.map((h) => ({ ...h, title: h.event, meta: h.project, subtitle: h.position, note: h.scale }))}
        />
      </Section>

      <Section id="profiles" label="Coding Profiles">
        <div className="overflow-hidden rounded-2xl border border-fg/15 bg-white">
          <p className="border-b border-fg/15 px-6 py-5 text-fg/90 sm:px-8">
            <span className="mr-2 font-display text-3xl text-fg">{solvedTotal}+</span>
            problems solved across platforms
          </p>
          <div className="grid divide-y divide-fg/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {profiles.map((p) => (
              <a key={p.platform} href={p.href} target="_blank" rel="noopener noreferrer" className="group block p-6 transition-colors hover:bg-accent/5 sm:p-8">
                <p className="font-display text-xl text-fg">
                  {p.platform} <span className="text-accent">↗</span>
                </p>
                <p className="text-sm text-fg/75">@{p.handle}</p>
                <p className="mt-6 font-display text-5xl leading-none text-accent">{p.rating}</p>
                <p className="mt-2 text-fg/90">Contest rating</p>
                <p className="mt-4 text-sm text-fg/90">
                  {p.standing} · {p.solved} solved
                </p>
              </a>
            ))}
          </div>
        </div>
      </Section>

      <Section id="events" label="Events & Workshops">
        <DetailGrid items={events.map((e) => ({ ...e, meta: e.org, subtitle: e.role }))} />
      </Section>

      <Section id="open-source" label="Open Source">
        <ul className="divide-y divide-fg/10 border-y border-fg/15">
          {openSource.map((c) => (
            <li key={c.repo} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="link-underline text-sm text-fg">
                  {c.repo} ↗
                </a>
                <p className="text-fg/90">{c.title}</p>
              </div>
              <p className="shrink-0 text-[0.8rem] text-fg/75">
                {[c.status, c.year].filter(Boolean).join(' · ')}
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
