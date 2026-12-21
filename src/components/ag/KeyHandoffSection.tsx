import Image from 'next/image';
import { business } from '@/lib/business';
import FadeIn from './FadeIn';

export default function KeyHandoffSection() {
  return (
    <section className="border-t border-line bg-navy-surface px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-center">
        <FadeIn>
          <div className="overflow-hidden rounded-sm">
            <Image
              src="/demir/gallery-door.webp"
              alt="Geöffnete Wohnungstür nach der Türöffnung"
              width={1600}
              height={2400}
              sizes="500px"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-eyebrow text-signal-orange mb-2">Direkt beim Inhaber</p>
          <h2 className="text-heading-2 text-frost mb-4">Ein Ansprechpartner, ein besprochener Preis.</h2>
          <p className="text-body text-mist mb-8">
            {`${business.name} bespricht den Türzustand und den voraussichtlichen Gesamtpreis zuerst am Telefon, bevor ein Termin vereinbart wird.`}
          </p>
          <div className="flex gap-10">
            <div>
              <span
                style={{ fontFamily: 'var(--font-big-shoulders)' }}
                className="block text-3xl font-black text-signal-orange"
              >
                {business.address.city}
              </span>
              <span className="text-mono text-mist">Geschäftssitz</span>
            </div>
            <div>
              <span
                style={{ fontFamily: 'var(--font-big-shoulders)' }}
                className="block text-3xl font-black text-signal-orange"
              >
                {business.familyBusinessYears}
              </span>
              <span className="text-mono text-mist">Jahre Familienbetrieb</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
