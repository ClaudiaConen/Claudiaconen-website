import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Helix from '../components/Helix';
import { TAGE as TAGE_DATEN } from '../data/challengeTage';
import { START2_LABEL, FRUEH, ABEND } from '../data/masterclassDaten';

/**
 * Danke-Seite nach dem Bestätigen – im Stil der Challenge-Seite (Claudia, 22.11.2026 18:39: "noch hässlich ... wie bei der
 * Webseite die schöne DNA-Welle und die Inhalte klar so schön wie sie da sind und oben ein Bild von mir wie überall").
 * Drei Schritte: Mitgliederbereich, Zoom, Gruppe (Claudia, 22.11.2026 17:43). Hell: Weiß + #F5F5F7, Dunkelblau als Schrift, Gold sparsam.
 * Gruppen- und Zoom-Link stehen nur hier, deshalb noindex. Der Vorname kommt aus dem Formular (Router-State), falls vorhanden.
 */
const WHATSAPP = 'https://chat.whatsapp.com/IWSuqZ9ZrMn3dYNgVY1sp6?s=qt&p=i&mlu=4&ilr=4';
const TELEGRAM = 'https://t.me/+Tn_rHmElfidjYzcy';
const ZOOM = 'https://us02web.zoom.us/j/3240814498';
const MITGLIEDER = 'https://community.claudiaconen.com/community/s/challenge-tage';
const GOLD = 'bg-[linear-gradient(135deg,#C9A961,#F7E7CE_48%,#D4AF37)]';
const GOLD_TEXT = 'text-[#A8894A]';
const SERIF = { fontFamily: "'Cormorant Garamond', Georgia, serif" };
const KACHEL = 'rounded-[12px] border border-[#13233F]/[0.13] bg-white';
/** Tripwire „Unverwechselbar PLUS" (47 €) – Stripe Payment-Link (Claudia, 09.11.2026). */
const PLUS_LINK = 'https://buy.stripe.com/dRmcN57E4bSU1jO7rq3oA04';
const PLUS_INHALT = [
  '3 Monate exklusiver Zugang zu den wertvollen Challenge-Inhalten',
  '7 Workbooks und 7 Audios',
  '3 persönliche Feedbacks von Claudia',
  '3 Monate kostenfreie Mitgliedschaft in der Community',
];
/** Die sieben Tage wie in den Mails und im Event-Bild (Claudia, 22.11.2026); Icons von der Challenge-Seite. */
const TAGE = [
  { titel: 'Deine Kernbotschaft', datum: 'Mo., 7. Dez.', text: 'Positionierung in einem Satz', live: true },
  { titel: 'Die Zielgruppenbrille', datum: 'Di., 8. Dez.', text: 'Dein Video mit Kundenaugen', feedback: true },
  { titel: 'Rein in die Selbstsicherheit', datum: 'Mi., 9. Dez.', text: 'Perfektion ist klickbar. Deine Persönlichkeit weckt Vertrauen.', live: true },
  { titel: 'Deine Stimme', datum: 'Do., 10. Dez.', text: 'Betonung und Pausen' },
  { titel: 'Storytelling', datum: 'Fr., 11. Dez.', text: 'Der Kunde ist der Held' },
  { titel: 'Wie Kunden entscheiden', datum: 'Mo., 14. Dez.', text: 'Zuhören und Call to Action', live: true, feedback: true },
  { titel: 'Dein Elevator Pitch', datum: 'Di., 15. Dez.', text: 'Alles in drei Sätzen' },
].map((t, i) => ({ ...t, icon: TAGE_DATEN[i]?.icon ?? 'schritt-1' }));

function Kicker({ text, mitte }: { text: string; mitte?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-montserrat text-xs font-extrabold uppercase tracking-[0.22em] text-[#13233F] ${mitte ? 'justify-center' : ''}`}>
      <span aria-hidden="true" className={`h-[3px] w-7 rounded-full ${GOLD}`} />
      {text}
    </p>
  );
}

export default function ChallengeDanke() {
  const ort = useLocation();
  // Kein Zugangs-Schutz (Claudia, 22.11.2026): Beim Double-Opt-in kommt man ERST über den Bestätigungslink hierher.
  const zustand = (ort.state || {}) as { vorname?: string };
  const name = zustand.vorname?.trim();

  // DNA-Welle neben den sieben Tagen: Sprossen auf Höhe der Zeilen, der Tag in der Bildschirmmitte leuchtet (wie /challenge).
  const tageRef = useRef<HTMLOListElement>(null);
  const [aktiv, setAktiv] = useState(0);
  const [sprossen, setSprossen] = useState<{ ys: number[]; h: number }>({ ys: [], h: 0 });
  useEffect(() => {
    const liste = tageRef.current;
    if (!liste) return;
    const messen = () => {
      const oben = liste.getBoundingClientRect().top;
      const ys = [...liste.querySelectorAll<HTMLElement>('[data-tag]')].map((z) => { const r = z.getBoundingClientRect(); return r.top - oben + r.height / 2; });
      setSprossen({ ys, h: liste.offsetHeight });
    };
    const pruefen = () => {
      let n = 0;
      liste.querySelectorAll<HTMLElement>('[data-tag]').forEach((z) => { if (z.getBoundingClientRect().top < window.innerHeight * 0.55) n = Number(z.dataset.tag); });
      setAktiv(n);
    };
    messen(); pruefen();
    const ro = new ResizeObserver(messen); ro.observe(liste);
    window.addEventListener('scroll', pruefen, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener('scroll', pruefen); };
  }, []);


  return (
    <div className="cc-2027 min-h-screen bg-white text-[#13233F]">
      <SEO title="Du bist dabei" description="Deine nächsten Schritte in der 7-Tage-Challenge UNVERWECHSELBAR." path="/challenge/danke" noindex />
      <style>{'@keyframes cc-sinken{0%,100%{transform:translateY(-3px)}50%{transform:translateY(5px)}}.cc-pfeil{animation:cc-sinken 2.4s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.cc-pfeil{animation:none}}.cc-faecher{transform:var(--ruhe)}.group:hover .cc-faecher,.group:focus-visible .cc-faecher{transform:var(--auf)}@media (prefers-reduced-motion:reduce){.cc-faecher{transition:none}}'}</style>
      <Navigation hell nurAnfragen />

      {/* Kopf (Claudia, 03.12.2026 23:03): klare Bestätigung statt "Du hast die Wahl", Bonus als Dankeschön weiter unten. Vorher: drei Wege (19:38): Challenge, Geschenk, Weg zum Autor - jeder Weg mit Bild
          und Link. Die Challenge öffnet sich am 7. Dezember im Mitgliederbereich, dort liegt auch der Zoom-Link. */}
      <header className="bg-white pt-32 pb-14 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_230px] md:gap-14">
            <div className="min-w-0">
              <span aria-hidden="true" className={`block h-[3px] w-16 rounded-full ${GOLD}`} />
              <p className="mt-5 font-montserrat text-xs font-extrabold uppercase tracking-[0.22em] sm:text-sm">7 Tage UNVERWECHSELBAR · kostenfrei</p>
              <h1 className="mt-3 font-montserrat text-[2.5rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl">
                Du bist dabei{name ? `, ${name}` : ''}.
                <span className="block text-[#A8894A]">Deine 7&nbsp;Tage beginnen am 7.&nbsp;Dezember.</span>
              </h1>
              <p className="mt-5 max-w-xl font-inter text-lg leading-relaxed text-[#13233F]/85">Hier findest du alles, was du jetzt brauchst. Und weiter unten wartet ein Geschenk auf dich.</p>
              {/* Geschenk mit langsam wanderndem Pfeil zum Bonus weiter unten (Claudia, 03.12.2026 20:34). */}
              <a href="#bonus" className="group mt-6 inline-flex items-center gap-4 rounded-full border border-[#C9A961]/60 bg-white py-2 pl-2 pr-5 shadow-[0_12px_28px_-18px_rgba(201,169,97,0.9)]">
                <img src="/challenge/seite/paket.webp" alt="" width={48} height={48} className="h-12 w-12 object-contain" />
                <span className="font-montserrat text-sm font-extrabold">Dein Geschenk wartet weiter unten</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="cc-pfeil h-5 w-5 text-[#A8894A]" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v15M5 13l7 7 7-7" /></svg>
              </a>
            </div>
            <figure className="mx-auto hidden w-full max-w-[230px] overflow-hidden rounded-[16px] shadow-[0_24px_50px_-28px_rgba(19,35,63,0.6)] md:block">
              <img src="/a27/p/masterclass/claudia-blazer.webp" alt="Claudia Conen im hellen Blazer, lächelnd" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
            </figure>
          </div>

          {/* Weg 1, quer: die Challenge mit den sieben Schritten als aufsteigende Treppe (Handy: Liste). */}
          <section aria-labelledby="weg1-titel" className="mt-10 overflow-hidden rounded-[16px] border-2 border-[#C9A961] bg-white shadow-[0_18px_40px_-22px_rgba(201,169,97,0.8)]">
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
              <div className="flex flex-col">
                <p className={`font-montserrat text-xs font-extrabold uppercase tracking-[0.2em] ${GOLD_TEXT}`}>Deine Challenge · 7 Schritte</p>
                <h2 id="weg1-titel" className="mt-2 font-montserrat text-2xl font-extrabold leading-tight">Deine Challenge</h2>
                <p className="mt-2 flex-1 font-inter text-[15px] leading-relaxed text-[#13233F]/80">Öffnet sich am Montag, 7. Dezember, in deinem Mitgliederbereich. Dort liegt auch dein Zoom-Link: live um <b className="font-extrabold text-[#13233F]">18:18 Uhr</b>.</p>
                <a href={MITGLIEDER} className={`mt-5 inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-3.5 font-montserrat text-sm font-bold text-[#13233F] ${GOLD}`}>Zum Mitgliederbereich →</a>
              </div>
              <ol className="grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-7 sm:items-end sm:gap-2" aria-label="Die sieben Schritte">
                {TAGE.map((t, i) => (
                  <li key={t.titel} className="flex items-center gap-3 sm:flex-col sm:items-stretch sm:gap-2">
                    <div className="hidden min-w-0 hyphens-auto break-words sm:block" lang="de">
                      <b className="block font-montserrat text-[11.5px] font-extrabold leading-tight">{t.titel}</b>
                      <span className="mt-1 block font-inter text-[11px] leading-snug text-[#13233F]/65">{t.text}</span>
                    </div>
                    <span className={`grid h-9 w-9 flex-none place-items-center rounded-full sm:hidden ${GOLD}`}><b className="font-cormorant text-lg italic text-[#13233F]" style={SERIF}>{i + 1}</b></span>
                    <span className="min-w-0 sm:hidden"><b className="block font-montserrat text-[15px] font-extrabold leading-tight">{t.titel}</b><span className="block font-inter text-[13px] text-[#13233F]/65">{t.text}</span></span>
                    <span aria-hidden="true" className={`hidden items-start justify-center rounded-t-[8px] pt-2 sm:flex ${GOLD}`} style={{ height: `${44 + i * 16}px` }}>
                      <b className="font-cormorant text-[26px] italic leading-none text-[#13233F]" style={SERIF}>{String(i + 1).padStart(2, '0')}</b>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

        </div>
      </header>

      {/* Die drei Schritte (Claudia, 22.11.2026 17:43: 1 Mitgliederbereich, 2 Zoom-Link, 3 Gruppe). */}
      <section id="schritte" className="relative scroll-mt-24 overflow-hidden bg-[#13233F] py-14 sm:py-20" aria-labelledby="schritte-titel">
        {/* goldener Schimmer hinter den Kacheln */}
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[58%] h-[420px] w-[min(1100px,120%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.5),rgba(201,169,97,0.22)_55%,transparent)] blur-2xl" />
        <div className="relative mx-auto max-w-5xl px-6">
          <p className="flex items-center gap-3 font-montserrat text-xs font-extrabold uppercase tracking-[0.22em] text-[#C9A961]">
            <span aria-hidden="true" className={`h-[3px] w-7 rounded-full ${GOLD}`} />Deine nächsten Schritte
          </p>
          <h2 id="schritte-titel" className="mt-4 font-montserrat text-3xl font-extrabold leading-tight text-white sm:text-4xl">Drei Schritte – dann bist du startklar.</h2>
          <ol className="mt-8 grid list-none gap-5 p-0 lg:grid-cols-3 [&>li]:shadow-[0_0_70px_-8px_rgba(212,175,55,0.65)]">
            <li className={`${KACHEL} border-2 border-[#C9A961] p-6 shadow-[0_14px_34px_-18px_rgba(201,169,97,0.75)]`}>
              <p className={`font-montserrat text-xs font-extrabold uppercase tracking-[0.2em] ${GOLD_TEXT}`}>Schritt 1</p>
              <h3 className="mt-2 font-montserrat text-xl font-extrabold">Dein Mitgliederbereich</h3>
              <p className="mt-2 font-inter text-[15px] leading-relaxed text-[#13233F]/80">Täglich um 5 Uhr öffnet sich dort eine neue Tür, mit Audio-Impuls und Workbook. An manchen Tagen erwartet dich dort ein persönliches Feedback.</p>
              <a href={MITGLIEDER} className={`mt-5 inline-flex items-center rounded-full px-7 py-3.5 font-montserrat text-sm font-bold text-[#13233F] ${GOLD}`}>Zum Mitgliederbereich →</a>
            </li>
            <li className={`${KACHEL} p-6`}>
              <p className={`font-montserrat text-xs font-extrabold uppercase tracking-[0.2em] ${GOLD_TEXT}`}>Schritt 2</p>
              <h3 className="mt-2 font-montserrat text-xl font-extrabold">Speichere den Zoom-Link</h3>
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {[
                  { tag: 'Montag', nr: '7', was: 'Auftakt' },
                  { tag: 'Mittwoch', nr: '9', was: 'Halbzeit' },
                  { tag: 'Montag', nr: '14', was: 'Abschluss' },
                ].map((t) => (
                  <a key={t.nr} href={ZOOM} target="_blank" rel="noopener noreferrer" aria-label={`${t.tag}, ${t.nr}. Dezember, 18:18 Uhr, ${t.was} im Zoom`}
                    className="overflow-hidden rounded-[10px] border border-[#13233F]/15 bg-white text-center shadow-[0_10px_22px_-16px_rgba(19,35,63,0.6)] transition-transform hover:-translate-y-0.5">
                    <span className="block bg-[#13233F] py-1 font-montserrat text-[10px] font-bold uppercase tracking-[0.14em] text-white">{t.tag}</span>
                    <span className="block pt-1.5 font-montserrat text-[28px] font-extrabold leading-none text-[#13233F]">{t.nr}</span>
                    <span className="block font-montserrat text-[11px] font-bold uppercase tracking-[0.12em] text-[#13233F]/60">Dez.</span>
                    <span className={`mt-1.5 block py-1 font-montserrat text-[13px] font-extrabold text-[#13233F] ${GOLD}`}>18:18 Uhr</span>
                    <span className="block py-1 font-inter text-[11px] text-[#13233F]/70">{t.was}</span>
                  </a>
                ))}
              </div>
              <p className="mt-3 font-inter text-[15px] text-[#13233F]/80">Deine 3 Live-Termine, je 90 Minuten. Immer derselbe Zoom-Raum.</p>
              <a href={ZOOM} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center rounded-full bg-[#13233F] px-7 py-3.5 font-montserrat text-sm font-bold text-white">Zum Zoom-Raum</a>
            </li>
            <li className={`${KACHEL} p-6`}>
              <p className={`font-montserrat text-xs font-extrabold uppercase tracking-[0.2em] ${GOLD_TEXT}`}>Schritt 3</p>
              <h3 className="mt-2 font-montserrat text-xl font-extrabold">Tritt deiner Gruppe bei</h3>
              <p className="mt-1 font-cormorant text-xl italic text-[#A8894A]" style={SERIF}>Kein Muss, sondern ein schönes Miteinander.</p>
              <p className="mt-2 font-inter text-[15px] font-semibold leading-relaxed">Wähle deine Gruppe, wenn du die Audios von Claudia auch in WhatsApp oder Telegram hören willst.</p>
              <p className="mt-2 font-inter text-sm leading-relaxed text-[#13233F]/75">Am Handy antippen, am Computer den QR-Code scannen. Ohne WhatsApp und Telegram? Auch das geht: Die ganze Challenge läuft auch ausschließlich im Mitgliederbereich (Schritt 1).</p>
              <div className="mt-4 grid gap-3">
                {[
                  { name: 'WhatsApp', zusatz: 'empfohlen', link: WHATSAPP, qr: '/challenge/qr-whatsapp.png' },
                  { name: 'Telegram', zusatz: 'ohne WhatsApp', link: TELEGRAM, qr: '/challenge/qr-telegram.png' },
                ].map((g) => (
                  <a key={g.name} href={g.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-[12px] border border-[#E4E6EC] bg-white p-3 transition-transform hover:-translate-y-0.5">
                    <img src={g.qr} alt={`QR-Code ${g.name}-Gruppe`} width={328} height={328} className="h-16 w-16 flex-none rounded-md" />
                    <span><b className="block font-montserrat font-extrabold">{g.name}</b><small className="font-inter text-xs text-[#13233F]/70">{g.zusatz}</small><span className="block font-inter text-[13px] font-bold underline decoration-[#C9A961] underline-offset-2">Zur Gruppe →</span></span>
                  </a>
                ))}
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* Weg 2 und 3 nach den Zugangsdaten (Claudia, 03.12.2026 20:27). */}
      <section id="bonus" className="scroll-mt-24 bg-white py-14 sm:py-16" aria-label="Dein Geschenk und deine Möglichkeit">
        <div className="mx-auto max-w-6xl px-6">
          <Kicker text="Dein Bonus" />
          <h2 className="mt-4 font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Dein Geschenk und deine Möglichkeit.</h2>
          <ol className="mt-8 grid list-none gap-5 p-0 md:grid-cols-2" aria-label="Weg 2 und 3">
            {[
              { nr: 1, kicker: 'Weg 1 · 7 Stufen', titel: 'Deine Challenge', text: 'Sieben Tage, sieben Stufen. Öffnet sich am Montag, 7. Dezember, in deinem Mitgliederbereich. Dort liegt auch dein Zoom-Link: live um 18:18 Uhr.', bild: '/challenge/sieben-workbooks.webp', alt: 'Die sieben Workbooks der Challenge', link: MITGLIEDER, knopf: 'Zum Mitgliederbereich', extern: false, gold: true },
              { nr: 2, kicker: 'Dein Geschenk', titel: 'Dein Speaker-Kompendium', text: '34 Seiten zum Blättern und als PDF zum Herunterladen. Für deine nächste Rede, deinen nächsten Auftritt.', bild: '/challenge/danke-k01.webp', alt: 'Deckblatt des Speaker-Kompendiums', link: '/kompendium/', knopf: 'Kompendium öffnen', extern: true, gold: false },
              { nr: 3, kicker: 'Deine Möglichkeit', titel: 'Dein Weg zum Autor', text: 'Dein Kapitel im Gemeinschaftsbuch „Nicht wegklickbar.“, veröffentlicht 2027. Schau ins Buch und trag dich auf die Warteliste ein.', bild: '/challenge/danke-buch.webp', alt: 'Das Buch Nicht wegklickbar. Die Unverwechselbaren', link: 'https://claude.ai/artifact/EyyWkG8diF2ixuvQFELkJD', knopf: 'Zum Buch', extern: true, gold: false },
            ].filter((w) => w.nr !== 1).map((w) => (
              <li key={w.nr} className={`flex flex-col overflow-hidden rounded-[16px] border bg-white ${w.gold ? 'border-2 border-[#C9A961] shadow-[0_18px_40px_-20px_rgba(201,169,97,0.8)]' : 'border-[#13233F]/[0.13] shadow-[0_18px_40px_-28px_rgba(19,35,63,0.45)]'}`}>
                {w.nr === 1 ? (
                  /* Die sieben Stufen als Treppe: Tag 1 unten links, Tag 7 oben rechts; Workbooks nur klein als Zeichen. */
                  <a href={w.link} className="relative flex h-60 flex-col-reverse justify-start gap-[5px] border-b border-[#13233F]/[0.08] bg-white px-4 py-4" aria-label="Die sieben Stufen der Challenge">
                    {TAGE.map((t, i) => (
                      <span key={t.titel} className="flex items-center gap-2 rounded-full bg-[#F5F5F7] py-[3px] pl-[3px] pr-3 shadow-[0_4px_10px_-6px_rgba(19,35,63,0.45)]" style={{ marginLeft: `${i * 9}px`, width: 'fit-content', maxWidth: `calc(100% - ${i * 9}px)` }}>
                        <b className={`grid h-[20px] w-[20px] flex-none place-items-center rounded-full font-montserrat text-[11px] font-extrabold text-[#13233F] ${GOLD}`}>{i + 1}</b>
                        <span className="truncate font-montserrat text-[11.5px] font-bold text-[#13233F]">{t.titel}</span>
                      </span>
                    ))}
                    <img src={w.bild} alt="" loading="eager" decoding="async" className="absolute bottom-3 right-3 h-9 w-auto opacity-90" />
                  </a>
                ) : w.nr === 2 ? (
                  /* Fächer: Deckblatt vorn, drei helle Innenseiten dahinter; beim Darüberfahren/Antippen klappt er weiter auf. */
                  <a href={w.link} target="_blank" rel="noopener noreferrer" className="group relative block h-60 overflow-hidden border-b border-[#13233F]/[0.08] bg-white" aria-label="Kompendium öffnen">
                    {[
                      { src: '/challenge/danke-k21.webp', ruhe: 'translate(76%,5%) rotate(14deg)', auf: 'translate(90%,4%) rotate(18deg)' },
                      { src: '/challenge/danke-k13.webp', ruhe: 'translate(50%,2%) rotate(9deg)', auf: 'translate(60%,1%) rotate(12deg)' },
                      { src: '/challenge/danke-k15.webp', ruhe: 'translate(23%,1%) rotate(4deg)', auf: 'translate(29%,0%) rotate(5deg)' },
                      { src: '/challenge/danke-k01.webp', ruhe: 'translate(-34%,2%) rotate(-5deg)', auf: 'translate(-44%,3%) rotate(-8deg)' },
                    ].map((b) => (
                      <span key={b.src} className="cc-faecher absolute left-1/2 top-[14px] -ml-[71px] block h-[200px] w-[141px] overflow-hidden rounded-[3px] shadow-[0_14px_26px_-12px_rgba(19,35,63,0.45)] ring-1 ring-[#13233F]/10 transition-transform duration-500 ease-out"
                        style={{ ['--ruhe' as string]: b.ruhe, ['--auf' as string]: b.auf } as React.CSSProperties}>
                        <img src={b.src} alt="" loading="eager" decoding="async" width={360} height={509} className="h-full w-full object-cover" />
                        {b.src.endsWith('k01.webp') && (
                          /* Eselsohr unten rechts: die Ecke ist umgeknickt, darunter blitzt eine helle Innenseite hervor. */
                          <span aria-hidden="true" className="absolute bottom-0 right-0 h-[30px] w-[30px] bg-[linear-gradient(to_top_left,#ffffff_50%,#E9ECF1_50%,#F7F8FA_100%)] shadow-[-3px_-3px_6px_-2px_rgba(19,35,63,0.35)] transition-all duration-500 group-hover:h-[44px] group-hover:w-[44px]" />
                        )}
                      </span>
                    ))}
                  </a>
                ) : (
                  <a href={w.link} {...(w.extern ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex h-60 items-center justify-center border-b border-[#13233F]/[0.08] bg-white p-4" tabIndex={-1} aria-hidden="true">
                    <img src={w.bild} alt="" loading="eager" decoding="async" className="max-h-full w-auto max-w-full object-contain drop-shadow-[0_14px_18px_rgba(19,35,63,0.28)]" />
                  </a>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className={`font-montserrat text-xs font-extrabold uppercase tracking-[0.2em] ${GOLD_TEXT}`}>{w.kicker}</p>
                  <h3 className="mt-2 font-montserrat text-xl font-extrabold">{w.titel}</h3>
                  <p className="mt-2 flex-1 font-inter text-[15px] leading-relaxed text-[#13233F]/80">{w.text}</p>
                  <a href={w.link} {...(w.extern ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`mt-5 inline-flex items-center justify-center rounded-full px-7 py-3.5 font-montserrat text-sm font-bold ${w.gold ? `text-[#13233F] ${GOLD}` : 'bg-[#13233F] text-white'}`}>{w.knopf} →</a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Claudias Text (22.11.2026 17:43). */}
      <section className="bg-white py-14 sm:py-20" aria-labelledby="ziel-titel">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Kicker text="Starte 2027 glasklar" mitte />
          <h2 id="ziel-titel" className="mt-5 font-montserrat text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Was macht dich 2027
            <span className="block text-[#A8894A]">unverwechselbar?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl font-inter text-lg leading-relaxed text-[#13233F]/85 sm:text-xl">Und wie gewinnst du das Vertrauen deiner potenziellen Kunden? Perfektion ist klickbar. Persönlichkeit weckt Vertrauen. Heb dich aus der Masse der Angebote heraus: authentisch, echt, vertrauenswürdig.</p>
          <p className="mx-auto mt-8 max-w-2xl font-cormorant text-2xl italic sm:text-3xl" style={SERIF}>„Weil du dir selbst vertraust, vertrauen dir auch deine Kunden.“</p>
          <p className={`mt-2 font-montserrat text-sm font-bold ${GOLD_TEXT}`}>Claudia</p>
        </div>
      </section>

      {/* Die sieben Tage mit der DNA-Welle wie auf /challenge (Claudia, 22.11.2026 18:39). */}
      <section className="bg-[#F5F5F7] py-14 sm:py-16" aria-labelledby="tage-titel">
        <div className="mx-auto max-w-5xl px-6">
          <Kicker text="Dein Wegweiser" />
          <h2 id="tage-titel" className="mt-4 font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Sieben Tage – sieben Schritte.</h2>
          <p className="mt-3 max-w-2xl font-inter text-[15px] leading-relaxed text-[#13233F]/80">Jeden Morgen um 5 Uhr öffnet sich im Mitgliederbereich eine neue Tür: dein Audio-Impuls und dein Workbook.</p>
          <div className="mt-8 grid grid-cols-[64px_minmax(0,1fr)] items-start gap-3 sm:gap-6 md:grid-cols-[140px_minmax(0,1fr)]">
            <div className="md:hidden"><Helix aktiv={aktiv} ys={sprossen.ys} hoehe={sprossen.h} immer breite={64} /></div>
            <div className="hidden md:block"><Helix aktiv={aktiv} ys={sprossen.ys} hoehe={sprossen.h} /></div>
            <ol ref={tageRef} className="grid list-none content-start gap-3 p-0">
              {TAGE.map((t, i) => (
                <li key={t.titel} data-tag={i} className={`${KACHEL} flex items-start gap-3 px-4 py-4 transition-[border-color,box-shadow] duration-500 sm:gap-5 sm:px-6 ${i === aktiv ? 'border-[#C9A961] shadow-[0_14px_34px_-18px_rgba(201,169,97,0.75)]' : ''}`}>
                  <img src={`/icons/${t.icon}.webp`} alt="" width={256} height={256} loading="lazy" decoding="async" className="mt-0.5 h-10 w-10 flex-none sm:h-12 sm:w-12" />
                  <div className="min-w-0">
                    <p className="font-montserrat text-xs font-extrabold uppercase tracking-[0.12em] text-[#13233F]/65">
                      Tag {i + 1} · {t.datum}
                      {t.live && <span className="ml-1 text-[#FF7A00]">· 18:18 Uhr live</span>}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-2 font-montserrat text-lg font-extrabold leading-snug">
                      {t.titel}
                      {t.feedback && <span className={`rounded-md px-2 py-1 font-montserrat text-[10px] font-black uppercase tracking-[0.14em] text-[#13233F] ${GOLD}`}>Feedback</span>}
                    </p>
                    <p className="mt-0.5 font-inter text-[15px] text-[#13233F]/75">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-10 grid items-center gap-6 sm:grid-cols-[220px_minmax(0,1fr)]">
            <img src="/challenge/sieben-workbooks.webp" alt="Die sieben Workbooks der Challenge" width={600} height={400} loading="lazy" decoding="async" className="mx-auto w-56 sm:w-full" />
            <div className="min-w-0">
              <p className="font-montserrat text-lg font-extrabold">Sieben Workbooks, sieben Audios.</p>
              <p className="mt-1 font-inter text-[15px] leading-relaxed text-[#13233F]/80">Für jeden Tag ein Workbook und ein Audio-Impuls von Claudia, im Mitgliederbereich und auf Wunsch in deiner Gruppe.</p>
              <a href={MITGLIEDER} className="mt-4 inline-flex items-center font-montserrat text-sm font-bold underline decoration-[#C9A961] decoration-2 underline-offset-4">Zum Mitgliederbereich →</a>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-6 pb-20">
        {/* VIP-Fassung der Challenge (Claudia, 22.11.2026). Kein "einmaliges Angebot", kein "statt 97 €". */}
        <section aria-labelledby="plus-titel" className="mt-16">
          <div className="rounded-[22px] border-2 border-[#C9A961] bg-white p-7 shadow-[0_24px_60px_-34px_rgba(19,35,63,0.45)] sm:p-10">
            <p className={`inline-flex items-center gap-2 rounded-full border border-[#C9A961] px-3 py-1 font-montserrat text-[11px] font-extrabold uppercase tracking-[0.18em] ${GOLD_TEXT}`}>Für dich allein</p>
            <div className="mt-5 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <h2 id="plus-titel" className="font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">
                  Die Challenge als VIP:
                  <span className={`block ${GOLD_TEXT}`}>Unverwechselbar PLUS</span>
                </h2>
                <p className="mt-3 font-inter text-[15px] leading-relaxed text-[#13233F]/80">Du willst die Challenge für dich allein durchgehen und dir alle Inhalte sichern? Dann ist das dein Weg: ohne Gruppe, ohne festen Termin, in deinem Tempo.</p>
                <ul className="mt-5 grid gap-2.5">
                  {PLUS_INHALT.map((z) => (
                    <li key={z} className="flex items-start gap-3 font-inter text-[15px] text-[#13233F]/90">
                      <span aria-hidden className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#C9A961] text-[12px] font-black text-white">✓</span>
                      {z}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[16px] bg-[#F5F5F7] p-6 text-center">
                <p className="font-inter text-xs uppercase tracking-[0.16em] text-[#13233F]/60">VIP-Zugang</p>
                <p className="mt-1 font-montserrat text-5xl font-extrabold">47 €</p>
                <a href={PLUS_LINK} target="_blank" rel="noopener noreferrer" className={`mt-5 inline-flex w-full items-center justify-center rounded-full px-7 py-4 font-montserrat text-sm font-extrabold text-[#13233F] ${GOLD}`}>VIP-Zugang sichern →</a>
                <p className="mt-3 font-inter text-xs text-[#13233F]/60">Sichere Zahlung über Stripe · danach geht es direkt weiter</p>
              </div>
            </div>
          </div>
        </section>

        {/* Masterclass als zweites Fenster (Claudia, 22.11.2026). Daten aus masterclassDaten. */}
        <section aria-labelledby="mc-titel" className="mt-8">
          <div className="grid gap-6 rounded-[22px] bg-[#F5F5F7] p-7 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className={`font-montserrat text-[11px] font-extrabold uppercase tracking-[0.2em] ${GOLD_TEXT}`}>Für alle, die gleich umsetzen wollen</p>
              <h2 id="mc-titel" className="mt-3 font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Masterclass UNVERWECHSELBAR<span className={`block ${GOLD_TEXT}`}>4 Wochen intensiv</span></h2>
              <p className="mt-3 font-inter text-[15px] leading-relaxed text-[#13233F]/80">Du weißt schon jetzt, dass du nicht nur ausprobieren willst, sondern dranbleiben. In der Masterclass gehst du die sieben Schritte in der Tiefe, live mit Claudia, mit Feedback auf deine Videos.</p>
            </div>
            <div className="rounded-[16px] bg-white p-6">
              <p className="font-montserrat text-xs font-extrabold uppercase tracking-[0.16em] text-[#13233F]/60">Start</p>
              <p className="mt-1 font-montserrat text-xl font-extrabold">{START2_LABEL}</p>
              <p className="mt-2 font-inter text-sm text-[#13233F]/75">4 Live-Termine, donnerstags<br />{FRUEH} oder {ABEND}</p>
              <a href="/masterclass" className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#13233F] px-7 py-3.5 font-montserrat text-sm font-bold text-white">Masterclass ansehen →</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
