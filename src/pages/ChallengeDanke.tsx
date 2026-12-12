import type React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import LoginHinweis from '../components/ChallengeLoginHinweis';
import { START2_LABEL, FRUEH, ABEND } from '../data/masterclassDaten';

/**
 * Danke-Seite nach dem Bestätigen (Klick in der Double-Opt-in-Mail) – im Stil der Challenge-Seite (Claudia, 22.11.2026).
 * Seit 11.12.2026 oben wörtlich Claudias Fassung v6 „Challenge-Anmeldung: Texte für alle Stellen“ (Station 3), bewusst OHNE
 * Datum: Die Live-Termine (und der Zoom-Link) stehen auf der Startseite im Mitgliederbereich, der nächste Start kommt per E-Mail.
 * Entfallen sind deshalb die Termine der alten Runde, die Zoom-Kalenderblätter, die Gruppen-Kacheln und die Tagesliste mit Daten
 * (v6 verrät in der Dankesmail bewusst nur Tag 1, 4 und 7). Geschenk, Buch, VIP und Masterclass stehen unverändert darunter.
 */
const MITGLIEDER = 'https://community.claudiaconen.com/community/s/challenge-tage';
const GOLD = 'bg-[linear-gradient(135deg,#C9A961,#F7E7CE_48%,#D4AF37)]';
const GOLD_TEXT = 'text-[#A8894A]';
const SERIF = { fontFamily: "'Cormorant Garamond', Georgia, serif" };
/** Tripwire „Unverwechselbar PLUS" (47 €) – Stripe Payment-Link (Claudia, 09.11.2026). */
const PLUS_LINK = 'https://buy.stripe.com/dRmcN57E4bSU1jO7rq3oA04';
const PLUS_INHALT = [
  '3 Monate exklusiver Zugang zu den wertvollen Challenge-Inhalten',
  '7 Workbooks und 7 Audios',
  '3 persönliche Feedbacks von Claudia',
  '3 Monate kostenfreie Mitgliedschaft in der Community',
];

function Kicker({ text, mitte }: { text: string; mitte?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-montserrat text-xs font-extrabold uppercase tracking-[0.22em] text-[#13233F] ${mitte ? 'justify-center' : ''}`}>
      <span aria-hidden="true" className={`h-[3px] w-7 rounded-full ${GOLD}`} />
      {text}
    </p>
  );
}

export default function ChallengeDanke() {
  return (
    <div className="cc-2027 min-h-screen bg-white text-[#13233F]">
      <SEO title="Du bist dabei" description="Dein Start in die 7-Tage-Challenge UNVERWECHSELBAR." path="/challenge/danke" noindex />
      <style>{'.cc-faecher{transform:var(--ruhe)}.group:hover .cc-faecher,.group:focus-visible .cc-faecher{transform:var(--auf)}@media (prefers-reduced-motion:reduce){.cc-faecher{transition:none}}'}</style>
      <Navigation hell nurAnfragen />

      {/* Kopf: Claudias Station 3 aus v6 (11.12.2026), Wortlaut unverändert. */}
      <header className="bg-white pt-32 pb-14 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-5xl px-6">
          <LoginHinweis />
          <div className="mt-10 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_230px] md:gap-14">
            <div className="min-w-0">
              <span aria-hidden="true" className={`block h-[3px] w-16 rounded-full ${GOLD}`} />
              <h1 className="mt-5 font-montserrat text-[2.5rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl">
                Schön, dass du dabei bist.
              </h1>
              <p className="mt-5 max-w-xl font-inter text-lg leading-relaxed text-[#13233F]/85">
                Deine Mail mit allen Zugängen ist unterwegs. Dein Kompendium liegt schon in deinem Mitgliederbereich.
              </p>
              <p className="mt-6 max-w-xl font-montserrat text-xl font-extrabold leading-snug text-[#13233F]">Fang gleich an, mit einem einzigen Satz.</p>
            </div>
            <figure className="mx-auto hidden w-full max-w-[230px] overflow-hidden rounded-[16px] shadow-[0_24px_50px_-28px_rgba(19,35,63,0.6)] md:block">
              <img src="/a27/p/masterclass/claudia-blazer.webp" alt="Claudia Conen im hellen Blazer, lächelnd" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
            </figure>
          </div>

          {/* Der Handgriff für heute (v6) – als goldgerahmte Karte, damit er sofort ins Auge fällt. */}
          <section aria-label="Der Handgriff für heute" className="mt-10 rounded-[16px] border-2 border-[#C9A961] bg-white p-6 shadow-[0_18px_40px_-22px_rgba(201,169,97,0.8)] sm:p-8">
            <p className="font-inter text-[17px] leading-relaxed text-[#13233F]/85">
              <b className="font-montserrat font-extrabold text-[#13233F]">Der Handgriff für heute:</b> Schreib auf, was du antwortest, wenn dich jemand fragt: „Und was machst du?“ Lies ihn morgen laut. Hörst du dich darin?
            </p>
            <p className="mt-4 font-inter text-[17px] leading-relaxed text-[#13233F]/85">Das ist Tag 1 der Challenge: deine Kernbotschaft. Sechs weitere Tage warten auf dich.</p>
            <a href={MITGLIEDER} className={`mt-6 inline-flex items-center justify-center rounded-full px-7 py-3.5 font-montserrat text-sm font-bold text-[#13233F] ${GOLD}`}>Zu meinem Mitgliederbereich</a>
          </section>
        </div>
      </header>

      {/* Weg 2 und 3 nach den Zugangsdaten (Claudia, 03.12.2026 20:27). */}
      <section id="bonus" className="scroll-mt-24 bg-white py-14 sm:py-16" aria-label="Dein Geschenk und deine Möglichkeit">
        <div className="mx-auto max-w-6xl px-6">
          <Kicker text="Dein Bonus" />
          <h2 className="mt-4 font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Dein Geschenk und deine Möglichkeit.</h2>
          <ol className="mt-8 grid list-none gap-5 p-0 md:grid-cols-2" aria-label="Geschenk und Buch">
            {[
              { nr: 2, kicker: 'Dein Geschenk', titel: 'Dein Speaker-Kompendium', text: '34 Seiten zum Blättern und als PDF zum Herunterladen. Für deine nächste Rede, deinen nächsten Auftritt.', bild: '/challenge/danke-k01.webp', alt: 'Deckblatt des Speaker-Kompendiums', link: '/kompendium/', knopf: 'Kompendium öffnen', extern: true, gold: false },
              { nr: 3, kicker: 'Deine Möglichkeit', titel: 'Dein Weg zum Autor', text: 'Dein Kapitel im Gemeinschaftsbuch „Nicht wegklickbar.“, veröffentlicht 2027. Schau ins Buch und trag dich auf die Warteliste ein.', bild: '/challenge/danke-buch.webp', alt: 'Das Buch Nicht wegklickbar. Die Unverwechselbaren', link: 'https://claude.ai/artifact/EyyWkG8diF2ixuvQFELkJD', knopf: 'Zum Buch', extern: true, gold: false },
            ].map((w) => (
              <li key={w.nr} className={`flex flex-col overflow-hidden rounded-[16px] border bg-white ${w.gold ? 'border-2 border-[#C9A961] shadow-[0_18px_40px_-20px_rgba(201,169,97,0.8)]' : 'border-[#13233F]/[0.13] shadow-[0_18px_40px_-28px_rgba(19,35,63,0.45)]'}`}>
                {w.nr === 2 ? (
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