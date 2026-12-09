export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="fade-up mb-14 sm:mb-20">
      <h1 className="font-display text-5xl tracking-tight text-fg sm:text-7xl">{title}</h1>
      {subtitle && <p className="mt-4 max-w-xl text-lg text-fg/75">{subtitle}</p>}
    </header>
  );
}

/** Left-label, right-content row used across inner pages */
export function Section({
  label,
  children,
  id,
}: {
  label: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-fg/15 py-10 md:grid md:grid-cols-[12rem_1fr] md:gap-10">
      <h2 className="label mb-6 md:mb-0 md:pt-1.5">{label}</h2>
      <div>{children}</div>
    </section>
  );
}
