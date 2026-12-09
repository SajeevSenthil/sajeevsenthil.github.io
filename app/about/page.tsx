import type { Metadata } from 'next';
import { clubs, education, experience, focus, headline, intro, notes, skills } from '@/content/about';

export const metadata: Metadata = { title: 'About' };

export default function About() {
  return (
    <div className="mx-auto w-full max-w-page px-4 pb-16 sm:px-8 sm:pb-24">
      <header className="fade-up grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_24rem] lg:gap-16">
        <div>
          <p className="text-xl font-semibold text-accent">About</p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.05] text-fg">
            {headline.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/90">{intro}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/me.jpeg"
          alt=""
          width={474}
          height={474}
          className="aspect-square w-56 rounded-2xl object-cover sm:w-72 lg:w-full"
        />
      </header>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-2xl border border-accent/15 bg-gradient-to-br from-[#e0e7ff] via-[#f5f3ff] to-white p-7">
          <h2 className="font-display text-xl text-accent">Core focus</h2>
          <ul className="mt-4 space-y-3 leading-snug text-fg">
            {focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        {notes.map((n) => (
          <section key={n.title} className="rounded-2xl border border-fg/15 bg-white p-7">
            <h2 className="font-display text-xl text-fg">{n.title}</h2>
            <p className="mt-4 leading-relaxed text-fg/90">{n.text}</p>
          </section>
        ))}
      </div>

      <Group title="Experience">
        {experience.map((r) => (
          <Row key={r.org} side={r.period} note={r.mode}>
            <h3 className="font-display text-2xl leading-tight text-fg">{r.role}</h3>
            <p className="mt-1 font-semibold text-accent">{r.org}</p>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed text-fg/90 marker:text-accent">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Row>
        ))}
      </Group>

      <Group title="Education">
        {education.map((e) => (
          <Row key={e.school} side={e.period} logo={e.logo && <Logo src={e.logo} />} tight>
            <h3 className="font-display text-xl leading-tight text-fg">{e.title}</h3>
            <p className="mt-1 font-semibold text-accent">{e.school}</p>
          </Row>
        ))}
      </Group>

      <Group title="Skills">
        {skills.map((s) => (
          <Row key={s.group} side={s.group} tight>
            <ul className="flex flex-wrap gap-2">
              {s.items.map((i) => (
                <li
                  key={i.name}
                  className="flex items-center gap-2.5 rounded-full border border-fg/15 bg-white py-1.5 pl-3 pr-4 text-[0.95rem] text-fg"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/icons/${i.icon}.svg`} alt="" width={22} height={22} className="h-[1.375rem] w-[1.375rem] object-contain" />
                  {i.name}
                </li>
              ))}
            </ul>
          </Row>
        ))}
      </Group>

      <Group title="Clubs & leadership">
        {clubs.map((c) => (
          <Row key={c.org} side={c.period} logo={c.logo && <Logo src={c.logo} bg={c.logoBg} />} tight>
            <h3 className="font-display text-xl leading-tight text-fg">{c.role}</h3>
            <p className="mt-1 text-fg/90">{c.org}</p>
          </Row>
        ))}
      </Group>
    </div>
  );
}

/** Organisation logo, shown under the date in a row */
function Logo({ src, bg }: { src: string; bg?: string }) {
  return (
    <span
      className="inline-flex h-9 items-center justify-center rounded-lg border border-fg/10 bg-white p-1 sm:h-10"
      style={bg ? { background: bg } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-full w-auto max-w-[5.5rem] object-contain sm:max-w-[6.5rem]" loading="lazy" />
    </span>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pt-20 sm:pt-28">
      <h2 className="mb-8 font-display text-3xl text-fg sm:text-5xl">{title}</h2>
      <div className="divide-y divide-fg/15 border-y border-fg/15">{children}</div>
    </section>
  );
}

/** Date or label on the left, content on the right */
function Row({
  side,
  note,
  logo,
  tight = false,
  children,
}: {
  side: string;
  note?: string;
  logo?: React.ReactNode;
  tight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`grid gap-3 md:grid-cols-[15rem_1fr] md:gap-10 ${tight ? 'py-6' : 'py-9'}`}>
      <div>
        <p className="font-semibold text-fg">{side}</p>
        {note && <p className="text-fg/75">{note}</p>}
        {logo && <div className="mt-2.5">{logo}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}
