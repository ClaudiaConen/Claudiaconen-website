import { useEffect, useRef, useState } from 'react';
import type { SchieberStimme } from '../data/stimmenSchieber';
import VideoModal from './VideoModal';

/**
 * Kundenstimmen als Schieberegler (Claudia, 02.12.2026 13:14): läuft NICHT von selbst, man wischt oder klickt.
 * Darunter ein blauer Strich, der zeigt, wie viele es sind und wo man steht. Videos liegen nicht in der Seite:
 * geladen wird nur das Vorschaubild, das Video erst beim Tippen (preload="none") - die Ladezeit bleibt schnell.
 */
export default function StimmenSchieber({ stimmen, titel, untertitel, knopf, ziel }: { stimmen: SchieberStimme[]; titel: string; untertitel?: string; knopf?: string; ziel?: string }) {
  const leiste = useRef<HTMLUListElement>(null);
  const [anteil, setAnteil] = useState({ breite: 0.3, links: 0 });
  const [laeuft, setLaeuft] = useState<string | null>(null);
  const [vimeo, setVimeo] = useState<string | null>(null);

  useEffect(() => {
    const el = leiste.current;
    if (!el) return;
    const messen = () => {
      const breite = Math.min(1, el.clientWidth / el.scrollWidth);
      const weg = el.scrollWidth - el.clientWidth;
      setAnteil({ breite, links: weg > 0 ? (el.scrollLeft / weg) * (1 - breite) : 0 });
    };
    messen();
    el.addEventListener('scroll', messen, { passive: true });
    const ro = new ResizeObserver(messen);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', messen); ro.disconnect(); };
  }, []);

  const schieben = (richtung: number) => {
    const el = leiste.current;
    if (!el) return;
    const karte = el.querySelector('li');
    el.scrollBy({ left: richtung * ((karte?.clientWidth ?? 300) + 24), behavior: 'smooth' });
  };

  return (
    <section className="bg-white py-16 text-midnight-blue sm:py-24" aria-labelledby="schieber-titel">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6">
        <div className="min-w-0">
          <h2 id="schieber-titel" className="font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">{titel}</h2>
          {untertitel && <p className="mt-3 font-inter text-lg text-midnight-blue/75">{untertitel}</p>}
        </div>
        <div className="flex gap-3">
          {[[-1, 'Zurück', '←'], [1, 'Weiter', '→']].map(([r, label, z]) => (
            <button key={label as string} type="button" onClick={() => schieben(r as number)} aria-label={label as string}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#13233F] font-montserrat text-lg font-extrabold transition-colors hover:bg-[#13233F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A961]">
              {z as string}
            </button>
          ))}
        </div>
      </div>

      <ul ref={leiste} tabIndex={0} aria-label="Kundenstimmen, zum Schieben"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') schieben(1); if (e.key === 'ArrowLeft') schieben(-1); }}
        className="cc-ohne-leiste mx-auto mt-10 flex max-w-6xl list-none snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pb-2 focus-visible:outline-none">
        {stimmen.map((s) => {
          const spielt = laeuft === s.id && s.video;
          return (
            <li key={s.id} className="flex w-[82%] min-w-0 flex-none snap-start flex-col sm:w-[46%] lg:w-[calc((100%-3rem)/3)]">
              {/* Fettes Zitat ueber dem Video (Dokument 02.12.2026: "Zitat-Headline"). */}
              <blockquote className="m-0 mb-4 min-h-[4.75rem] font-montserrat text-lg font-extrabold leading-snug">{s.zitat ? `„${s.zitat}“` : `${s.name}`}</blockquote>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#13233F]">
                {spielt ? (
                  <video controls autoPlay playsInline preload="none" poster={s.video!.standbild} className="h-full w-full object-contain" aria-label={`${s.name} erzählt`}>
                    <source src={s.video!.quelle} type="video/mp4" />
                  </video>
                ) : (
                  <img src={s.bild} alt={s.name} width={540} height={675} loading="lazy" decoding="async" className="h-full w-full object-cover object-[50%_22%]" />
                )}
                {(s.video || s.vimeo) && !spielt && (
                  <button type="button" onClick={() => (s.vimeo ? setVimeo(s.vimeo) : setLaeuft(s.id))} aria-label={`Video von ${s.name} abspielen`}
                    className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-[#13233F]/85 to-transparent px-4 pb-4 pt-10 text-left font-montserrat text-sm font-bold text-white">
                    <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white shadow-lg"><span className="ml-1 inline-block h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-[#13233F]" /></span>
                    <span>Video ansehen{s.video?.dauer ? ` · ${s.video.dauer}` : ''}</span>
                  </button>
                )}
              </div>
              {/* Kontext unter dem Video: Name, Beruf, 1-2 Saetze. */}
              <p className="mt-4 font-montserrat text-base font-extrabold">{s.name}</p>
              <p className="font-inter text-sm text-midnight-blue/65">{s.rolle[0]}</p>
              {s.zusammen && <p className="mt-2 inline-block self-start rounded-full bg-[#13233F] px-3 py-1 font-montserrat text-xs font-bold text-white">{s.zusammen}</p>}
              {s.saetze?.[0] && <p className="mt-2 line-clamp-3 font-inter text-[15px] leading-relaxed text-midnight-blue/85">{s.saetze.slice(0, 2).join(' ')}</p>}
            </li>
          );
        })}
      </ul>

      {/* Der blaue Strich: zeigt, wie viele Stimmen es gibt und wo man gerade ist. */}
      <div className="mx-auto mt-8 flex max-w-6xl items-center gap-4 px-6">
        <div className="relative h-[3px] flex-1 rounded-full bg-[#13233F]/15" aria-hidden="true">
          <div className="absolute inset-y-0 rounded-full bg-[#13233F] transition-[left] duration-150" style={{ width: `${anteil.breite * 100}%`, left: `${anteil.links * 100}%` }} />
        </div>
        <p className="font-montserrat text-sm font-bold text-midnight-blue/70">{stimmen.length} Stimmen</p>
      </div>
      {knopf && ziel && (
        <div className="mx-auto mt-10 max-w-6xl px-6 text-center">
          <a href={ziel} className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#C9A961,#F7E7CE_48%,#D4AF37)] px-9 py-5 font-montserrat text-base font-extrabold text-midnight-blue shadow-[0_10px_24px_-12px_rgba(19,35,63,0.45)] transition-transform hover:-translate-y-px sm:text-lg">{knopf} →</a>
        </div>
      )}
      {vimeo && <VideoModal vimeoUrl={vimeo} onClose={() => setVimeo(null)} />}
    </section>
  );
}
