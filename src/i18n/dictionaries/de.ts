export type BlockType = "header" | "text" | "image" | "button" | "footer";
export type Block = { id: string; type: BlockType; text: string };
export type Example = {
  id: string;
  label: string;
  brand: string;
  domain: string;
  color: string;
  tone: string;
  tags: string[];
  plan: { date: string; title: string; source: string }[];
  subject: string;
  blocks: Block[];
};

export const de = {
  meta: {
    title: "Briefwerk – Newsletter mit KI-Redakteur, sicher gehostet in Frankfurt",
    description:
      "Die KI liest deine Webseite und Social-Media-Kanäle und legt dir jeden Monat fertige Newsletter vor. Baukasten, Double-Opt-in, Server in Frankfurt.",
  },
  nav: { how: "So funktioniert’s", demo: "Live-Demo", examples: "Beispiele", security: "Sicherheit", pricing: "Preise", login: "Anmelden", cta: "14 Tage testen", language: "Sprache" },
  hero: {
    title: "Newsletter, die sich selbst schreiben.",
    text: "Unser KI-Redakteur liest deine Webseite und deine Social-Media-Kanäle und legt dir jeden Monat fertige Newsletter vor. Du gibst nur noch frei. Sicher gehostet in Frankfurt.",
    trust: ["Keine Kreditkarte", "Server in Frankfurt", "KI aus Europa", "Monatlich kündbar"],
    secondary: "Live-Demo ausprobieren",
  },
  signup: { label: "Deine geschäftliche E-Mail-Adresse", placeholder: "name@deine-firma.de", button: "14 Tage kostenlos testen" },
  product: {
    window: "Monatsplan · Dezember",
    nav: ["Übersicht", "Monatsplan", "Kampagnen", "Kontakte"],
    heading: "3 Vorschläge für Dezember",
    badge: "KI-Redakteur",
    from: "aus",
    ready: "Bereit zur Freigabe",
    draft: "Entwurf",
    footer: "Alle Empfängerdaten bleiben in Frankfurt",
    approve: "Freigeben",
    caption: "Beispielansicht mit fiktiven Daten",
  },
  pains: {
    title: "Du weißt, dass Newsletter wirken. Es fehlt nur die Zeit, sie zu schreiben.",
    items: [
      { q: "„Was soll ich diesen Monat schreiben?“", a: "Die KI liest deine Webseite und deine Posts und schlägt Themen vor, die wirklich zu dir passen." },
      { q: "„Ich komme einfach nicht dazu.“", a: "Jeder Vorschlag ist ein fertiger Entwurf. Lesen, anpassen, freigeben: ein paar Minuten statt eines Abends." },
      { q: "„Ist das überhaupt DSGVO-konform?“", a: "Double-Opt-in, Einwilligungsnachweis, AVV und Server in Frankfurt sind eingebaut, nicht nachträglich angeflanscht." },
    ],
  },
  film: {
    title: "In zehn Sekunden erklärt",
    text: "Von deiner Webseite zum fertigen Newsletter. So arbeitet der KI-Redakteur jeden Monat für dich.",
    captions: [
      "Du gibst deine Webseite an.",
      "Die KI versteht Angebot, Tonfall und Farben.",
      "Jeden Monat liegen fertige Vorschläge im Plan.",
      "Ein Klick: Der Entwurf steht im Baukasten.",
      "Du gibst frei. Wir versenden sicher aus Frankfurt.",
    ],
    chips: ["Café & Frühstück", "Herzlich, per Du", "Familienbetrieb", "Saisonale Kuchen", "Farben: Grün, Creme", "Hannover-List"],
    draftTitle: "Adventsfrühstück: Jetzt Tisch sichern",
    draftButton: "Tisch reservieren",
    safe: ["Double-Opt-in", "Server in Frankfurt", "AVV inklusive"],
    pause: "Pause",
    play: "Abspielen",
  },
  sim: {
    title: "Probier die Analyse aus",
    text: "Gib eine Webseite ein und wähle eine Branche. Du siehst, was der KI-Redakteur daraus macht: Markenprofil, Monatsplan und fertiger Entwurf.",
    note: "Simulation mit Beispieldaten. Im Produkt analysiert die KI deine echte Webseite.",
    urlLabel: "Webseite",
    industry: "Branche",
    start: "Analyse starten",
    again: "Neu starten",
    steps: ["Webseite wird geladen", "Seiten und Angebote erkannt", "Tonfall bestimmt", "Markenfarben übernommen", "Monatsplan erstellt"],
    profile: "Markenprofil",
    tone: "Tonfall",
    color: "Markenfarbe",
    plan: "Monatsplan",
    open: "Entwurf im Baukasten öffnen",
  },
  builder: {
    title: "Der Baukasten",
    text: "Jeder Entwurf bleibt frei bearbeitbar. Klick auf einen Block, ändere den Text, wechsle die Farbe oder schalte auf die Handy-Ansicht.",
    note: "Demo zum Ausprobieren. Änderungen werden nicht gespeichert.",
    blocks: "Blöcke",
    add: "Block hinzufügen",
    types: { header: "Überschrift", text: "Text", image: "Bild", button: "Button", footer: "Fußzeile" },
    edit: "Text bearbeiten",
    up: "Nach oben",
    down: "Nach unten",
    remove: "Entfernen",
    color: "Markenfarbe",
    desktop: "Desktop",
    mobile: "Handy",
    subject: "Betreff",
    newText: "Neuer Textabschnitt. Klick hier und schreib los.",
    newButton: "Mehr erfahren",
    newImage: "Bild aus deiner Webseite",
    unsubscribe: "Abmelden",
  },
  gallery: {
    title: "So sehen Newsletter mit Briefwerk aus",
    text: "Vier Beispiele aus unterschiedlichen Branchen, jeweils aus den Inhalten der Webseite entstanden.",
    note: "Beispiele mit fiktiven Unternehmen.",
  },
  features: {
    title: "Alles, was ein guter Newsletter braucht. Nichts, was dich aufhält.",
    heartLabel: "Das Herzstück",
    heartTitle: "Der KI-Redakteur",
    heartText: "Er kennt dein Angebot, deinen Tonfall und deine Farben. Jeden Monat schlägt er dir Themen vor, schreibt die Entwürfe und erinnert dich an die Freigabe.",
    heartList: ["Markenprofil aus deiner Webseite", "Vorschläge mit Quelle, keine erfundenen Fakten", "Newsletter in vielen Sprachen"],
    items: [
      { title: "Webseiten- und Social-Media-Prüfung", text: "Wir prüfen deine Quellen regelmäßig auf Neues: ein neues Angebot, geänderte Öffnungszeiten, ein Post, der gut ankam." },
      { title: "Monatsplanung", text: "Zum Monatsanfang liegt ein Plan mit Themen und Terminen bereit, inklusive Feiertagen und Saison." },
      { title: "Automatische Entwürfe", text: "Text, Bilder aus deinen Quellen, Buttons und drei Betreffzeilen zur Auswahl, in deinen Markenfarben." },
      { title: "Baukasten", text: "Alles bleibt frei bearbeitbar: Blöcke verschieben, Texte ändern, Vorschau für Handy und Desktop." },
      { title: "Saubere Listen", text: "Import mit Prüfung auf ungültige und doppelte Adressen. Abgemeldete bleiben abgemeldet. Export jederzeit." },
      { title: "Zustellung im Posteingang", text: "Ein Assistent richtet deine Absender-Domain mit SPF, DKIM und DMARC ein, damit deine Mails nicht im Spam landen." },
    ],
  },
  security: {
    title: "Sicherheit ist bei uns kein Aufpreis",
    text: "Du bist für die Daten deiner Kunden verantwortlich. Wir schützen sie in jeder Schicht, in jedem Plan.",
    items: [
      { title: "Zwei Schritte bei jeder Anmeldung", text: "Nach dem Passwort bestätigst du per E-Mail. Ein gestohlenes Passwort allein öffnet dein Konto nicht." },
      { title: "Durchgesetzt in der Datenbank", text: "Selbst wer unsere Oberfläche umgeht, sieht ohne zweiten Schritt keine Kundendaten." },
      { title: "Europäische KI ohne Empfängerdaten", text: "Mistral AI aus Frankreich liest nur deine öffentlichen Inhalte, nie deine Kontaktliste." },
      { title: "Keine Tracker, keine Fremdskripte", text: "Keine Analyse-Tools, keine Werbe-Pixel, keine Schriften von Drittanbietern. Auch nicht auf dieser Seite." },
    ],
    layersLabel: "Schutzschichten von außen nach innen",
    layers: [
      { name: "Dein Konto", detail: "Passwort plus Bestätigung per E-Mail bei jeder Anmeldung" },
      { name: "Die Anwendung", detail: "Strenge Content-Security-Policy, verschlüsselte Verbindungen, keine Drittanbieter-Skripte" },
      { name: "Die Datenbank", detail: "Verschlüsselt gespeichert in Frankfurt, jede Firma technisch getrennt" },
      { name: "Die Daten deiner Empfänger", detail: "Nur für dich sichtbar. Die KI bekommt sie nie zu sehen." },
    ],
  },
  compare: {
    title: "Was du bei uns anders bekommst",
    typical: "Bei vielen Anbietern",
    ours: "Bei uns",
    rows: [
      { topic: "Abrechnung", typical: "Nach allen gespeicherten Kontakten", ours: "Nur aktive Kontakte" },
      { topic: "Inhalte", typical: "Du schreibst jeden Newsletter selbst", ours: "Fertige Entwürfe aus deinen eigenen Inhalten" },
      { topic: "Bei Auffälligkeiten", typical: "Konto oft ohne Erklärung gesperrt", ours: "Versand pausiert, du bekommst Ursache und Lösung" },
      { topic: "Datenstandort", typical: "Häufig USA oder unklar", ours: "Frankfurt am Main" },
      { topic: "Anmeldung", typical: "Meist nur Passwort", ours: "Passwort plus Bestätigung per E-Mail" },
    ],
  },
  pricing: {
    title: "Du zahlst nur für aktive Kontakte",
    text: "Jedes Konto startet mit 14 Tagen Pro, ohne Kreditkarte. Danach wählst du deinen Plan oder bleibst kostenlos. Preise monatlich, zzgl. MwSt.",
    perMonth: "/ Monat",
    recommended: "Empfohlen",
    cta: "Testphase starten",
    footnote: "Größere Listen: je weitere 5.000 Kontakte 15 € pro Monat. *Faire Nutzung: bis zu 12 Mails pro Kontakt und Monat.",
    plans: [
      { name: "Gratis", price: "0 €", contacts: "bis 250 Kontakte", features: ["1.000 Mails pro Monat", "Baukasten und Vorlagen", "Hinweis im Footer"] },
      { name: "Start", price: "7 €", contacts: "bis 1.000 Kontakte", features: ["Unbegrenzte Kampagnen*", "KI-Schreibhilfe und Betreffzeilen", "Ohne Hinweis im Footer"] },
      { name: "Plus", price: "19 €", contacts: "bis 2.500 Kontakte", features: ["Alles aus Start", "KI-Markenprofil aus deiner Webseite", "Monatsplan und fertige Entwürfe"], highlight: true },
      { name: "Pro", price: "39 €", contacts: "bis 5.000 Kontakte", features: ["Alles aus Plus", "Instagram und Facebook als Quelle", "Autopilot und mehrsprachig", "5 Teammitglieder"] },
    ],
  },
  faq: {
    title: "Häufige Fragen",
    items: [
      { q: "Was passiert nach den 14 Tagen?", a: "Du entscheidest. Ohne Upgrade wechselt dein Konto automatisch in den Gratis-Plan. Nichts wird abgebucht, deine Daten bleiben erhalten." },
      { q: "Verschickt die KI etwas ohne mich?", a: "Nein. Jeder Newsletter braucht deine Freigabe." },
      { q: "In welchen Sprachen funktioniert das?", a: "Die Oberfläche gibt es auf Deutsch, Englisch und Türkisch. Newsletter schreibt die KI in vielen Sprachen, auf Wunsch auch mehrsprachig an dieselbe Liste." },
      { q: "Wie sicher ist mein Konto?", a: "Jede Anmeldung braucht dein Passwort und eine Bestätigung per E-Mail. Die Datenbank prüft das selbst, deine Daten liegen verschlüsselt in Frankfurt." },
      { q: "Kann ich meine Kontakte mitnehmen?", a: "Ja, per CSV-Import mit Prüfung. Exportieren kannst du jederzeit." },
    ],
  },
  close: {
    title: "Dein erster Entwurf ist in zehn Minuten fertig.",
    text: "Registrieren, Webseite angeben, Vorschlag ansehen. Kostenlos, ohne Kreditkarte, jederzeit kündbar.",
    steps: [
      { t: "Konto anlegen", d: "E-Mail und Passwort, Bestätigung per Mail." },
      { t: "Webseite angeben", d: "Die KI erstellt dein Markenprofil." },
      { t: "Ersten Entwurf erhalten", d: "Ansehen, anpassen, freigeben." },
    ],
  },
  footer: {
    claim: "Newsletter mit KI-Redakteur. Daten in Frankfurt, KI aus Europa.",
    legal: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutzerklärung",
    terms: "AGB",
    dpa: "Auftragsverarbeitung (AVV)",
  },
  mobileCta: "14 Tage kostenlos testen",
  examples: [
    {
      id: "cafe",
      label: "Café",
      brand: "Café Lindner",
      domain: "cafe-lindner.de",
      color: "#2f5d50",
      tone: "Herzlich, per Du",
      tags: ["Frühstück & Kuchen", "Familienbetrieb", "Saisonale Angebote"],
      plan: [
        { date: "3. Dez", title: "Adventsfrühstück: Tisch sichern", source: "Instagram-Post" },
        { date: "15. Dez", title: "Öffnungszeiten zwischen den Jahren", source: "Neue Seite" },
        { date: "19. Dez", title: "Gutscheine als Last-Minute-Geschenk", source: "Saison" },
      ],
      subject: "Adventsfrühstück bei uns: Jetzt Tisch sichern",
      blocks: [
        { id: "c1", type: "header", text: "Adventsfrühstück im Café Lindner" },
        { id: "c2", type: "text", text: "Hallo {Vorname}, ab dem 6. Dezember gibt es jeden Sonntag unser Adventsfrühstück mit hausgemachtem Stollen, Bratapfel-Porridge und heißem Kakao." },
        { id: "c3", type: "image", text: "Frühstückstisch mit Stollen" },
        { id: "c4", type: "button", text: "Tisch reservieren" },
        { id: "c5", type: "footer", text: "Café Lindner · Lister Meile 12 · Hannover" },
      ],
    },
    {
      id: "craft",
      label: "Handwerk",
      brand: "Elektro Yilmaz",
      domain: "elektro-yilmaz.de",
      color: "#1f4fa3",
      tone: "Sachlich, per Sie",
      tags: ["Elektroinstallation", "Wallboxen", "Notdienst"],
      plan: [
        { date: "5. Dez", title: "Förderung für Wallboxen 2027", source: "Neue Seite" },
        { date: "12. Dez", title: "Sicher durch die Weihnachtsbeleuchtung", source: "Saison" },
        { date: "20. Dez", title: "Notdienst über die Feiertage", source: "Öffnungszeiten" },
      ],
      subject: "Wallbox-Förderung 2027: Jetzt Termin sichern",
      blocks: [
        { id: "e1", type: "header", text: "Ihre Wallbox mit Förderung" },
        { id: "e2", type: "text", text: "Guten Tag {Vorname}, für 2027 gibt es neue Fördermöglichkeiten für private Ladestationen. Wir prüfen Ihren Hausanschluss und kümmern uns um den Antrag." },
        { id: "e3", type: "image", text: "Wallbox an einer Hauswand" },
        { id: "e4", type: "button", text: "Beratungstermin anfragen" },
        { id: "e5", type: "footer", text: "Elektro Yilmaz GmbH · Meisterbetrieb seit 2009" },
      ],
    },
    {
      id: "shop",
      label: "Online-Shop",
      brand: "Nordlicht Kerzen",
      domain: "nordlicht-kerzen.de",
      color: "#8a4b2a",
      tone: "Warm, verspielt",
      tags: ["Handgemachte Kerzen", "Naturwachs", "Geschenksets"],
      plan: [
        { date: "1. Dez", title: "Neue Winterdüfte sind da", source: "Neue Produkte" },
        { date: "10. Dez", title: "Geschenksets bis 30 €", source: "Shop-Kategorie" },
        { date: "18. Dez", title: "Letzter Versandtag vor Weihnachten", source: "Versandinfo" },
      ],
      subject: "Neu: Unsere drei Winterdüfte",
      blocks: [
        { id: "s1", type: "header", text: "Drei neue Winterdüfte" },
        { id: "s2", type: "text", text: "Hallo {Vorname}, Zimt & Orange, Tannenwald und Vanille-Schnee: von Hand gegossen aus Rapswachs, mit Baumwolldocht." },
        { id: "s3", type: "image", text: "Drei Kerzen im Winterlicht" },
        { id: "s4", type: "button", text: "Jetzt entdecken" },
        { id: "s5", type: "footer", text: "Nordlicht Kerzen · Kostenloser Versand ab 40 €" },
      ],
    },
    {
      id: "fitness",
      label: "Fitness",
      brand: "Kraftwerk Studio",
      domain: "kraftwerk-studio.de",
      color: "#b3261e",
      tone: "Motivierend, direkt",
      tags: ["Kurse", "Personal Training", "Probetraining"],
      plan: [
        { date: "2. Dez", title: "Neuer Kurs: Mobility am Morgen", source: "Kursplan" },
        { date: "14. Dez", title: "Fit durch die Feiertage", source: "Instagram-Post" },
        { date: "28. Dez", title: "Neujahrs-Angebot: 2 Wochen gratis", source: "Aktion" },
      ],
      subject: "Neu im Kursplan: Mobility am Morgen",
      blocks: [
        { id: "f1", type: "header", text: "Starte beweglich in den Tag" },
        { id: "f2", type: "text", text: "Hey {Vorname}, ab Montag gibt es jeden Morgen um 7 Uhr unseren neuen Mobility-Kurs. 30 Minuten, kein Equipment, für alle Level." },
        { id: "f3", type: "image", text: "Kursraum am Morgen" },
        { id: "f4", type: "button", text: "Platz buchen" },
        { id: "f5", type: "footer", text: "Kraftwerk Studio · Mo–Fr 6–23 Uhr" },
      ],
    },
  ] as Example[],
};

export type Dict = typeof de;
