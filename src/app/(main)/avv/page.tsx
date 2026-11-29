import Link from "next/link";
import { LegalPage } from "@/components/site/legal-page";

export const metadata = { title: "Auftragsverarbeitungsvertrag (AVV)" };

export default function Avv() {
  return (
    <LegalPage title="Auftragsverarbeitungsvertrag (AVV)" updated="29. November 2026" draft>
      <p>
        Wenn du Newsletter über uns versendest, verarbeiten wir die Daten deiner Empfänger in deinem
        Auftrag (Art. 28 DSGVO). Den AVV schließt du bei der Registrierung per Klick ab.
      </p>
      <h2>Kurz zusammengefasst</h2>
      <ul>
        <li>Gegenstand: Speicherung von Kontaktdaten, Versand von E-Mails, Auswertung von Zustellung, Öffnungen und Klicks</li>
        <li>Betroffene: Newsletter-Abonnenten und Kontakte des Kunden</li>
        <li>Datenarten: E-Mail-Adresse, Name, Einwilligungsnachweis, Interaktionsdaten</li>
        <li>Ort der Verarbeitung: Rechenzentren in Frankfurt am Main (EU)</li>
        <li>Weisungen: Wir verarbeiten nur auf deine Weisung, die Daten gehören dir</li>
        <li>Unterauftragsverarbeiter: siehe <Link href="/datenschutz">Datenschutzerklärung</Link>, Abschnitt 5</li>
        <li>Löschung: spätestens 30 Tage nach Vertragsende</li>
      </ul>
      <p>
        Der vollständige Vertragstext mit technischen und organisatorischen Maßnahmen (TOMs) folgt nach der
        anwaltlichen Prüfung.
      </p>
    </LegalPage>
  );
}
