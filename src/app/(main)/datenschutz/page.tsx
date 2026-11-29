import Link from "next/link";
import { LegalPage } from "@/components/site/legal-page";
import { SITE } from "@/lib/site";

export const metadata = { title: "Datenschutzerklärung" };

export default function Datenschutz() {
  const l = SITE.legal;
  return (
    <LegalPage title="Datenschutzerklärung" updated="29. November 2026" draft>
      <p>
        Diese Erklärung beschreibt, welche personenbezogenen Daten wir beim Besuch dieser Website und bei
        der Nutzung von {SITE.name} verarbeiten. Die Daten der Newsletter-Empfänger unserer Kunden
        verarbeiten wir als Auftragsverarbeiter; dafür gilt der{" "}
        <Link href="/avv">Auftragsverarbeitungsvertrag</Link>.
      </p>

      <h2>1. Verantwortlicher</h2>
      <p>
        {l.company}, {l.street}, {l.city}. E-Mail: {l.email}
      </p>

      <h2>2. Besuch dieser Website</h2>
      <h3>Server-Logdateien</h3>
      <p>
        Beim Aufruf verarbeitet unser Hosting-Anbieter technisch notwendige Daten (IP-Adresse, Zeitpunkt,
        aufgerufene Seite, Browser-Angaben), um die Website auszuliefern und vor Angriffen zu schützen.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. [Speicherdauer der Logs beim Hoster eintragen.]
      </p>
      <h3>Keine Tracking-Cookies, keine Drittanbieter</h3>
      <p>
        Wir setzen auf dieser Website keine Analyse- oder Marketing-Tools ein und laden keine Inhalte von
        Drittanbietern (auch keine Schriften). Es werden keine Cookies gesetzt, solange du dich nicht
        anmeldest.
      </p>

      <h2>3. Kundenkonto</h2>
      <p>
        Für dein Konto verarbeiten wir E-Mail-Adresse, Passwort (nur als Hash), Firmenname und die von dir
        angelegten Inhalte. Rechtsgrundlage ist die Vertragserfüllung nach Art. 6 Abs. 1 lit. b DSGVO.
        Nach der Anmeldung setzen wir ein technisch notwendiges Sitzungs-Cookie, damit du eingeloggt
        bleibst (§ 25 Abs. 2 Nr. 2 TDDDG). Es enthält keine Tracking-Informationen.
      </p>

      <h2>4. KI-Funktionen</h2>
      <p>
        Wenn du den KI-Redakteur nutzt, verarbeiten wir die öffentlichen Inhalte deiner Webseite und, falls
        verbunden, deiner Social-Media-Konten. Vor der Übermittlung an den KI-Dienstleister entfernen wir
        erkennbare personenbezogene Angaben. Daten deiner Newsletter-Empfänger werden nie an den
        KI-Dienstleister übermittelt. Der Dienstleister darf die Daten nicht zum Training verwenden.
      </p>

      <h2>5. Empfänger und Dienstleister</h2>
      <ul>
        <li>Hosting der Anwendung: Vercel Inc., Region Frankfurt (EU) [AVV/DPA und Übermittlungsgrundlage prüfen]</li>
        <li>Datenbank und Login: Supabase Inc., Region Frankfurt (EU) [AVV/DPA prüfen]</li>
        <li>E-Mail-Versand: Amazon Web Services EMEA SARL, Region Frankfurt (EU) [AVV/DPA prüfen]</li>
        <li>KI-Dienstleister: Mistral AI SAS, Paris (EU) [AVV/DPA abschließen, Training ausschließen]</li>
        <li>Zahlungsabwicklung: Stripe Payments Europe Ltd. [ab Einführung der Bezahlpläne]</li>
      </ul>
      <p>
        Einige Dienstleister haben ihren Hauptsitz in den USA. Soweit dabei Daten in die USA gelangen
        können, stützen wir uns auf den EU-US Data Privacy Framework bzw. Standardvertragsklauseln.
        [Je Anbieter prüfen.]
      </p>

      <h2>6. Speicherdauer</h2>
      <p>
        Wir speichern Daten nur so lange, wie es für den jeweiligen Zweck nötig ist. Kontodaten löschen wir
        30 Tage nach Kündigung, soweit keine gesetzlichen Aufbewahrungspflichten (z. B. für Rechnungen)
        bestehen.
      </p>

      <h2>7. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Schreib uns dazu an {l.email}. Du kannst
        dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren.
      </p>

      <h2>8. Datensicherheit</h2>
      <p>
        Alle Verbindungen sind TLS-verschlüsselt. Daten werden verschlüsselt gespeichert und sind je Kunde
        technisch voneinander getrennt. Zugriffe auf sensible Vorgänge werden protokolliert.
      </p>
    </LegalPage>
  );
}
