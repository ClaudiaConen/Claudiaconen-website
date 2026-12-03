import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import ChallengeAnmeldung from '../components/ChallengeAnmeldung';
import { CN_CSS, CN_HTML, CN_JS, CN_FRAGEN } from '../data/challengeSeite';

/**
 * Die Challenge-Seite im neuen Design (Claudia, 03.12.2026: freigegebene Vorschau, helle Fassung).
 * Inhalt, Gestaltung und Bewegung kommen 1:1 aus der Vorschau (src/data/challengeSeite.ts, erzeugt von
 * /home/vinci/arbeit/challenge_modern/port.py). Die bisherige Fassung liegt in der Git-Historie (8a55148).
 *
 * Gabis Technik bleibt unverändert: An der Stelle des Vorschau-Formulars steht ChallengeAnmeldung
 * (Supabase contact_inquiries, danach /challenge/bestaetigen mit Double-Opt-in, Danke-Seite, Gruppen-Links).
 * Claudia, 03.12.2026 19:07: "Alle kommen in den Mitgliederbereich, auch wenn sie nur das Buch wollen" -
 * deshalb gibt es keinen eigenen Geschenk-Weg mehr, alle tragen sich über dasselbe Formular ein.
 */

const PFAD = '/challenge';
const START = new Date(2026, 11, 7); // Montag, 07.12.2026

export default function Challenge() {
  const [platz, setPlatz] = useState<HTMLElement | null>(null);
  const html = useMemo(() => ({ __html: CN_HTML }), []);
  const startKurz = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }).format(START);

  useEffect(() => {
    setPlatz(document.getElementById('cn-anmeldung'));
    try {
      // Bewegung, Uhr, Stimmen-Schieber, Videos - das Skript der Vorschau, unverändert.
      new Function(CN_JS)();
    } catch (e) {
      console.error('Challenge-Seite: Skript', e);
    }
    // Sprungmarke aus der Adresse (z. B. /challenge#anmelden)
    const id = window.location.hash.replace('#', '');
    const t = id ? window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120) : 0;
    return () => {
      window.clearTimeout(t);
      const w = window as Window & { __cnIv?: number };
      if (w.__cnIv) window.clearInterval(w.__cnIv);
    };
  }, []);

  const url = `https://claudiaconen.com${PFAD}`;
  const strukturierteDaten = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': 'https://claudiaconen.com/#claudia', name: 'Claudia Conen', url: 'https://claudiaconen.com/', jobTitle: 'Expertin für menschliche Wirkungskraft im KI-Zeitalter', alternateName: 'Die Umsatzstimme', address: { '@type': 'PostalAddress', addressLocality: 'Witten', addressCountry: 'DE' } },
      {
        '@type': 'Event',
        name: '7-Tage-Video-Challenge – 7 Tage für deine Wirkungskraft',
        description: 'Kostenfreie 7-Tage-Video-Challenge mit Claudia Conen: freiwillig 30 Minuten am Tag, 1 Minute Video, live im Zoom um 7:30 oder 18:18 Uhr, persönlicher Wirkungscheck an Tag 2 und 6. Geschenk: das Speaker-Kompendium.',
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
      { '@type': 'FAQPage', mainEntity: CN_FRAGEN.map(([f, a]) => ({ '@type': 'Question', name: f, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="7 Tage für deine Wirkungskraft – die Video-Challenge"
        description="Kostenfreie 7-Tage-Video-Challenge mit Claudia Conen: Start Mo., 7. Dezember, live im Zoom um 7:30 oder 18:18 Uhr, 1 Minute Video am Tag, persönlicher Wirkungscheck an Tag 2 und 6. Geschenk: dein Speaker-Kompendium."
        path={PFAD}
        ogImage="https://claudiaconen.com/a27/og/og-challenge-v2.jpg"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(strukturierteDaten) }} />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;1,600&display=swap" />
      <style dangerouslySetInnerHTML={{ __html: CN_CSS }} />
      <Navigation hell nurAnfragen />
      <div className="cn" dangerouslySetInnerHTML={html} />
      {platz && createPortal(<ChallengeAnmeldung start={startKurz} />, platz)}
      <Footer />
    </div>
  );
}
