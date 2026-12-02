import type { Stimme } from '../components/SocialProof';
import { ALLE } from '../components/SocialProof';
import { CHALLENGE_STIMMEN } from './challengeStimmen';

/**
 * Alle Video-Stimmen für den Schieberegler der Challenge-Seite (Claudia, 02.12.2026 13:30):
 * "viel mehr Videos ... alle die wir haben", zuerst die von der Challenge, ANDREAS MEYER IMMER AN STELLE 3,
 * und unter jeder Person, was wir zusammen gemacht haben - damit man sieht, was Claudia außerhalb der Challenge tut.
 * "Zusammen" für Kampmann, Gorter, Delfs, Strunz, Volz: Claudia 02.12.2026 13:40.
 * Zitate wörtlich aus den Aufnahmen. Nicht aufgenommen: "Michael Video" (Claudias eigener Clip) und Nico Jung (Werbeclip).
 */
export type SchieberStimme = Stimme & { zusammen?: string };

const CH = 'Zusammen: die 7-Tage-Challenge';
const aus = (id: string, extra: Partial<SchieberStimme>): SchieberStimme | undefined => {
  const s = ALLE.find((x) => x.id === id);
  return s ? { ...s, ...extra } : undefined;
};
const neu = (slug: string, name: string, rolle: string, zitat: string, zusammen: string, dauer: string): SchieberStimme => ({
  id: slug, name, rolle: [rolle], kurz: name, bild: `/kundenstimmen/${slug}.jpg`, zitat, zusammen,
  video: { quelle: `/kundenstimmen/${slug}.mp4`, standbild: `/kundenstimmen/${slug}.jpg`, dauer },
});

const challenge = CHALLENGE_STIMMEN.filter((x) => !['challenge-sybille', 'challenge-kornelia'].includes(x.id))
  .sort((x, y) => Number(Boolean(y.video)) - Number(Boolean(x.video)))
  .map((s): SchieberStimme => ({ ...s, zusammen: CH }));

const andreas: SchieberStimme = {
  id: 'andreas-meyer', name: 'Andreas Meyer', rolle: ['Speaker · „Der Mann der sieben Türen“'], kurz: 'Andreas',
  bild: '/kundenstimmen/andreas-meyer.jpg', zitat: 'Es war wirklich eine Reise.',
  saetze: ['Du hast mich unterstützt, diesen emotionalen Teil zu machen. Ich habe meine Vision nochmal neu entdeckt.'],
  zusammen: 'Zusammen: seine Speaker-Marke entwickelt',
  video: { quelle: '/kundenstimmen/andreas-meyer.mp4', standbild: '/kundenstimmen/andreas-meyer.jpg', dauer: '1:18 Min.' },
};

const weitere = [
  aus('verena-sommerfeld', { zusammen: 'Zusammen: die Scheu vor der Kamera abgelegt' }),
  aus('e64fb9d8-f655-4f6c-a8b6-9a07fb398980', { zusammen: 'Zusammen: Business-Team-Coaching' }),
  aus('mario-fuerst', { zusammen: 'Zusammen: die Stimme am Telefon von Kloster Kitchen' }),
  aus('08454326-b1e9-4ff6-8d83-ad919a77f471', { zusammen: 'Zusammen: ihre Texte' }),
  neu('sabina-kocherhans', 'Sabina Kocherhans', 'Gründerin der Create4We Community', 'Es war einfach gigantisch.', 'Zusammen: Keynote zur KI beim Business Community Day in Worms', '1:25 Min.'),
  neu('verena-voigtlaender', 'Verena Voigtländer', 'Zuhörerin der Keynote', 'Sie hat das so plastisch dargestellt, dass ich zum ersten Mal begriffen habe, wie wichtig das für unser Business wirklich ist.', 'Zusammen: Keynote zur KI', '0:44 Min.'),
  neu('sabine-caspar', 'Sabine Caspar', 'Sales im Team von Sabina Kocherhans', 'Ich habe gerne deiner wundervollen Stimme gefolgt.', 'Zusammen: Keynote zur KI', '1:34 Min.'),
  neu('niklas-mertens', 'Niklas Mertens', 'One Banking · Connect', 'Du hast sie ins Bewusstsein gesprochen, dass man die Angst davor sich nehmen darf.', 'Zusammen: Vortrag bei The Power of AI', '1:45 Min.'),
  aus('e24ec4f8-58df-4622-b0a3-f2498fa7dae9', { zitat: 'Du hast das so gut immer wieder aufgefangen, mich begleitet, mich wieder reingeführt.', zusammen: 'Zusammen: 1:1-Coaching' }),
  aus('14e3877b-1e92-412b-b8a7-2efa39b84b0e', { zusammen: 'Zusammen: gemeinsame Videoproduktionen' }),
  aus('7558459a-a382-4f80-8516-fa693a79d6b0', { zusammen: 'Zusammen: 1:1-Coaching' }),
  aus('c84ef2dd-bfc5-4fba-af01-693552fc0918', { zusammen: 'Zusammen: ihre Rede' }),
  aus('591c6945-460f-4e6a-8ae6-567bdd3f3024', { zusammen: 'Zusammen: ihre Rede' }),
].filter((s): s is SchieberStimme => Boolean(s));

export const SCHIEBER_STIMMEN: SchieberStimme[] = [...challenge.slice(0, 2), andreas, ...challenge.slice(2), ...weitere];
