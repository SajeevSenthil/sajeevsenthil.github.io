import type { Metadata } from 'next';
import PageHeader, { Section } from '@/components/PageHeader';
import { ongoing, publications, researchIntro, researchThemes, scholar } from '@/content/research';

export const metadata: Metadata = { title: 'Research' };

export default function Research() {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-16 sm:px-8 sm:py-24">
      <PageHeader title="Research" />

      <Section label="Interests">
        <p className="max-w-2xl text-xl leading-relaxed text-fg/90">{researchIntro}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {researchThemes.map((t) => (
            <li
              key={t}
              className="border border-fg/25 px-3 py-1.5 text-[0.8rem] text-fg/90"
            >
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Publications">
        <a
          href={scholar}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-10 inline-flex items-center gap-2.5 rounded-full border border-fg/15 bg-white px-4 py-2 text-sm font-semibold text-fg transition-colors hover:border-accent/40 hover:text-accent"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/googlescholar.svg" alt="" width={18} height={18} className="h-[1.125rem] w-[1.125rem]" />
          Google Scholar profile <span aria-hidden>↗</span>
        </a>
        <ol className="space-y-12">
          {publications.map((p) => (
            <li key={p.title} className="group grid gap-6 md:grid-cols-[14rem_1fr]">
              <div className="flex h-32 items-center justify-center rounded-md border border-fg/15 bg-white p-6 md:h-40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} alt={p.publisher} className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="text-[0.8rem] text-fg/75">
                  {p.year} · {p.publisher} · {p.status}
                </p>
                <h3 className="mt-2 font-display text-lg leading-snug text-fg sm:text-xl">{p.title}</h3>
                <p className="mt-2 text-fg/90">{p.venue}</p>
                {p.summary && <p className="mt-3 text-fg/90">{p.summary}</p>}
                {p.links && (
                  <div className="mt-3 flex gap-5 text-[0.8rem] ">
                    {p.links.paper && (
                      <a href={p.links.paper} target="_blank" rel="noopener noreferrer" className="link-underline text-fg/90 hover:text-fg">
                        Paper ↗
                      </a>
                    )}
                    {p.links.code && (
                      <a href={p.links.code} target="_blank" rel="noopener noreferrer" className="link-underline text-fg/90 hover:text-fg">
                        Code ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Current Work">
        <div className="space-y-8">
          {ongoing.map((o) => (
            <article key={o.title}>
              <p className="text-[0.8rem] text-fg/75">{o.status}</p>
              <h3 className="mt-2 font-display text-xl leading-snug text-fg">{o.title}</h3>
              <p className="mt-3 max-w-2xl text-fg/90">{o.summary}</p>
              {o.links?.code && (
                <a
                  href={o.links.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-3 inline-block text-[0.8rem] text-fg/90 hover:text-fg"
                >
                  Code ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
