/**
 * An image, or, when there is none,
 * a quiet typeset placeholder so every card in a grid has the same weight.
 * `number`, when given, is shown once as a corner badge.
 */
export default function Figure({
  src,
  alt,
  title,
  caption,
  number,
  className = 'aspect-[16/10]',
  compact = false,
  position,
  background,
}: {
  src?: string;
  alt: string;
  title: string;
  caption?: string;
  number?: number;
  className?: string;
  /** smaller placeholder type, for thumbnails */
  compact?: boolean;
  /** CSS object-position for the crop; centre by default */
  position?: string;
  /** show the whole image, uncropped, on this colour (for logos) */
  background?: string;
}) {
  const badge = number !== undefined ? String(number).padStart(2, '0') : undefined;

  return (
    <div className={`relative overflow-hidden rounded-md border border-fg/15 bg-fg/[0.03] ${className}`}>
      {src ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            style={{ objectPosition: position, background }}
            className={`h-full w-full ${background ? 'object-contain p-4' : 'photo object-cover'}`}
          />
          {badge && (
            <span className="absolute left-3 top-3 rounded-full border border-fg/15 bg-white px-2 py-0.5 text-[0.8rem] text-fg/90">
              {badge}
            </span>
          )}
        </>
      ) : (
        <div className={`absolute inset-0 flex flex-col justify-between ${compact ? 'p-3 sm:p-4' : 'p-5'}`}>
          <p className="text-[0.8rem] text-fg/75">{badge ?? caption}</p>
          <div>
            <p className={`font-display leading-none text-fg/90 ${compact ? 'text-base sm:text-xl' : 'text-2xl'}`}>{title}</p>
            {caption && badge && (
              <p className="mt-2 text-[0.8rem] text-fg/75">{caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
