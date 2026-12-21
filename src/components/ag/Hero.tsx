import Link from 'next/link';
import { SITE_CONFIG } from './agConfig';
import styles from './Hero.module.css';

interface HeroProps {
  city?: string;
  /** Base path without extension; -828.webp and -1800.webp variants must exist. */
  heroImage?: string;
}

export default function Hero({ city, heroImage }: HeroProps) {
  const displayCity = city ?? 'Sindelfingen';

  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        {heroImage && (
          // Plain <img> with srcset: the hero photo is the LCP element, so it is
          // rendered visible from the first paint instead of fading in.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${heroImage}-1800.webp`}
            srcSet={`${heroImage}-828.webp 828w, ${heroImage}-1800.webp 1800w`}
            // object-cover in a 100svh box: on screens narrower than the photo's
            // 3:2 ratio the photo is scaled to the height, so it needs 150vh of
            // width, not 100vw. "100vw" made phones pick the blurry 828 file.
            sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
            alt="Türöffnung an einer Wohnungstür durch First Class Key"
            fetchPriority="high"
            className={`${styles.bgImage} h-full w-full object-cover`}
          />
        )}
        <div className={styles.bgOverlay} />
      </div>

      <div className={styles.badge} aria-label="Anfrage zur Türöffnung">
        <span className={styles.liveDot} aria-hidden="true" />
        {`Schlüsseldienst & Sicherheitstechnik in ${displayCity}`}
      </div>

      <div className={styles.content}>
        <div className={styles.bottomGrid}>
          {/* line-height .95, not the module's .85: uppercase Ä/Ö/Ü clip at .85.
              Soft hyphen: the module sets overflow-wrap:break-word, which otherwise
              splits long uppercase words mid-word. */}
          <h1
            className={`${styles.heading} min-[992px]:!text-[min(8.4vw,9rem)]`}
            style={{ lineHeight: 0.95 }}
          >
            Schlüssel&shy;dienst in<br />
            {displayCity}.
          </h1>
          <div className={styles.descWrapper}>
            <div className={styles.descInner}>
              <p className={styles.desc}>
                {`Ihr Schlüsseldienst in ${displayCity}: Türöffnung, Schlüsselservice und Sicherheitstechnik. Verfügbarkeit, Anfahrt und Gesamtpreis besprechen wir vor dem Auftrag.`}
              </p>
              <Link href="/kontakt" className={styles.ctaLink}>
                Türöffnung anfragen
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.phoneContainer}>
        {/*
          The module's clamp(6.5rem, 24vw, 24rem) is tuned to the Dutch number's length;
          at 24vw this string renders ~115vw wide and gets clipped by the container's
          overflow:hidden. The container is 100% wide with 5% padding each side, so a
          plain vw value (no clamp) fills exactly 90vw at every viewport width —
          mobile, tablet and desktop alike. Set inline because the CSS module is
          checksum-locked by scripts/check-site.mjs.
        */}
        <a
          href={SITE_CONFIG.phoneHref}
          className={styles.phoneNumber}
          style={{ fontSize: '17.8vw' }}
          aria-label={`Jetzt anrufen: ${SITE_CONFIG.phoneDisplay}`}
        >
          {SITE_CONFIG.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
