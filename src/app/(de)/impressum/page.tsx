import { canonical } from "@/lib/canonical";
import { business } from "@/lib/business";

export const metadata = {
  title: "Impressum",
  description: "Anbieterangaben nach § 5 DDG für First Class Key, Inhaber Güngör Demir, Sindelfingen.",
  ...canonical("/impressum/"),
};

export default function Page() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="space-y-4 text-body text-mist">
      <h1 className="text-heading-3 text-frost">Impressum</h1>

      <h2 className="text-heading-4 text-frost mt-6">Anbieter</h2>
      <p>
        {business.legalName}
        <br />
        {business.address.street}
        <br />
        {business.address.postalCode} {business.address.city}
        <br />
        Deutschland
      </p>

      <h2 className="text-heading-4 text-frost mt-6">Vertreten durch</h2>
      <p>{business.owner}</p>

      <h2 className="text-heading-4 text-frost mt-6">Kontakt</h2>
      <p>
        Telefon: {business.phone}
        <br />
        Telefon: {business.phone2}
        <br />
        E-Mail: {business.email}
      </p>

      <h2 className="text-heading-4 text-frost mt-6">Verantwortlich für den Inhalt</h2>
      <p>
        {business.owner}, Anschrift wie oben.
      </p>

      </div>
    </section>
  );
}
