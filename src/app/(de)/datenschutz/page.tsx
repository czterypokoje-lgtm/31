import { canonical } from "@/lib/canonical";
import { business } from "@/lib/business";

export const metadata = {
  title: "Datenschutz",
  description:
    "Datenschutzerklärung von First Class Key in Sindelfingen: welche personenbezogenen Daten beim Besuch dieser Website verarbeitet werden.",
  ...canonical("/datenschutz/"),
};

const sections: [string, string][] = [
  [
    "Verantwortlicher",
    `${business.legalName}, ${business.address.street}, ${business.address.postalCode} ${business.address.city}. Telefon ${business.phone}, E-Mail ${business.email}.`,
  ],
  [
    "Hosting",
    "Diese Website wird bei der Vercel Inc. (USA) gehostet. Beim Aufruf werden technisch notwendige Verbindungsdaten verarbeitet: IP-Adresse, Zeitpunkt, abgerufene Seite und Browserkennung. Das dient dem sicheren und stabilen Betrieb (Art. 6 Abs. 1 lit. f DSGVO).",
  ],
  [
    "Anrufe und Anfragen",
    business.web3formsKey
      ? "Wenn Sie anrufen oder schreiben, verarbeiten wir Ihre Angaben, um Ihr Anliegen zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO). Das Anfrageformular bietet zwei Wege: Mit „Anfrage senden“ werden Ihre Angaben per E-Mail an uns übermittelt (siehe „Kontaktformular per E-Mail“). Mit „Per WhatsApp anfragen“ stellt Ihr Browser die Nachricht zusammen und übergibt sie an WhatsApp oder Ihre SMS-App; wir erhalten sie erst, wenn Sie sie dort absenden."
      : "Wenn Sie anrufen oder schreiben, verarbeiten wir Ihre Angaben, um Ihr Anliegen zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO). Das Anfrageformular überträgt nichts an unseren Server: Ihr Browser stellt die Nachricht zusammen und übergibt sie an WhatsApp oder Ihre SMS-App. Wir erhalten sie erst, wenn Sie sie dort absenden.",
  ],
  ...(business.web3formsKey
    ? ([
        [
          "Kontaktformular per E-Mail",
          `Wählen Sie „Anfrage senden“, übermittelt Ihr Browser die Formularangaben (Anliegen, Einsatzort, Name, Telefon, optional E-Mail und Nachricht) an den Formulardienst Web3Forms (web3forms.com). Der Dienst leitet sie als E-Mail an ${business.email} weiter. Dabei werden auch Verbindungsdaten wie Ihre IP-Adresse verarbeitet; eine Übermittlung in Länder außerhalb der EU ist möglich. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Nutzung ist freiwillig, Sie erreichen uns auch per Telefon oder WhatsApp.`,
        ],
      ] as [string, string][])
    : []),
  [
    "WhatsApp",
    "Bei Kontakt über WhatsApp verarbeitet die WhatsApp Ireland Ltd. Ihre Telefonnummer und Kommunikationsdaten; eine Übermittlung in die USA ist möglich. Die Nutzung ist freiwillig, Sie erreichen uns auch per Telefon.",
  ],
  [
    "Google Maps",
    "Die Karte auf der Kontaktseite wird erst geladen, wenn Sie auf „Karte laden“ klicken. Dann erhält Google Verbindungsdaten einschließlich Ihrer IP-Adresse. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).",
  ],
  [
    "Cookies und Statistik",
    "Ihre Cookie-Entscheidung speichern wir lokal in Ihrem Browser. Nur wenn Sie „Akzeptieren“ wählen, laden wir den Google Tag Manager und darüber Google Analytics 4 (Google Ireland Ltd.). Verarbeitet werden unter anderem aufgerufene Seiten, Klicks auf Telefon, SMS und WhatsApp, das Absenden des Anfrageformulars (ohne dessen Inhalt) sowie Geräteinformationen; eine Übermittlung in die USA ist möglich. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Sie können sie jederzeit über „Cookie-Einstellungen“ am Seitenende widerrufen.",
  ],
  [
    "Ihre Rechte",
    "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine Einwilligung können Sie jederzeit widerrufen. Außerdem können Sie sich beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg beschweren.",
  ],
];

export default function Page() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="space-y-4 text-body text-mist">
        <h1 className="text-heading-3 text-frost">Datenschutz</h1>
        {sections.map(([heading, text]) => (
          <div key={heading}>
            <h2 className="text-heading-4 text-frost mt-6">{heading}</h2>
            <p className="mt-2">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
