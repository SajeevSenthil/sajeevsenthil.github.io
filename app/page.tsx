import Link from 'next/link';
import Figure from '@/components/Figure';
import Reveal from '@/components/Reveal';
import { hero, keyProjects, stats } from '@/content/home';
import { hackathons } from '@/content/feats';
import { projects, slug } from '@/content/projects';
import { site } from '@/content/site';

const [first, last] = site.name.split(' ');

/** Home shows photo wins only; the Amazon ML Challenge stays on the Feats page */
const wins = hackathons.filter((h) => h.event !== 'Amazon ML Challenge');

const picks = keyProjects
  .map((t) => projects.find((p) => p.title === t))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-page px-4 sm:px-8">
      {/* ── Hero ───────────────────────────────────── */}
      <section className="fade-up grid items-center gap-10 py-12 sm:py-20 md:grid-cols-[1fr_auto] md:gap-12 lg:min-h-[calc(100svh-9rem)] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-fg/90 backdrop-blur">
            <span aria-hidden className="h-2 w-2 rounded-full bg-gradient-to-br from-[#4338ca] to-[#7c3aed]" />
            {hero.role}
          </p>
          <h1 className="mt-5 whitespace-nowrap pb-1 font-display text-[clamp(2.3rem,12vw,3.6rem)] leading-[1.05] tracking-[-0.04em] sm:text-[clamp(3.6rem,10vw,4.5rem)] md:text-[clamp(3.2rem,7.2vw,4.2rem)] lg:text-[clamp(4.4rem,7vw,5.5rem)]">
            <span className="text-fg">{first}</span>{' '}
            <span className="name-gradient">{last}</span>
          </h1>
          <p className="mt-6 font-display text-[clamp(1.25rem,2.4vw,1.9rem)] leading-tight text-fg">
            {hero.headline.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/90">{hero.caption}</p>
        </div>

        <figure className="order-first w-40 sm:w-52 md:order-none md:w-60 lg:w-[22rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/me_home_page.jpeg"
            alt="Portrait of Sajeev Senthil"
            width={851}
            height={1280}
            className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
          />
        </figure>
      </section>

      {/* ── Numbers ────────────────────────────────── */}
      <section aria-label="At a glance" className="border-t border-fg/15 py-14 sm:py-20">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="flex flex-col-reverse items-center text-center">
                <dt className="mx-auto mt-3 max-w-[14rem] text-sm leading-snug text-fg/75 sm:text-[0.95rem]">{s.label}</dt>
                <dd className="name-gradient font-display text-[clamp(2.75rem,9vw,4.5rem)] leading-none tracking-[-0.03em]">{s.value}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* ── Key work ───────────────────────────────── */}
      <Block id="work" title="Key Work" href="/projects/" more="All projects">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <Link href={`/projects/#${slug(p.title)}`} className="group block">
                <Figure
                  src={p.image}
                  background={p.imageBg}
                  alt={`${p.title} preview`}
                  title={p.title}
                  number={i + 1}
                  caption={p.tags[0]}
                />
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl leading-tight text-fg">{p.title}</h3>
                  <span className="text-sm text-fg/75">{p.year}</span>
                </div>
                <p className="mt-2 leading-snug text-fg/90">{p.description}</p>
                {p.award && <p className="mt-2 text-sm font-semibold text-accent">{p.award}</p>}
              </Link>
            </Reveal>
          ))}
        </div>
      </Block>

      {/* ── Wins: always one row; scrolls sideways on small screens ── */}
      <Block id="wins" title="Wins" href="/feats/" more="All feats">
        <Reveal>
          <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto px-4 pb-3 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0">
            {wins.map((h) => (
              <li key={h.event} className="w-[85%] max-w-[26rem] shrink-0 snap-start sm:w-[24rem] lg:w-auto lg:max-w-none">
                <Link href="/feats/#hackathons" className="group block">
                  <Figure
                    src={h.image}
                    position={h.imagePosition}
                    alt=""
                    title={h.event}
                    caption={h.year}
                    className="aspect-[4/3]"
                  />
                  <h3 className="mt-5 font-display text-2xl leading-tight text-accent">{h.position}</h3>
                  <p className="mt-1 font-semibold leading-snug text-fg">{h.event}</p>
                  <p className="mt-1 text-sm text-fg/75">{h.year}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Block>
    </div>
  );
}

function Block({
  id,
  title,
  href,
  more,
  children,
}: {
  id: string;
  title: string;
  href: string;
  more: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-fg/15 py-14 sm:py-20">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-3xl text-fg sm:text-5xl">{title}</h2>
        <Link href={href} className="link-underline shrink-0 font-semibold text-accent">
          {more} →
        </Link>
      </div>
      {children}
    </section>
  );
}
