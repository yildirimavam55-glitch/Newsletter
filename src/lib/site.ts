/** Zentrale Website-Angaben. Name ist ein Arbeitstitel – hier an einer Stelle änderbar.
 *  Alle Werte in eckigen Klammern MÜSSEN vor dem Launch ersetzt werden (Impressumspflicht § 5 DDG). */
export const SITE = {
  name: "Briefwerk",
  claim: "Newsletter mit KI-Redakteur, DSGVO-sicher aus Deutschland",
  legal: {
    company: "[Firmenname bzw. Vor- und Nachname]",
    representative: "[Vertretungsberechtigte Person]",
    street: "[Straße und Hausnummer]",
    city: "[PLZ Ort]",
    country: "Deutschland",
    email: "[kontakt@deine-domain.de]",
    phone: "[Telefonnummer]",
    register: "[Registergericht und Registernummer, falls vorhanden]",
    vatId: "[USt-IdNr. nach § 27a UStG, falls vorhanden]",
  },
} as const;

export const PLANS = [
  { name: "Gratis", price: "0 €", contacts: "bis 250 Kontakte", features: ["1.000 Mails pro Monat", "Baukasten und Vorlagen", "Hinweis im Footer"] },
  { name: "Start", price: "7 €", contacts: "bis 1.000 Kontakte", features: ["Unbegrenzte Kampagnen*", "KI-Schreibhilfe und Betreffzeilen", "Ohne Hinweis im Footer"] },
  { name: "Plus", price: "19 €", contacts: "bis 2.500 Kontakte", features: ["Alles aus Start", "KI-Markenprofil aus deiner Webseite", "Monatsplan und fertige Entwürfe"], highlight: true },
  { name: "Pro", price: "39 €", contacts: "bis 5.000 Kontakte", features: ["Alles aus Plus", "Instagram und Facebook als Quelle", "Autopilot und mehrsprachig", "5 Teammitglieder"] },
] as const;
