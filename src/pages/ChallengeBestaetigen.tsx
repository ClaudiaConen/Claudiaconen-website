import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

/**
 * Bestätigungsseite nach dem Eintragen ins Challenge-Formular (Double-Opt-in, Claudia 22.11.2026).
 * Erscheint SOFORT nach dem Absenden – die Teilnehmerin bekommt dann eine E-Mail und muss erst den
 * Link darin klicken. Danach landet sie auf /challenge/danke.
 * Optik am 03.12.2026 an die neue Danke-Seite angeglichen (Claudia: "Bitte passe die optisch an"):
 * hell, Claudias helles Foto, Schritte auf Dunkelblau mit Goldschimmer, keine Emojis. Texte und Ablauf unverändert.
 * Hier stehen keine privaten Links (Zoom/Gruppen), aber die Seite soll nicht in die Suche – deshalb noindex.
 */

const GOLD = 'bg-[linear-gradient(135deg,#C9A961,#F7E7CE_48%,#D4AF37)]';
const SERIF = { fontFamily: "'Cormorant Garamond', Georgia, serif" };

/** Die drei Schritte aus Claudias Text – fetter Kopf + optionaler Zusatz. */
const SCHRITTE: { kopf: string; text?: string }[] = [
  { kopf: 'Öffne dein E-Mail-Postfach.' },
  { kopf: 'Such die Mail von Claudia Conen', text: 'mit dem Betreff „Ein Klick noch: Bestätige deine Anmeldung zur Video-Challenge“.' },
  { kopf: 'Klick in der Mail auf „Ja, ich bin dabei“ – fertig!', text: 'Danach landest du automatisch auf der Dankeseite mit allen Infos (Mitgliederbereich, WhatsApp-Gruppe & Co.).' },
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
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 md:grid-cols-[minmax(0,1fr)_220px] md:gap-14">
          <div className="min-w-0">
            <span aria-hidden="true" className={`block h-[3px] w-16 rounded-full ${GOLD}`} />
            <p className="mt-5 flex items-center gap-3 font-montserrat text-xs font-extrabold uppercase tracking-[0.22em] sm:text-sm">
              <span aria-hidden="true" className={`grid h-9 w-9 place-items-center rounded-full ${GOLD}`}>
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="#13233F" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              </span>
              Fast geschafft
            </p>
            <h1 className="mt-4 font-montserrat text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Nur noch ein Klick.
              <span className="block text-[#A8894A]">Dann bist du dabei.</span>
            </h1>
            <p className="mt-6 max-w-xl font-inter text-lg leading-relaxed text-[#13233F]/85">
              Wir haben dir gerade eine E-Mail geschickt. Darin ist ein Bestätigungs-Knopf. Erst wenn du darauf klickst, bist du wirklich angemeldet <span className="text-[#13233F]/65">(so sind wir sicher, dass die Adresse wirklich dir gehört)</span>.
            </p>
          </div>
          <figure className="mx-auto hidden w-full max-w-[220px] overflow-hidden rounded-[16px] shadow-[0_24px_50px_-28px_rgba(19,35,63,0.6)] md:block">
            <img src="/a27/p/masterclass/claudia-blazer.webp" alt="Claudia Conen im hellen Blazer, lächelnd" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
          </figure>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#13233F] py-14 sm:py-16" aria-labelledby="so-gehts">
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[min(900px,120%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.45),rgba(201,169,97,0.18)_55%,transparent)] blur-2xl" />
        <div className="relative mx-auto max-w-2xl px-6">
          <div className="rounded-[18px] bg-white p-7 shadow-[0_0_70px_-8px_rgba(212,175,55,0.65)] sm:p-9">
            <h2 id="so-gehts" className="font-montserrat text-xs font-extrabold uppercase tracking-[0.2em] text-[#A8894A]">So geht’s</h2>
            <ol className="mt-5 grid list-none gap-5 p-0">
              {SCHRITTE.map((s, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span aria-hidden className={`mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-full font-montserrat text-sm font-black text-[#13233F] ${GOLD}`}>{i + 1}</span>
                  <p className="font-inter text-[15px] leading-relaxed text-[#13233F]/80 sm:text-base">
                    <span className="font-montserrat font-extrabold text-[#13233F]">{s.kopf}</span>{s.text ? ' ' + s.text : ''}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-7 rounded-[12px] bg-[#F5F5F7] p-4 text-center font-inter text-sm leading-relaxed text-[#13233F]/80">
              <b className="font-montserrat font-extrabold text-[#13233F]">Keine Mail bekommen?</b> Schau bitte auch im Spam- oder Werbung-Ordner nach. Manchmal dauert es ein, zwei Minuten.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 text-center sm:py-16">
        <p className="mx-auto max-w-2xl px-6 font-cormorant text-2xl italic sm:text-3xl" style={SERIF}>
          Die Challenge startet am Montag, 18. Januar 2027, um <b className="font-semibold not-italic text-[#A8894A]">18:18 Uhr</b>. Wir freuen uns auf dich.
        </p>
        <p className="mt-2 font-montserrat text-sm font-bold text-[#A8894A]">Claudia</p>
      </section>

      <Footer />
    </div>
  );
}
