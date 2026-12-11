/**
 * Hinweis ganz oben auf jeder Station der Challenge-Anmeldung (Bestätigungsseite, Dankesseite – und gleich in den Mails).
 * Wortlaut aus Claudias Fassung v6 (11.12.2026). Bewusst ohne Datum: Die Live-Termine stehen im Mitgliederbereich.
 */
export default function ChallengeLoginHinweis() {
  return (
    <div className="rounded-[14px] border-l-4 border-[#F0BC54] bg-[#13233F] px-5 py-4 text-white shadow-[0_18px_40px_-24px_rgba(19,35,63,0.7)] sm:px-6">
      <p className="font-montserrat text-base font-extrabold text-[#FF9A3C] sm:text-lg">Jetzt einloggen und entdecken</p>
      <p className="mt-1 font-inter text-[15px] leading-relaxed text-white/90 sm:text-base">
        Auf der Startseite im Mitgliederbereich warten alle Live-Termine und Gratis-Webinare auf dich. Und eine kleine Überraschung.
      </p>
    </div>
  );
}
