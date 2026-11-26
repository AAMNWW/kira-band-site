import Battery from "@/components/Battery";
import { ColorProvider } from "@/components/ColorContext";
import Design from "@/components/Design";
import Footer from "@/components/Footer";
import { NotifyForm } from "@/components/Forms";
import Health from "@/components/Health";
import Hero from "@/components/Hero";
import Intelligence from "@/components/Intelligence";
import Nav from "@/components/Nav";
import Record from "@/components/Record";
import Reveal from "@/components/Reveal";
import Specs from "@/components/Specs";
import Ticker from "@/components/Ticker";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#org`,
      name: "Kira ASI Inc.",
      alternateName: "Kira ai",
      url: siteUrl,
      logo: `${siteUrl}/img/logo-black.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      publisher: { "@id": `${siteUrl}/#org` },
      inLanguage: "en",
    },
    {
      "@type": "Product",
      "@id": `${siteUrl}/#product`,
      name: "Kira Band",
      description: siteDescription,
      brand: { "@type": "Brand", name: "Kira" },
      manufacturer: { "@id": `${siteUrl}/#org` },
      image: [`${siteUrl}/img/band-graphite.webp`, `${siteUrl}/img/band-moss.webp`, `${siteUrl}/img/band-sand.webp`, `${siteUrl}/img/hero-band.webp`],
      color: "Graphite, Moss, Sand",
      weight: { "@type": "QuantitativeValue", value: 22, unitCode: "GRM" },
      offers: {
        "@type": "Offer",
        price: "799",
        priceCurrency: "AED",
        availability: "https://schema.org/PreOrder",
        url: `${siteUrl}/#buy`,
        seller: { "@id": `${siteUrl}/#org` },
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Storage", value: "1 GB (about 10 hours of audio)" },
        { "@type": "PropertyValue", name: "Battery", value: "220 mAh, 1.2 h magnetic fast charge" },
        { "@type": "PropertyValue", name: "Water resistance", value: "IP67" },
        { "@type": "PropertyValue", name: "Compatibility", value: "iOS and Android" },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="spk" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2fcf63" stopOpacity=".32" />
            <stop offset="1" stopColor="#2fcf63" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <Nav />

      <ColorProvider>
        <main id="top">
          <Hero />
          <Ticker />
          <Record />
          <Intelligence />
          <Health />
          <Design />
          <Battery />
          <Specs />

          <section className="cta" id="notify" aria-labelledby="cta-h">
            <div className="wrap">
              <p className="eyebrow rv">Coming soon</p>
              <h2 id="cta-h" className="rv d1">
                Be first
                <br />
                on the wrist.
              </h2>
              <p className="lede rv d2">Leave your email and we&apos;ll tell you the day Kira Band ships.</p>
              <NotifyForm />
            </div>
          </section>
        </main>
      </ColorProvider>

      <Footer />
      <Reveal />
    </>
  );
}
