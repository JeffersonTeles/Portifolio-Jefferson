'use client';

import Image from 'next/image';

const ROW_TOP = [
  { src: '/screenshot-telesseg.png', alt: 'Telesseg Landing Page' },
  { src: '/screenshot-casamento.png', alt: 'Site Casamento' },
  { src: '/screenshot-familia-do-lustro.png', alt: 'Família do Lustro' },
  { src: '/screenshot-maestria.png', alt: 'Maestria' },
];

const ROW_BOTTOM = [
  { src: '/screenshot-familia-do-lustro.png', alt: 'Família do Lustro' },
  { src: '/screenshot-x11.png', alt: 'Projeto X11' },
  { src: '/screenshot-telesseg.png', alt: 'Telesseg Landing Page' },
  { src: '/screenshot-casamento.png', alt: 'Site Casamento' },
];

function ShowcaseRow({
  items,
  reverse = false,
  duration = '45s',
}: {
  items: typeof ROW_TOP;
  reverse?: boolean;
  duration?: string;
}) {
  const repeated = [...items, ...items];

  return (
    <div
      className="flex gap-5 whitespace-nowrap will-change-transform"
      style={{
        animation: `${reverse ? 'linksMarqueeRight' : 'linksMarqueeLeft'} ${duration} linear infinite`,
      }}
    >
      {repeated.map((item, idx) => (
        <div
          key={`${item.src}-${idx}`}
          className="relative w-72 sm:w-80 aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black/40 shrink-0 shadow-xl"
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="320px"
            className="object-cover opacity-75"
          />
        </div>
      ))}
    </div>
  );
}

export function LinksBackgroundShowcase() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
    >
      <style>{`
        @keyframes linksMarqueeLeft {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes linksMarqueeRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
      `}</style>

      {/* Angled moving showcase (GPU-accelerated CSS, 2 lightweight rows) */}
      <div className="absolute inset-0 flex flex-col justify-center gap-6 -rotate-6 scale-110 opacity-35">
        <ShowcaseRow items={ROW_TOP} duration="45s" />
        <ShowcaseRow items={ROW_BOTTOM} reverse duration="52s" />
      </div>

      {/* Readability vignette (no backdrop-blur over moving layers) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/90" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-indigo-500/15 blur-[120px]" />
    </div>
  );
}
