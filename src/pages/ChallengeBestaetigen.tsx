import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import LoginHinweis from '../components/ChallengeLoginHinweis';

/**
 * Bestätigungsseite nach dem Eintragen ins Challenge-Formular (Double-Opt-in, Claudia 22.11.2026).
 * Erscheint SOFORT nach dem Absenden – die Teilnehmerin bekommt dann eine E-Mail und muss erst den
 * Link darin klicken. Danach landet sie auf /challenge/danke.
 * Texte seit 11.12.2026 wörtlich aus Claudias Fassung v6 „Challenge-Anmeldung: Texte für alle Stellen“ (Station 1).
 * Bewusst OHNE Datum: Die Live-Termine stehen auf der Startseite im Mitgliederbereich, der nächste Start kommt per E-Mail.
 * So muss nach einer Runde hier nichts geändert werden. Das Geschenk-Emoji ist Claudias Wunsch (v6, Hinweis oben).
 * Hier stehen keine privaten Links (Zoom/Gruppen), aber die Seite soll nicht in die Suche – deshalb noindex.
 */

const GOLD = 'bg-[linear-gradient(135deg,#C9A961,#F7E7CE_48%,#D4AF37)]';

/** „Das kannst du entdecken:“ – Claudias Liste (v6), erste Zeile mit Geschenk-Emoji, danach Pfeile. */
const ENTDECKEN: { zeichen: string; text: string }[] = [
  { zeichen: '🎁', text: 'das Speaker-Kompendium, dein Weihnachtsgeschenk' },
  { zeichen: '→', text: '7 Workbooks voller Übungen für deinen Auftritt' },
  { zeichen: '→', text: 'jeden Tag ein persönlicher Audio-Impuls von Claudia' },
  { zeichen: '→', text: 'Anleitungen für deine gewinnbringende Wirkungskraft: vor der Kamera, auf der Bühne, im Kundengespräch' },
];

export default function ChallengeBestaetigen() {
  return (
    <div className="cc-2027 min-h-screen bg-white text-[#13233F]">
      <SEO
        title="Fast geschafft – bitte bestätige deine E-Mail"
        description="Nur noch ein Klick: Bestätige deine Anmeldung zur kostenfreien 7-Tage-Challenge in deinem Postfach."
        path="/challenge/bestaetigen"
        noindex
      />
      <Navigation hell nurAnfragen />

      <header className="bg-white pt-32 pb-12 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-5xl px-6">
          <LoginHinweis />
          <div className="mt-10 grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_220px] md:gap-14">
            <div className="min-w-0">
              <span aria-hidden="true" className={`block h-[3px] w-16 rounded-full ${GOLD}`} />
              <h1 className="mt-5 font-montserrat text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                Nutze die Gelegenheit.
              </h1>
              <p className="mt-6 max-w-xl font-inter text-lg leading-relaxed text-[#13233F]/85">
                Schnapp dir dein Geschenk und wertvolles Wissen, um dich auf 2027 vorzubereiten. Kostenfrei.
              </p>
            </div>
            <figure className="mx-auto hidden w-full max-w-[220px] overflow-hidden rounded-[16px] shadow-[0_24px_50px_-28px_rgba(19,35,63,0.6)] md:block">
              <img src="/a27/p/masterclass/claudia-blazer.webp" alt="Claudia Conen im hellen Blazer, lächelnd" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
            </figure>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#13233F] py-14 sm:py-16" aria-labelledby="entdecken">
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[min(900px,120%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.45),rgba(201,169,97,0.18)_55%,transparent)] blur-2xl" />
        <div className="relative mx-auto max-w-2xl px-6">
          <div className="rounded-[18px] bg-white p-7 shadow-[0_0_70px_-8px_rgba(212,175,55,0.65)] sm:p-9">
            <h2 id="entdecken" className="font-montserrat text-lg font-extrabold text-[#13233F]">Das kannst du entdecken:</h2>
            <ul className="mt-5 grid list-none gap-4 p-0">
              {ENTDECKEN.map((z) => (
                <li key={z.text} className="flex items-start gap-3">
                  <span aria-hidden="true" className={`mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full font-montserrat text-sm font-black text-[#13233F] ${GOLD}`}>{z.zeichen}</span>
                  <p className="font-inter text-[15px] leading-relaxed text-[#13233F]/85 sm:text-base">{z.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-[12px] bg-[#F5F5F7] p-5 text-center">
              <p className="font-montserrat text-base font-extrabold text-[#13233F]">Nur noch ein Klick trennt dich davon:</p>
              <p className="mt-1 font-inter text-[15px] leading-relaxed text-[#13233F]/85">Schau in dein Postfach und bestätige deine Adresse.</p>
              <p className="mt-1 font-inter text-sm leading-relaxed text-[#13233F]/65">(Keine Mail da? Schau im Spam-Ordner nach.)</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
