# Newsletter-SaaS

DSGVO-konformes E-Mail-Marketing mit KI-Redakteur für kleine Unternehmen.

## Stack
- Next.js (App Router) + TypeScript + Tailwind
- Supabase (Postgres + Auth), Region Frankfurt
- Vercel, Region `fra1`
- Amazon SES, Region `eu-central-1` (ab Woche 2)

## Lokal starten
1. `cp .env.example .env.local` und Supabase-Werte eintragen
2. Migrationen in Supabase ausführen (`supabase/migrations/`), z. B. per `supabase db push`
3. `npm install && npm run dev` → http://localhost:3000

## Datenschutz-Grundsätze
- Alle Kundendaten in der EU; jede Tabelle mit `organization_id` ist per Row-Level-Security abgesichert
- Empfängerdaten gehen nie an die KI
- Double-Opt-in mit Einwilligungsnachweis (`consents`)
- Schreibende Systemaktionen (Ereignisse, Einwilligungen, Versandstatus) nur serverseitig
- Keine externen Schriften oder Tracker im Frontend

## Fahrplan
- Woche 1: Fundament (Login, Mandanten, Kontakte, Import, Formular + DOI, SES-Setup)
- Woche 2: Baukasten + Versand
- Woche 3: KI-Redakteur
- Woche 4: Abrechnung, Missbrauchsschutz, Beta
