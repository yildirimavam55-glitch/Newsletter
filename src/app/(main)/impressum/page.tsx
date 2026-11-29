import { LegalPage } from "@/components/site/legal-page";
import { SITE } from "@/lib/site";

export const metadata = { title: "Impressum" };

export default function Impressum() {
  const l = SITE.legal;
  return (
    <LegalPage title="Impressum" updated="29. November 2026" draft>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {l.company}
        <br />
        {l.street}
        <br />
        {l.city}
        <br />
        {l.country}
      </p>
      <p>Vertreten durch: {l.representative}</p>
      <h2>Kontakt</h2>
      <p>
        Telefon: {l.phone}
        <br />
        E-Mail: {l.email}
      </p>
      <h2>Register und Umsatzsteuer</h2>
      <p>{l.register}</p>
      <p>Umsatzsteuer-Identifikationsnummer: {l.vatId}</p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        {l.representative}, {l.street}, {l.city}
      </p>
      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </LegalPage>
  );
}
