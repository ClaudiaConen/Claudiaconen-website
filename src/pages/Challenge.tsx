import { useEffect, useRef, useState } from 'react';
import LogoBand from '../components/LogoBand';
import StimmenSchieber from '../components/StimmenSchieber';
import { SCHIEBER_STIMMEN } from '../data/stimmenSchieber';
import { CHALLENGE_STIMMEN } from '../data/challengeStimmen';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import Brotkrumen from '../components/Brotkrumen';
import Stimmwelle from '../components/Stimmwelle';
import ChallengeAnmeldung from '../components/ChallengeAnmeldung';
import { TAGE, UEBUNGSSATZ, type Tag } from '../data/challengeTage';
import Helix from '../components/Helix';

/**
 * Die Challenge-Seite - EINE Seite aus zwei (Claudia, 22.09.2026 11:00 UTC: "jetzt hast du von beiden
 * Seiten das Beste bekommen ... mach aus beiden Seiten jetzt das ... das Buch natuerlich mit drin lassen").
 * Vorgaenger: die Flyer-Seite /unverwechselbar-du (Nacht 22.09., aus dem Event-Flyer "UNVERWECHSELBAR DU")
 * und die kurze /challenge (Vormittag 22.09.). /unverwechselbar-du leitet per 301 hierher.
 *
 * Reihenfolge (Stand 22.09.2026 13:30 UTC): Kopf (kurz) -> Punkte hell -> Anmeldung -> Sieben Schritte (oeffnen je an
 * ihrem Tag, Finale volle Breite) -> So laeuft es ab (acht Schritte) -> Wegweiser -> Hand aufs Herz -> KI und du ->
 * Werkzeugkasten (Klapp-Kacheln) + Workbook -> Zwei Wege -> Fuer wen (hell) -> Warum ich -> Schluss -> Netzwerk (letzter).
 * Aeltere Notiz: Kopf mit Foto-Reihen -> Sieben Schritte -> So laeuft es + die sieben Tage (oeffnen erst an
 * ihrem Tag) + Anmeldung -> Hand aufs Herz (zehn Saetze) -> KI und du -> Selbst-Check -> Werkzeugkasten +
 * Workbook -> Geschenk, Rederaum, Online-Buehne -> Fuer wen -> Warum ich -> Netzwerk Mittelstand -> Schluss.
 *
 * Regeln, die hier gelten: kein Preis, den Claudia nicht genannt hat; keine Hirnforschungs-Zahlen; ihre
 * Geschichte nie direkt vor einem Angebot; "Rederaum" ist ihr Wort fuer das Kaffee-Gespraech 1:1 (Kalender
 * /buchen/erstgespraech); Gabi nur beim Netzwerk-Block; kein Weg in die WhatsApp-Gruppe ohne Eintrag.
 */

const PFAD = '/challenge';


/** Zehn Saetze zum Ankreuzen - Claudias Wunsch vom 22.09.2026, 10:50 UTC: statt der ChatGPT-Liste vom Flyer
 *  Fragen zur Kommunikation im KI-Zeitalter (Pausen, Selbstsicherheit, Perfektion), "wie ein Rhetorik-Profi
 *  sie stellen wuerde". Eigene Formulierungen, keine Zitate. Die letzten zwei sind die persoenlichen. */







const GOLD = 'bg-[linear-gradient(135deg,#C9A961,#F7E7CE_48%,#D4AF37)]';
const KACHEL = 'cc-glanz-kachel rounded-[10px] border border-[#13233F]/[0.13] transition-[border-color,box-shadow] duration-200 hover:border-[#C9A961] hover:shadow-[0_18px_40px_-20px_rgba(19,35,63,0.35)]';
/** Plakette wie in der Wochen-Grafik: nur an Tag 2 und 6 (Claudia, 22.10.2026 05:45 UTC: "dass die Leute nicht denken,
 *  sie bekommen jeden Tag ein Feedback"). */
function FeedbackPlakette() {
  return <span className={`flex-none rounded-md px-2.5 py-1.5 font-montserrat text-[10px] font-black uppercase tracking-[0.16em] text-midnight-blue ${GOLD}`}>Wirkungscheck</span>;
}
/** Claudias Idee vom 22.09.2026, 02:13 UTC: vom Event per QR in eine Video-Challenge - sieben Tage,
 *  sieben Schritte, 60 Sekunden am Tag. Kanal: ihre WhatsApp-Gruppe "Video-Challenge" (Einladungslink
 *  von ihr am 22.09.2026, 02:20 UTC). Aendert sie den Link, hier tauschen. */
/** Workbook "Entdecke deine Stimmwirkung" (Brainself-Buchauszug), korrigierte Fassung vom 22.09.2026
 *  (Aufgabe 18: keine Millisekunden-Zahl, kein "Opfer", 37 Jahre, Nachtblau). Blaettern: WorkbookBlaettern.tsx. */






/** Der Durchgang (Claudia, 02.12.2026 13:54 und 14:32): Tag 1-7 am Stueck, Mo 07.12. bis So 13.12.2026.
 *  Live im Zoom (7:30 oder 18:18 Uhr): Auftakt Mo 07.12. und Abschluss Mo 14.12. - KEIN Sonntags-Abschluss.
 *  Nach dem Ende bleiben alle Tage lesbar, die Zeile im Kopf sagt, dass der Durchgang vorbei ist.
 *  Naechster Durchgang: START und ENDE hier aendern. */
/** Zahl der Eingetragenen, von Claudia genannt - bis zum Start nachtragen. */
const EINGETRAGEN = 0;
const START = new Date(2026, 11, 7); // Montag, 07.12.2026, lokale Zeit
const ENDE = new Date(2026, 11, 14); // Montag, 14.12.2026 Live-Abschluss (Claudia 02.12.2026 14:32)
const VORBEREITUNG_TAG1 = false; // Streifen bleiben vor dem Start zu - die Aufwachuebung steht als 'Tipp am Morgen' davor (22.09.2026 11:24 UTC)

/** Freischaltdatum je Tag (0-basiert): Tag n = START + n Tage, am Stueck. */
function freischaltung(heute: Date, tag: number): Date {
  const start = new Date(heute); start.setHours(0, 0, 0, 0);
  const d = new Date(START);
  let offen = tag;
  while (offen > 0) {
    d.setDate(d.getDate() + 1);
    offen -= 1; // 7 Tage am Stück, Mo 7. bis So 13.12. (Claudia 02.12.2026 13:54)
  }
  if (start < START && tag === 0 && VORBEREITUNG_TAG1) return new Date(0);
  return d;
}

/** Die Zeile im Kopf - je nachdem, ob der Durchgang bevorsteht, laeuft oder vorbei ist. Live-Termine
 *  (Claudia, 22.11./25.11.2026): Live-Tage Mo 07.12., Mi 09.12., Mo 14.12., je 18:18 Uhr oder morgens 7:30 Uhr (gleicher Inhalt). */
function standZeile(heute: Date): string {
  const h = new Date(heute); h.setHours(0, 0, 0, 0);
  if (h < START) return 'Start: Montag, 7. Dezember 2026 · Du wählst: 7:30 Uhr morgens oder 18:18 Uhr abends · live im Zoom';
  if (h <= ENDE) {
    // Werktage von START bis heute zaehlen (Samstag + Sonntag sind frei).
    const tag = Math.round((h.getTime() - START.getTime()) / 86400000) + 1;
    if (tag > 7) return 'Heute ist der Live-Abschluss – 7:30 oder 18:18 Uhr im Zoom';
    return `Die Challenge läuft – heute ist Tag ${tag} von 7`;
  }
  return 'Der Durchgang vom 7. Dezember ist beendet – trag dich ein, du erfährst als Erste, wann es wieder losgeht';
}
const KURZ = new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });



/** Die Programm-Kacheln sind die sieben Tage (Claudias Briefing) - eine Liste, ein Inhalt. */



/** Nach Claudias Diktat vom 24.10.2026 09:32 UTC. */
// Auf vier Punkte gekuerzt, nur aus Claudias Diktat vom 24.10.2026 09:32 zusammengezogen (Vorschlag 24.10.2026 23:20);
// die 30-Minuten-Zeile entfaellt, weil oben jetzt "Du entscheidest: eine Minute oder 30 Minuten" steht.
/** Relaunch 02.12.2026 (Claudias Projekt-Auftrag): Fakten-Kacheln, Treppen-Texte, Fragen. */
const FAKTEN: [string, string, string][] = [
  ['Zeitaufwand', '7 Tage · 30 Min. pro Tag', 'inklusive 1-Minuten-Handyvideo'],
  ['Begleitung', 'Audio-Impuls + Workbook', 'jeden Tag, in einer geschützten Gruppe'],
  ['Highlight', 'Persönlicher Wirkungscheck', 'von Claudia an Tag 2 und Tag 6'],
  ['Investition', '0 €', '100 % Praxis, kein Verkaufsdruck'],
];
const STUFEN: [string, string][] = [
  ['Deine Kernbotschaft', 'Sag in einem klaren Satz, wofür du stehst – damit deine Wunschkunden sofort spüren: „Hier bin ich richtig.“'],
  ['Die Zielgruppenbrille', 'Hör auf, deine Leistung nur zu erklären. Sprich so, dass dein Gegenüber sich verstanden fühlt – mit persönlichem Wirkungscheck von Claudia.'],
  ['Raus aus der Kamera-Scheu', 'Körper, Stand und Atem – wie du Lampenfieber in echte Präsenz verwandelst.'],
  ['Deine Umsatzstimme', 'Wie du mit Betonung und bewussten Pausen dafür sorgst, dass man dir bis zum letzten Wort zuhört.'],
  ['Storytelling, das verbindet', 'Wie du echte Geschichten erzählst, die im Kopf und im Herzen bleiben – ganz ohne Verkaufs-Floskeln.'],
  ['Klarheit & Einladung', 'Wie aus interessierten Zuschauern echte Kundenanfragen werden – mit persönlichem Wirkungscheck von Claudia.'],
  ['Dein unverwechselbarer Auftritt', 'Dein fertiger Pitch für Kamera, Bühne und jedes Kundengespräch – plus gemeinsamer Live-Abschluss.'],
];
const FRAGEN: [string, string][] = [
  ['Muss ich schon Kamera-Erfahrung oder Technik-Equipment haben?', 'Nein. Dein Smartphone und ein ruhiger Platz reichen völlig aus.'],
  ['Muss ich meine Videos auf Social Media veröffentlichen?', 'Nein. Alles findet in einem geschützten Raum statt. Du entscheidest allein, wann du nach außen gehst.'],
  ['Warum ist die Challenge kostenfrei?', 'Weil ich möchte, dass du erlebst, wie viel Wirkungskraft bereits in dir steckt. Wenn du nach den 7 Tagen tiefer einsteigen möchtest, zeige ich dir gerne, wie wir weiter zusammenarbeiten können – ganz ohne Druck.'],
];

const FUER = [
  'dein Wissen präsentieren und dich von der Masse abheben möchtest – mit Persönlichkeit, die Vertrauen schafft',
  'bereit bist, jeden Tag ein kurzes Video aufzunehmen – für mehr Vertrauen bei Interessenten und Kunden',
  'aktives Feedback möchtest statt Applaus',
  'respektvoll und achtsam kommunizierst und die Regeln achtest: Werbung nur am Abschluss und am Netzwerk-Tag',
]
const NICHT_FUER = [
  'eine perfekte Aufnahme willst statt einer echten',
  'Tipps sammeln, aber nichts ausprobieren möchtest',
  'erst eine Bühne brauchst, bevor du übst',
  'erwartest, dass die KI das Sprechen für dich übernimmt',
];



/** Unter den Tagen: kein direkter Weg in die Gruppe, nur zurueck zum Eintragen (Claudia, 22.09.2026). */
/** Mobile Leiste "Kostenfrei dabei sein": erscheint nach dem Kopf, verschwindet, sobald das Formular im Bild ist.
 *  Der Weg zur Anmeldung ist so auf dem Handy nie weiter als ein Daumen entfernt. */
function MobilLeiste() {
  const [zeigen, setZeigen] = useState(false);
  useEffect(() => {
    const pruefen = () => {
      const form = document.getElementById('anmeldung');
      const r = form?.getBoundingClientRect();
      const formSichtbar = r ? r.top < window.innerHeight && r.bottom > 0 : false;
      setZeigen(window.scrollY > 650 && !formSichtbar);
    };
    pruefen();
    window.addEventListener('scroll', pruefen, { passive: true });
    window.addEventListener('resize', pruefen);
    return () => { window.removeEventListener('scroll', pruefen); window.removeEventListener('resize', pruefen); };
  }, []);
  return (
    <div aria-hidden={!zeigen} className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#C9A961]/50 bg-[#13233F] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden ${zeigen ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}>
      <a href="#anmelden" tabIndex={zeigen ? 0 : -1} className={`flex items-center justify-center rounded-full px-6 py-3.5 font-montserrat text-sm font-extrabold text-midnight-blue ${GOLD}`}>
        Kostenfrei dabei sein – Start 7. Dez. →
      </a>
    </div>
  );
}

/** Kopf-Video: erst nur das Startbild mit kleinem Abspielknopf in der Ecke (nie auf dem Gesicht, Claudias Regel),
 *  nach dem Tippen das Video mit Ton und Steuerung. So verdeckt keine Steuerleiste den Satz auf dem Startbild. */
function VideoKopf() {
  const [an, setAn] = useState(false);
  const cls = 'block aspect-[9/16] w-full rounded-[12px] border border-[#C9A961]/60 bg-[#13233F] object-cover shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]';
  if (an) {
    return (
      <video controls autoPlay playsInline width={540} height={960} poster="/challenge/video-claudia-poster.jpg" className={cls} aria-label="Video: Claudia Conen über die erste Emotion im Gespräch">
        <source src="/challenge/video-claudia-bruecke.mp4" type="video/mp4" />
      </video>
    );
  }
  return (
    <div>
      <button type="button" onClick={() => setAn(true)} className="group relative block w-full" aria-label="Video abspielen: Claudia Conen über die erste Emotion im Gespräch">
        <img src="/challenge/video-claudia-poster.jpg" alt="" width={540} height={960} className={cls} />
        {/* Ruhiges Abspielzeichen unten rechts, nie auf dem Gesicht. */}
        <span aria-hidden="true" className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-105"><span className="ml-1 inline-block h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-[#13233F]" /></span>
      </button>
      {/* Knopf unter dem Video (Claudias Liste 24.10.2026 22:58, Punkt 2), gleiche Bauart wie die Knoepfe links. */}
      <button type="button" onClick={() => setAn(true)} className="mt-4 inline-flex w-full items-center justify-center gap-2 font-montserrat text-sm font-bold text-pearl-white underline decoration-[#C9A961] decoration-2 underline-offset-4">
        <span aria-hidden="true" className="inline-block h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-[#F7F3EC]" /> Video abspielen
      </button>
    </div>
  );
}


/** Goldener Schluessel auf den Tages-Streifen (Claudia: "immer einen goldenen Schluessel mit drauf ... so Geheimnis"). */
function Schluessel() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" className="cc-puls flex-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]">
      <defs>
        <linearGradient id="cc-schluessel-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C9A961" /><stop offset=".48" stopColor="#F7E7CE" /><stop offset="1" stopColor="#C9A961" />
        </linearGradient>
      </defs>
      <path fill="url(#cc-schluessel-gold)" d="M14.5 2a7.5 7.5 0 0 0-7.2 9.6L2 16.9V22h5.1v-2.6h2.6v-2.6h2.6l1.3-1.3A7.5 7.5 0 1 0 14.5 2Zm2 4.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
    </svg>
  );
}

/** Der Inhalt eines Tages - in der Programm-Kachel (nach dem Eintrag) und im Tages-Streifen (an seinem Tag). */
function TagInhalt({ t }: { t: Tag }) {
  return (
    <div className="font-inter text-[15px] leading-relaxed text-midnight-blue">
      <p className="font-cormorant text-xl italic leading-snug sm:text-2xl">„{t.einstieg}"</p>
      <p className="mt-3">{t.inhalt}</p>
      <p className="mt-3"><b className="font-montserrat font-extrabold">Deine Aufgabe: </b>{t.aufgabe}</p>
      {t.zusatz && <p className="mt-2 text-midnight-blue/85">{t.zusatz}</p>}
      <p className="mt-3 border-l-4 border-[#C9A961] bg-pearl-white px-4 py-2 font-montserrat text-sm font-bold">Zum Warmwerden: „{UEBUNGSSATZ}"</p>
      <p className="mt-3"><b className="font-montserrat font-extrabold">Reflexion: </b>{t.reflexion}</p>
      <p className="mt-3 text-[14px] text-midnight-blue/85">Wenn du magst, teile deinen Versuch in der Gruppe. {t.feedback ? 'Heute bekommst du deinen persönlichen Wirkungscheck von mir' : 'Deinen persönlichen Wirkungscheck von mir gibt es an Tag 2 und Tag 6'} – und wir können miteinander und aneinander wachsen. Wer still mitübt, gehört genauso dazu.</p>
    </div>
  );
}

function Kicker({ text, hell }: { text: string; hell?: boolean }) {
  return (
    <p className={`flex items-center gap-3 font-montserrat text-xs font-extrabold uppercase tracking-[0.22em] ${hell ? 'text-midnight-blue' : 'text-[#C9A961]'}`}>
      <span aria-hidden="true" className={`cc-linie h-[3px] w-7 rounded-full ${GOLD}`} />
      {text}
    </p>
  );
}

/** Blendet einen Abschnitt beim Scrollen ein (Klassen cc-r / da in index.css). Ohne JavaScript
 *  oder mit "Bewegung reduzieren" ist alles sofort sichtbar. Ein Beobachter je Abschnitt, keine Bibliothek. */
function useEinblenden() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('da');
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          el.classList.add('da');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** welle: eine hauchzarte Stimmwelle im Hintergrund (Claudia, 22.09.2026: "sanfte Schallwellen, die man kaum sieht");
 *  gold: leise wandernde Goldflecken hinter Glas-Kacheln ("mit dem bewegten Gold dahinter"). Beide reines CSS. */
function Abschnitt({ id, className, style, label, welle, gold, children }: { id?: string; className: string; style?: React.CSSProperties; label: string; welle?: boolean; gold?: boolean; children: React.ReactNode }) {
  const ref = useEinblenden();
  return (
    <section ref={ref} id={id} className={`cc-r ${gold ? 'cc-goldnebel' : ''} ${welle ? 'relative overflow-hidden' : ''} ${className}`} style={style} aria-labelledby={label}>
      {welle && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-64 -translate-y-1/2 opacity-[0.16]">
          <Stimmwelle />
        </div>
      )}
      <div className="relative">{children}</div>
    </section>
  );
}

function Haken() {
  return <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 flex-none rotate-[-45deg] border-b-2 border-r-2 border-[#C9A961]" />;
}

export default function Challenge() {
  // Sprungmarke aus der Adresse (z. B. /challenge#anmelden vom Laufband der Startseite):
  // ScrollToTop springt bei jedem Seitenwechsel nach oben, deshalb hier nach dem Aufbau zum Ziel.
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    return () => window.clearTimeout(t);
  }, []);
  // Hintergrund-Video wie auf der Startseite: nur breit, ohne Bewegungs-/Datensparwunsch, erst nach dem Laden.
  const kopfRef = useRef<HTMLElement>(null);
  const [bgVideo, setBgVideo] = useState(false);
  const [bgLaeuft, setBgLaeuft] = useState(false);
  const [mitTon, setMitTon] = useState(false);
  const bgRef = useRef<HTMLVideoElement>(null);
  // Ton-Knopf (Auftrag 02.12.2026 13:48, Punkt 1): Sequenz auf Wunsch mit Stimme von vorn.
  const tonUmschalten = () => {
    if (!bgVideo) setBgVideo(true);
    const v = bgRef.current;
    const an = !mitTon;
    setMitTon(an);
    if (!v) return;
    v.muted = !an;
    if (an) { v.currentTime = 0; v.play().catch(() => {}); }
  };
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || nav.connection?.saveData) return;
    const los = () => setBgVideo(true);
    if (document.readyState === 'complete') { const id = window.setTimeout(los, 400); return () => window.clearTimeout(id); }
    window.addEventListener('load', los, { once: true });
    return () => window.removeEventListener('load', los);
  }, []);
  // Messe-Magnete tragen ?source=messe (bzw. utm_source=messe): leise Begrüßung im Kopf, Quelle bleibt für die Sitzung gemerkt.
  const [messe, setMesse] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    let ist = q.get('source') === 'messe' || q.get('utm_source') === 'messe';
    try {
      if (ist) sessionStorage.setItem('cc-quelle', 'messe');
      else ist = sessionStorage.getItem('cc-quelle') === 'messe';
    } catch { /* ohne Speicher geht es auch */ }
    setMesse(ist);
  }, []);
  // Beim Vorrendern steht hier das Bau-Datum; im Browser rechnet React mit dem echten Tag neu.
  const heute = new Date();
  const stand = standZeile(heute);
  const startKurz = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }).format(START);
  // Die Inhalte der sieben Schritte oeffnen sich in der Challenge-Woche, je an ihrem Tag (Claudia, 22.09.2026 13:05 UTC:
  // "nicht 'nach dem Eintragen', sondern 'in der Challenge-Woche' - vorher nicht") - siehe `frei`.
  // Welche Tage sind freigeschaltet? Beim Vorrendern gilt das Bau-Datum, im Browser der echte Tag.
  const frei = TAGE.map((_, i) => heute >= freischaltung(heute, i));
  const tageRef = useRef<HTMLOListElement>(null);
  const [aktiverTag, setAktiverTag] = useState(0);
  const [sprossen, setSprossen] = useState<{ ys: number[]; h: number }>({ ys: [], h: 0 });
  // Sprossen neben die Zeilen setzen; der Tag, dessen Zeile die Bildschirmmitte passiert hat, leuchtet.
  useEffect(() => {
    const liste = tageRef.current;
    if (!liste) return;
    const messen = () => {
      const oben = liste.getBoundingClientRect().top;
      const ys = [...liste.querySelectorAll<HTMLElement>('[data-tag]')].map((z) => {
        const r = z.querySelector('summary')?.getBoundingClientRect() ?? z.getBoundingClientRect();
        return r.top - oben + r.height / 2;
      });
      setSprossen({ ys, h: liste.offsetHeight });
    };
    const pruefen = () => {
      let n = 0;
      liste.querySelectorAll<HTMLElement>('[data-tag]').forEach((z) => { if (z.getBoundingClientRect().top < window.innerHeight * 0.55) n = Number(z.dataset.tag); });
      setAktiverTag(n);
    };
    messen(); pruefen();
    const ro = new ResizeObserver(messen); ro.observe(liste);
    window.addEventListener('scroll', pruefen, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener('scroll', pruefen); };
  }, []);

  // JSON-LD (Relaunch 02.12.2026): Person, Event, FAQPage - dazu der bisherige HowTo-Ablauf.
  const url = `https://claudiaconen.com${PFAD}`;
  const person = { '@type': 'Person', '@id': 'https://claudiaconen.com/#claudia', name: 'Claudia Conen', url: 'https://claudiaconen.com/', jobTitle: 'Expertin für menschliche Wirkungskraft im KI-Zeitalter', alternateName: 'Die Umsatzstimme', address: { '@type': 'PostalAddress', addressLocality: 'Witten', addressCountry: 'DE' } };
  const strukturierteDaten = {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      {
        '@type': 'Event',
        name: '7-Tage-Video-Challenge – 7 Tage für deine Wirkungskraft',
        description: 'Kostenfreie 7-Tage-Video-Challenge mit Claudia Conen: 30 Minuten am Tag, ein Audio-Impuls, ein Workbook und ein 1-Minuten-Handyvideo, persönlicher Wirkungscheck an Tag 2 und Tag 6, in einer geschützten Gruppe.',
        startDate: '2026-12-07T07:30:00+01:00',
        endDate: '2026-12-14T20:00:00+01:00',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        location: { '@type': 'VirtualLocation', url },
        image: 'https://claudiaconen.com/a27/og/og-challenge-v2.jpg',
        organizer: { '@id': 'https://claudiaconen.com/#claudia' },
        performer: { '@id': 'https://claudiaconen.com/#claudia' },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: url + '#anmelden' },
        url,
      },
      { '@type': 'FAQPage', mainEntity: FRAGEN.map(([f, a]) => ({ '@type': 'Question', name: f, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      {
        '@type': 'HowTo',
        name: 'Dein Weg in 7 Tagen',
        totalTime: 'P7D',
        step: STUFEN.map(([n, t], i) => ({ '@type': 'HowToStep', position: i + 1, name: `Tag ${i + 1}: ${n}`, text: t })),
        url,
      },
    ],
  };

  return (
    <div className="cc-2027 min-h-screen bg-pearl-white">
      <SEO
        title="7 Tage für deine Wirkungskraft – die Video-Challenge"
        description="Sieben Tage, jeden Tag ein Audio-Impuls, eine Minute Video mit dem Handy, persönlicher Wirkungscheck von Claudia Conen an Tag 2 und Tag 6. Kostenfrei, in einer WhatsApp-Gruppe – mit den sieben Schritten, dem Workbook und dem Weg danach."
        path={PFAD}
        ogImage="https://claudiaconen.com/a27/og/og-challenge-v2.jpg"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(strukturierteDaten) }} />
      <Navigation hell nurAnfragen />

      {/* Kopf: Foto-Reihen laufen hinter dem Text (Claudia, 22.09.2026 10:38 UTC: "dass diese Kacheln
          von der Webinar-Seite im Hintergrund hier auch laufen"), davor eine deckende Text-Kachel. */}
      {/* Kopf im Stil der Startseite (Claudia, 24.10.2026 20:13: "durch den Hintergrund zu unruhig ... mehr der
          Hauptseite anpassen ... schick, klar, elegant"): heller Grund, links Text, rechts ihr Video. Keine Foto-Reihen. */}
      {/* Kopf nach Claudias Projekt-Auftrag "Relaunch Startbereich" (02.12.2026 13:48), 1:1, in den Markenfarben
          (#13233F statt #0F223D, #C9A961 statt #C5A059 - Claudia: "natürlich in unseren Brandfarben").
          Hintergrund: das Challenge-Video ab "die unsichtbare Brücke", stumm im Loop, Claudia rechts, links Weiß-Verlauf. */}
      <header ref={kopfRef} className="relative overflow-hidden bg-white">
        <div className="absolute inset-x-0 top-[72px] h-[58dvh] lg:inset-y-0 lg:left-auto lg:right-0 lg:top-[72px] lg:h-auto lg:w-[52%]" aria-hidden="true">
          <img src="/challenge/video-bruecke-poster.webp" alt="" width={540} height={960} loading="eager" decoding="async" className="h-full w-full object-cover object-[50%_25%]" />
          {bgVideo && (
            <video ref={bgRef} className={`absolute inset-0 h-full w-full object-cover object-[50%_25%] transition-opacity duration-700 ${bgLaeuft ? 'opacity-100' : 'opacity-0'}`} muted autoPlay loop playsInline preload="metadata" poster="/challenge/video-bruecke-poster.webp" onPlaying={() => setBgLaeuft(true)} tabIndex={-1}>
              <source src="/challenge/video-bruecke-loop.mp4" type="video/mp4" />
            </video>
          )}
          {/* Weiß-Verlauf: links in die Textfläche, unten auf dem Handy in den Text. */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_55%,#FFFFFF_100%)] lg:bg-[linear-gradient(90deg,#FFFFFF_0%,rgba(255,255,255,0.88)_14%,rgba(255,255,255,0)_40%)]" />
        </div>
        {/* Ton-Knopf rechts bei Claudia. */}
        <button type="button" onClick={tonUmschalten} aria-pressed={mitTon} className="absolute right-4 top-[calc(72px+58dvh-7rem)] z-10 flex items-center gap-2 rounded-full border border-white/60 bg-[#13233F]/80 px-4 py-2.5 font-montserrat text-sm font-bold text-white backdrop-blur transition-transform hover:-translate-y-px lg:bottom-10 lg:right-10 lg:top-auto">
          {mitTon ? (
            <><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M23 9l-6 6M17 9l6 6" /></svg> Ton aus</>
          ) : (
            <><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg> Mit Ton ansehen</>
          )}
        </button>
        <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-[calc(72px+58dvh-2rem)] lg:flex lg:min-h-[100dvh] lg:items-center lg:pb-16 lg:pt-28">
          <div className="min-w-0 text-left text-midnight-blue lg:max-w-[580px]">
            {messe && <p className="mb-4 inline-block rounded-full border border-[#C9A961] px-4 py-1.5 font-montserrat text-sm font-bold">Schön, dass wir uns auf der Messe begegnet sind!</p>}
            <p className="font-montserrat text-xs font-extrabold uppercase tracking-[0.18em] text-[#C9A961] sm:text-sm">Rhetorik trifft KI · 7 Tage für deine Wirkungskraft</p>
            <h1 className="mt-4 font-montserrat text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              Menschlichkeit überzeugt,<br />weil sie unverwechselbar ist.
            </h1>
            <p className="mt-5 font-montserrat text-lg font-bold leading-snug">Wenn alles vergleichbar wird, entscheidet nur noch der Preis.</p>
            <p className="mt-2 font-inter text-[17px] leading-relaxed">Schärfe in 7 Tagen deinen Auftritt vor der Kamera – damit deine Ecken und Kanten Vertrauen wecken und Kunden dich buchen, statt Preise zu vergleichen.</p>
            <ul className="cc-kachel-gold mt-7 grid list-none gap-3 rounded-2xl p-0 sm:grid-cols-3">
              {([
                ['Start: Mo., 7. Dez. 2026', '7 Tage · flexibel in deinem Tempo', 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'],
                ['2 Live-Zooms im Dezember', 'Wahlweise 7:30 Uhr (Frühaufsteher) oder 18:18 Uhr (Feierabend)', 'M23 7l-7 5 7 5V7zM3 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z'],
                ['Dein Paket (0 €)', 'Workbook, Audios & persönliches Feedback', 'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z'],
              ] as const).map(([t, x, d]) => (
                <li key={t} className="cc-goldrahmen relative rounded-xl p-[1.5px]"><div className="h-full rounded-[10px] bg-white p-4 text-left">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#13233F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
                  <p className="mt-2 font-montserrat text-[15px] font-extrabold leading-snug">{t}</p>
                  <p className="mt-1 font-inter text-sm leading-snug text-midnight-blue/80">{x}</p>
                </div></li>
              ))}
            </ul>
            {heute >= START && <p className="mt-5 whitespace-pre-line border-l-4 border-[#C9A961] pl-4 font-montserrat text-lg font-extrabold uppercase leading-snug">{stand}</p>}
            {/* 3D-Button (Apple-Style) laut Auftrag, Farbwerte in Markenblau. */}
            <a href="#anmelden" className="cc-3d-knopf mt-10 inline-flex items-center justify-center rounded-full border-t border-white/25 bg-[linear-gradient(180deg,#1E3A63_0%,#13233F_100%)] px-10 py-5 font-montserrat text-base font-extrabold text-white shadow-[0_10px_25px_-5px_rgba(19,35,63,0.45),0_4px_10px_-2px_rgba(19,35,63,0.25)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 sm:text-lg">
              Kostenfrei Platz sichern
            </a>
            <p className="mt-3 font-inter text-sm text-[#5A6B85]">100 % kostenfrei · Geschützter Raum (kein öffentliches Posten nötig)</p>
          </div>
        </div>
      </header>

      {/* Belege direkt unter dem Kopf (Webby-Muster, Recherche 24.10.2026): dasselbe Logo-Band wie auf der Startseite. */}
      <LogoBand />

      {/* Neubau 24.10.2026 (Claudia: "neu anfangen, ganz klar und hoch professionell"): eine Seite, ein Ziel - die Anmeldung.
          Reihenfolge: Kopf -> Kennst du das? -> Loesung -> Sieben Tage -> Das bekommst du -> Fuer wen -> Trainerin -> Fragen -> Anmeldung. */}
      {/* Abschnitt "Kennst du das? / Du weisst so viel" entfernt (Claudia, 24.10.2026 20:02: "frei erfunden, kann ganz raus"). */}

      {/* Claudias Text als sanft einblendende Stufen statt der drei weissen Kaestchen (Claudia, 24.10.2026 22:28:
          "animierte Schrift, nicht ballermaessig, die sich leicht einblendet"). */}
      {/* Sektion 3: die Brücke und vier Fakten-Kacheln (Bento) - für schnelle Leser und KI-Suchmaschinen. */}
      <Abschnitt id="fakten" className="bg-pearl-white py-16 text-midnight-blue sm:py-24" label="fakten-titel">
        <div className="mx-auto max-w-6xl px-6">
          <Kicker text="Die Brücke" hell />
          <h2 id="fakten-titel" className="mt-5 max-w-4xl font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Schluss mit glattgebügelter Austauschbarkeit: Zeig dich so, wie du wirklich bist.</h2>
          <p className="mt-6 max-w-3xl font-inter text-lg leading-relaxed text-midnight-blue/85">
            Heute lässt sich fast alles aufhübschen, kopieren und mit einem Klick erzeugen. Doch genau deshalb sehnen sich deine Kunden nach etwas, das man nicht nachmachen kann: nach dir. In unserer 7-Tage-Video-Challenge nutzen wir das Smartphone ganz entspannt als Werkzeug, um genau das sichtbar zu machen, was dich ausmacht: deine Stimme, deine echten Pausen, deinen Blick und deine Haltung.
          </p>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FAKTEN.map(([was, wert, zusatz], k) => (
              <div key={was} style={{ ['--i' as string]: k }} className={`cc-stufe bg-white p-6 transition-transform duration-300 hover:-translate-y-1 ${KACHEL}`}>
                <dt className="font-montserrat text-xs font-extrabold uppercase tracking-[0.16em] text-[#9A7B2F]">{was}</dt>
                <dd className="m-0 mt-3 font-montserrat text-2xl font-extrabold leading-tight">{wert}</dd>
                <dd className="m-0 mt-2 font-inter text-[15px] leading-relaxed text-midnight-blue/80">{zusatz}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Abschnitt>

      {/* Sieben Schritte - direkt unter dem Kopf (Claudia, 23.10.2026: "bring die 3-D-Icons weiter nach oben"). Claudia, 22.09.2026 10:55 UTC: "dieser grau-braune Ton hinter dem Programm ... in Weiss
          austauschen" und "viel weiter nach oben, damit die direkt wissen, warum sie dabei sein sollen". */}
      <Abschnitt id="programm" className="bg-white py-12 text-midnight-blue sm:py-16" label="programm-titel">
        <div className="mx-auto max-w-6xl px-6">
          {/* Wegweiser weiter nach oben (Liste Punkt 4): nur noch eine knappe Ueberschrift ueber der Linie. */}
          <Kicker text="Dein Wegweiser" hell />
          <h2 id="programm-titel" className="mt-4 font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Dein Weg in 7 Tagen: Vom „Ich mag keine Videos von mir“ zu „Das bin wirklich ich!“</h2>
          {/* Die finale Kachel geht ueber die volle Breite (Claudia, 22.09.2026 13:05 UTC: "so breit wie drei ... von ganz
              links bis ganz rechts, das ist ja der finale"); die Inhalte oeffnen sich je an ihrem Tag der Challenge-Woche. */}
          {/* Die sieben Tage untereinander, mit 3-D-Icon, zum Aufklappen; links die goldene Schiene mit Pfeil, der beim
              Scrollen mitwandert (Claudia, 24.10.2026: "Icons untereinander ... aufklappen ... Schritt fuer Schritt nach unten"). */}
          {/* Eine ruhige, breite Linie: Auftakt, Tag 1-7, Tag 8 - mit dem frueheren "Ablauf auf einen Blick" darin
              (Claudia, 24.10.2026 20:20: "kombiniere das in die 7-Tage-Linie ... Spalten breiter, genauer beschrieben"). */}
          <div className="mt-10 grid items-start gap-6 md:grid-cols-[140px_minmax(0,1fr)]">
          <Helix aktiv={aktiverTag} ys={sprossen.ys} hoehe={sprossen.h} />
          <ol ref={tageRef} className="grid list-none content-start gap-3 self-start p-0">
            <li className={`grid gap-1 bg-white px-5 py-5 text-midnight-blue sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6 sm:px-7 ${KACHEL}`}>
              <p className="font-montserrat text-sm font-extrabold">Start<span className="block font-bold text-midnight-blue/65">Mo., 7. Dez.<br />Du wählst: 7:30 Uhr<br />oder 18:18 Uhr</span></p>
              <div className="min-w-0">
                <p className="font-montserrat text-lg font-extrabold">Auftakt live im Zoom</p>
                <p className="mt-1 font-inter text-[15px] leading-relaxed text-midnight-blue/80">Ein gemütliches Treffen im Zoom: kennenlernen, gemeinsam die Strategie besprechen und klaren Durchblick bekommen. Dazu deine Wochenplanung für deinen eigenen Erfolg.</p>
              </div>
            </li>
            {TAGE.map((t, i) => {
              const letzter = i === TAGE.length - 1;
              return (
                <li key={t.titel} data-tag={i}>
                  <details style={{ ['--i' as string]: i + 1 }} className={`group bg-white text-midnight-blue transition-shadow duration-500 ${KACHEL} ${i === aktiverTag ? 'md:border-[#C9A961] md:shadow-[0_14px_34px_-18px_rgba(201,169,97,0.75)]' : ''}`}>
                    <summary className="grid cursor-pointer list-none gap-1 px-5 py-5 sm:grid-cols-[170px_minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:px-7 [&::-webkit-details-marker]:hidden">
                      <p className="font-montserrat text-sm font-extrabold">Tag {i + 1}<span className="block font-bold text-midnight-blue/65">{KURZ.format(freischaltung(heute, i))}</span></p>
                      <div className="flex min-w-0 items-start gap-4">
                        {/* Die 3-D-Icons klein in der Zeile (Claudia, 24.10.2026 22:20: "Icons mit auf den Ablaufplan ... aufklappen und erklaeren"). */}
                        <img src={`/icons/${t.icon}.webp`} alt="" width={256} height={256} loading="lazy" decoding="async" className="mt-0.5 h-11 w-11 flex-none" />
                        <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 font-montserrat text-lg font-extrabold">{STUFEN[i]?.[0] ?? t.titel}{t.feedback && <FeedbackPlakette />}</p>
                        <p className="mt-1 font-inter text-[15px] leading-relaxed text-midnight-blue/80">
                          {STUFEN[i]?.[1] ?? t.schwerpunkt}
                        </p>
                        </div>
                      </div>
                      <span className="font-montserrat text-xs font-bold text-midnight-blue/60"><span className="group-open:hidden">Mehr ↓</span><span className="hidden group-open:inline">Weniger ↑</span></span>
                    </summary>
                    <div className="border-t border-[#C9A961]/40 px-5 pb-5 pt-4 sm:px-7 sm:pb-6 sm:pl-[218px]">
                      {frei[i] ? (
                        <TagInhalt t={t} />
                      ) : (
                        <div className="font-inter text-[15px] leading-relaxed text-midnight-blue">
                          <p className="font-cormorant text-xl italic leading-snug sm:text-2xl">„{t.einstieg}"</p>
                          <p className="mt-3">{t.inhalt}</p>
                          <p className="mt-3 flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-[0.12em] text-midnight-blue/70"><Schluessel /> Deine Aufgabe öffnet sich am {KURZ.format(freischaltung(heute, i))}</p>
                        </div>
                      )}
                    </div>
                  </details>
                </li>
              );
            })}
            <li className={`grid gap-1 bg-white px-5 py-5 text-midnight-blue sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6 sm:px-7 ${KACHEL}`}>
              <p className="font-montserrat text-sm font-extrabold">Abschluss<span className="block font-bold text-midnight-blue/65">Mo., 14. Dez.</span><span className="mt-0.5 block font-extrabold text-[#9A7B2F]">LIVE · 7:30 oder 18:18 Uhr</span></p>
              <div className="min-w-0">
                <div className="flex items-start gap-4">
                  <img src="/icons/schritt-2.webp" alt="" width={256} height={256} loading="lazy" decoding="async" className="mt-0.5 h-11 w-11 flex-none" />
                  <div className="min-w-0">
                    <p className="font-montserrat text-lg font-extrabold">Live-Abschluss im Zoom</p>
                    <p className="mt-1 font-inter text-[15px] leading-relaxed text-midnight-blue/80">Dein Werbetag in der Gruppe: Stell dein Business vor.</p>
                  </div>
                </div>
              </div>
            </li>
          </ol>
          </div>
          <div className="mt-8 grid items-center gap-6 sm:grid-cols-[180px_minmax(0,1fr)]">
            {/* Die sieben Workbooks (Claudia, 24.10.2026 23:00: "das fehlt noch"). */}
            <img src="/challenge/sieben-workbooks.webp" alt="Die sieben Workbooks der Challenge" width={600} height={400} loading="lazy" decoding="async" className="mx-auto w-44 sm:w-full" />
            <div className="min-w-0">
              <p className="font-inter text-[15px] text-midnight-blue/80">Jeden Tag bis 9 Uhr: Audio-Impuls und Workbook in deiner Gruppe – wahlweise bei WhatsApp oder Telegram. Für dein 1-Minuten-Video hast du 24 Stunden Zeit.</p>
          <p className="mt-2 font-inter text-[15px] text-midnight-blue/80">Zusatz-Geschenk: der Buchauszug „Entdecke deine Stimmwirkung“ aus dem Brainself-Buch.</p>
            </div>
          </div>
          {/* Formular direkt nach dem Wegweiser: dort faellt die Entscheidung (Claudia, 24.10.2026 20:08: "an welcher Stelle optimal"). */}
          {/* "Was du wirklich mitnimmst" - nach Claudias Text vom 24.10.2026 23:52, Business-Fassung von ihr freigegeben (23:56). */}
        </div>
      </Abschnitt>

      {/* Relaunch 02.12.2026, Sektion 2: der Aha-Moment, die Zahnarzt-Geschichte (Claudias Auftrag; 76 km wie im Newsletter).
          Ersetzt den Block "Du entscheidest." (24.10.2026). */}
      <Abschnitt id="zahnarzt" className="bg-[#13233F] py-16 text-pearl-white sm:py-24" label="zahnarzt-titel">
        <div className="mx-auto max-w-3xl px-6">
        <div className="min-w-0">
          <Kicker text="Kennst du das?" />
          <h2 id="zahnarzt-titel" className="cc-zeile mt-5 font-montserrat text-[1.7rem] font-extrabold leading-[1.15] sm:text-4xl" style={{ ['--z' as string]: 0 }}>
            Warum fährst du 75 Kilometer zu deinem Zahnarzt – hin und zurück 150 Kilometer – obwohl direkt um die Ecke auch einer wäre?
          </h2>
          <div className="cc-zeile mt-8 grid gap-5 font-inter text-lg leading-relaxed text-pearl-white/90 sm:text-xl" style={{ ['--z' as string]: 1 }}>
            <p>Du kannst ihm während der Behandlung nicht einmal über die Schulter schauen. Du weißt nicht genau, was er da gerade tut. Und fachlich haben wahrscheinlich beide das Gleiche studiert.</p>
            <p className="font-montserrat font-bold text-pearl-white">Warum nimmst du diesen Weg trotzdem auf dich?</p>
            <p>Weil dir dieser eine Mensch ein Gefühl gibt. Das Gefühl, sicher zu sein. Gesehen zu werden. In guten Händen zu sein.</p>
            <p className="border-l-4 border-[#C9A961] pl-5 font-montserrat text-xl font-bold leading-snug text-pearl-white sm:text-2xl">Genau so entscheiden auch deine Wunschkunden. Ob vor der Kamera, im Online-Meeting oder im direkten Gespräch: Fachlich gut sind viele. Aber gebucht wird der Mensch, bei dem der Funke überspringt.</p>
          </div>
        </div>
        </div>
      </Abschnitt>

      {/* Kundenstimmen direkt nach den 7 Tagen, danach sofort der Anmeldeknopf (Claudias Dokument 02.12.2026 13:27:
          "Direkt nach dem Angebot / den Modulen ... gefolgt von einem direkten Call-to-Action-Button"). */}
      <StimmenSchieber stimmen={SCHIEBER_STIMMEN} titel="Das sagen Menschen, mit denen ich gearbeitet habe" untertitel="Zuerst aus der letzten Challenge, dann aus Keynotes, Coachings und Projekten." knopf="Jetzt kostenfrei zur Challenge anmelden" ziel="#anmelden" />

      <section className="bg-white pb-16 text-midnight-blue sm:pb-24" aria-label="Anmeldung">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mt-14">
            <Kicker text="Was du wirklich mitnimmst" hell />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                ['Selbstvertrauen vor Kunden', 'Praktische Methoden, die dich nicht verändern, sondern dich an deine eigene Stärke erinnern: im Pitch, im Kundengespräch, vor der Kamera.'],
                ['Souveränität im Auftritt', 'Du präsentierst dich mit Haltung – ruhig, klar und ohne den ständigen Kampf. Psychologische Prinzipien geben dir Klarheit, wenn die Unsicherheit zurückkommt.'],
                ['Kommunikation, die Vertrauen weckt', 'Du zeigst deine Dienstleistung als Lösung. Du erkennst, wann du sprichst und wann du einfach wirken darfst, und präsentierst dein Business authentisch und mit Leichtigkeit.'],
              ].map(([t, x], k) => (
                <div key={t} style={{ ['--i' as string]: k }} className={`cc-stufe bg-white p-6 text-midnight-blue ${KACHEL}`}>
                  <p className="font-montserrat text-lg font-extrabold leading-snug">{t}</p>
                  <p className="mt-3 font-inter text-[15px] leading-relaxed text-midnight-blue/85">{x}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-3xl text-center font-montserrat text-lg font-bold leading-relaxed text-midnight-blue sm:text-xl">
              Du öffnest dich, ohne dich zu verbiegen. <span className="text-[#9A7B2F]">Weil du dir selbst vertraust, vertrauen dir auch deine Kunden.</span>
            </p>
          </div>
          <div id="anmeldung" className="mt-10">
            {/* Echte Zahl von Claudia - bis zum Start nachtragen. Bei 0 bleibt die Zeile aus (keine "0 eingetragen"). */}
            {EINGETRAGEN > 0 && (
              <p className="mb-3 flex items-center gap-2 font-montserrat text-sm font-extrabold text-midnight-blue"><span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#C9A961]" />Schon {EINGETRAGEN} Teilnehmende eingetragen</p>
            )}
            <ChallengeAnmeldung start={startKurz} />
            <p className="mt-4 text-center font-inter text-sm">Schon angemeldet? <a href="/mein-bereich" className="font-bold underline decoration-[#C9A961] underline-offset-4">Zum Login in deinen Mitgliederbereich →</a></p>
          </div>
        </div>
      </section>


      {/* "Das bekommst du" entfernt (Claudia, 24.10.2026 20:52: "frei erfunden"); Auftakt, Abschluss, Netzwerk-Tag und Wirkungschecks stehen in der 7-Tage-Linie. */}

      {/* Relaunch 02.12.2026, Sektion 5: persönlicher Wirkungscheck und geschützter Raum (Claudias Wortlaut, "Kundenmagnet" ersetzt).
          Der Block "Für wen das ist" steht nicht mehr auf der Seite (FUER/NICHT_FUER bleiben im Code). */}
      <Abschnitt id="wirkungscheck" className="bg-pearl-white py-16 text-midnight-blue sm:py-24" label="wirkungscheck-titel">
        <div className="mx-auto max-w-4xl px-6">
          <Kicker text="Persönlich begleitet" hell />
          <h2 id="wirkungscheck-titel" className="mt-5 font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Kein anonymer Massen-Kurs: Ich höre dir persönlich zu.</h2>
          <figure className={`m-0 mt-8 bg-white p-7 sm:p-10 ${KACHEL}`}>
            <blockquote className="m-0 grid gap-4 font-inter text-lg leading-relaxed text-midnight-blue sm:text-xl">
              <p>„Mir ist wichtig, dass du dich in diesen 7 Tagen sicher fühlst. Deine einminütigen Handy-Videos bleiben in unserer geschlossenen Challenge-Gruppe – du musst nichts öffentlich posten, bevor du dich damit rundum wohlfühlst.</p>
              <p>An Tag 2 und Tag 6 schaue ich mir dein Video persönlich an und gebe dir mein direktes Feedback zu deiner Stimme, Haltung und Wirkung. Denn oft sind es genau die kleinen Nuancen, die aus einem netten Video einen echten Kundenmagneten machen.“</p>
            </blockquote>
            <figcaption className="mt-6 font-cormorant text-2xl italic">– Deine Claudia Conen</figcaption>
          </figure>
        </div>
      </Abschnitt>

      {/* Warum ich - hell (Claudia, 22.09.2026 15:00 UTC: "der Bereich ist viel zu dunkel", "zu viel und zu dunkel"). */}
      {/* Trainerin, neu formatiert (Claudia, 24.10.2026 22:43: Entfuehrungs-Teil komplett raus, "formatiere besser"):
          links ihr Foto mit Blickkontakt, rechts Name, Positionierung, ihr Satz, Eckdaten. Platz fuer ihren eigenen Satz folgt. */}
      <Abschnitt className="bg-white py-16 text-midnight-blue sm:py-24" label="warum">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-[14px] shadow-[0_24px_50px_-28px_rgba(19,35,63,0.6)]">
            <img src="/a27/p/ueber-claudia/erfahrung.webp" alt="Claudia Conen im dunkelblauen Blazer, lächelnd" width={900} height={1350} decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
          </figure>
          <div className="min-w-0">
            <Kicker text="Deine Trainerin" hell />
            <h2 id="warum" className="mt-5 font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Claudia Conen</h2>
            {/* Claudias Originaltext, wortgleich (Liste 24.10.2026 22:58, Punkt 7) - nicht umformulieren. */}
            <div className="mt-6 grid gap-4 font-inter text-lg leading-relaxed text-midnight-blue">
              <p>Stell dir vor, es gibt Menschen, die sich im Gehirn speichern, die begeistern, faszinieren, motivieren und schockieren.</p>
              <p>Mein ganzes Leben lang beschäftige ich mich damit, dass manche Menschen eine Wirkungskraft haben, die unvergesslich ist, und andere nicht.</p>
              <p className="font-semibold">Und das habe ich zu meinem Beruf gemacht und darum begleite ich dich.</p>
            </div>
            {/* Eckdaten (E-E-A-T, Relaunch 02.12.2026) - nur Belegtes; Sat.1/RTL und "Autorin" erst mit Claudias Beleg. */}
            <ul className="mt-7 grid list-none gap-3 p-0 font-inter text-[15px] leading-relaxed text-midnight-blue/85 sm:grid-cols-2">
              {[['Über 30 Jahre', 'Erfahrung'], ['Autorin', '„Die Umsatzstimme“'], ['Keynote-Speakerin', 'und TV-Expertin, u. a. Sat.1 & RTL'], ['Voice-to-Brain™', 'Entwicklerin der Methode']].map(([a, b]) => (
                <li key={a} className="border-l-2 border-[#C9A961] pl-3"><b className="block font-montserrat text-base font-extrabold text-midnight-blue">{a}</b>{b}</li>
              ))}
            </ul>
            <a href="/ueber-mich" className="mt-8 inline-flex items-center font-montserrat text-sm font-bold text-midnight-blue underline decoration-[#C9A961] decoration-2 underline-offset-4 hover:text-royal-navy">Mehr über Claudia – die Umsatzstimme →</a>
          </div>
        </div>
      </Abschnitt>

      {/* Kundenstimmen als ruhige Karten: Bild oben, Text darunter, jede Karte mit Worten (Claudia, 25.10.2026 02:29:
          "bei Sommerfeld Text drin, bei den andern nicht ... Text unter dem Bild ... etwas freier"). */}

      {/* "Gut zu wissen, bevor es losgeht" entfernt (Claudia, 24.10.2026 20:06: zu viel Ablenkung, gehoert als Tipp-Box in die Challenge). */}

      {/* Sektion 7: Klartext-FAQ (Relaunch 02.12.2026), auch als FAQPage im JSON-LD. */}
      <Abschnitt id="fragen" className="bg-pearl-white pt-16 text-midnight-blue sm:pt-24" label="fragen-titel">
        <div className="mx-auto max-w-3xl px-6">
          <Kicker text="Klartext" hell />
          <h2 id="fragen-titel" className="mt-5 font-montserrat text-3xl font-extrabold leading-tight sm:text-4xl">Deine Fragen, kurz beantwortet.</h2>
          <div className="mt-8 grid gap-3">
            {FRAGEN.map(([f, a]) => (
              <details key={f} className={`group bg-white ${KACHEL}`}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-6 py-5 font-montserrat text-lg font-extrabold leading-snug [&::-webkit-details-marker]:hidden">
                  {f}<span aria-hidden="true" className="mt-1 flex-none text-[#9A7B2F] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="m-0 border-t border-[#C9A961]/40 px-6 pb-5 pt-4 font-inter text-[16px] leading-relaxed text-midnight-blue/85">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </Abschnitt>

      {/* Schluss: zurueck zum Formular (steht nach dem Wegweiser). */}
      <section className="bg-pearl-white pt-16 pb-4 sm:pt-20" aria-label="Eintragen">
        <div className="mx-auto max-w-6xl px-6 text-center">
          {/* Hauptknopf unten golden (Anmeldung zaehlt vor dem Start), die drei Wege darunter ruhiger (Vorschlag 24.10.2026 23:20). */}
          <a href="#anmelden" className={`inline-flex items-center justify-center gap-2.5 rounded-full px-9 py-5 font-montserrat text-base font-extrabold text-midnight-blue shadow-[0_10px_24px_-12px_rgba(19,35,63,0.45)] transition-transform hover:-translate-y-px sm:text-lg ${GOLD}`}>
            Ja, ich bin dabei – jetzt kostenfrei anmelden ↑
          </a>
        </div>
      </section>

      {/* Nach der Challenge nur noch EIN Angebot: die Masterclass (28.10.2026, statt der drei Wege). Text = Claudias
          Kurzbeschreibung aus dem Masterclass-Briefing, Abschnitt 8. Das 1:1 bleibt als leiser Zusatz darunter. */}
      <section className="bg-pearl-white pb-20 pt-4 sm:pb-24" aria-labelledby="masterclass-titel">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-[24px] border-2 border-[#C9A961] bg-white px-7 py-10 text-center text-midnight-blue shadow-[0_30px_60px_-36px_rgba(201,169,97,0.9)] sm:px-14 sm:py-16">
            <p className="font-montserrat text-sm font-extrabold uppercase tracking-[0.22em] text-midnight-blue/75 sm:text-base">Nach der Challenge · Masterclass · 4 Wochen</p>
            <h2 id="masterclass-titel" className="mt-4 font-montserrat text-[1.85rem] font-extrabold leading-tight sm:text-6xl"><span className="block text-2xl text-midnight-blue sm:text-3xl">Masterclass</span><span className="gold-text-animated text-[1.55rem] sm:text-6xl">UNVERWECHSELBAR</span></h2>
            <p className="mt-4 font-cormorant text-2xl italic sm:text-3xl">Zeig, was in dir steckt. Schärfe deine Botschaft. Entfalte deine Wirkung.</p>
            <p className="mx-auto mt-6 max-w-3xl font-inter text-[17px] leading-relaxed text-midnight-blue/85 sm:text-lg">
              UNVERWECHSELBAR ist die Masterclass für Menschen, die ihre Präsenz, Persönlichkeit und Wirkung gezielt weiterentwickeln möchten. Von Positionierung und Kernbotschaft über Stimme, Körpersprache und Storytelling bis hin zu Kundenkommunikation, Signature Pitch und Sichtbarkeit.
            </p>
            <a href="/masterclass" className={`cc-abk-knopf mt-9 inline-flex items-center justify-center gap-2.5 rounded-full px-11 py-5 font-montserrat text-lg font-extrabold text-midnight-blue shadow-[0_10px_24px_-12px_rgba(19,35,63,0.45)] transition-transform hover:-translate-y-px sm:text-xl ${GOLD}`}>
              Zur Masterclass <span aria-hidden="true" className="cc-abk-pfeil">→</span>
            </a>
            <p className="mt-5 font-inter text-sm text-midnight-blue/75">Lieber ganz für dich allein? <a href="/1-zu-1-mentoring" className="font-bold underline decoration-[#C9A961] underline-offset-4">1:1 mit Claudia →</a></p>
          </div>
        </div>
      </section>


      {/* Fuer wen - hell mit 3-D-Icons (Claudia, 22.09.2026 13:15/13:17 UTC: "doofer Satz", "sieht sehr haesslich aus",
          "so schoene Icons ... bring da noch welche ein"). Ueberschrift und "30 Minuten am Tag" in ihrem Wortlaut. */}









      {/* Netzwerk Mittelstand - deine Community, letzter Abschnitt (Claudia, 22.09.2026 13:19 UTC: "das soll unten als
          Letztes sein"). Machart ihrer Community-Startseite (Foto 13:17 UTC): grosse Ueberschrift, das Wort blass mit
          goldener Kontur, Schreibschrift, Satz in einer weissen Pille. Seit 14:51-15:01 UTC OHNE Liste, OHNE runde Bilder,
          OHNE Video ("alles zu unruhig", "nur das von Gabi und mir"), und der fruehere dunkle Schluss-Satz steht jetzt
          hier als Einstieg ("viel zu dunkel"). Gabi steht NUR hier. */}
      {/* Abschnitt „Willkommen bei den Unverwechselbaren“ entfernt (Claudia, 24.10.2026). */}

      <Footer />
      <MobilLeiste />
    </div>
  );
}
