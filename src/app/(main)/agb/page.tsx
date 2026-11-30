import { LegalPage } from "@/components/site/legal-page";

export const metadata = { title: "AGB" };

export default function Agb() {
  return (
    <LegalPage title="Allgemeine Geschäftsbedingungen" updated="29. November 2026" draft>
      <p>
        Die AGB werden vor dem Start der Bezahlpläne veröffentlicht. Sie regeln unter anderem
        Vertragsschluss, Leistungsumfang, faire Nutzung, Zahlungsbedingungen, Kündigung und Haftung.
      </p>
      <p>
        Bis dahin gilt: Die Nutzung des Baukasten-Plans ist kostenlos und jederzeit kündbar. Der Versand von
        Werbung ohne Einwilligung der Empfänger, gekaufte Adresslisten und rechtswidrige Inhalte sind
        verboten.
      </p>
    </LegalPage>
  );
}
