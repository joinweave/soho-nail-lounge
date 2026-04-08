/*
 * SoHo Nail Lounge — Facials & Eyelashes Page
 * Design: Dark Spa with Gold Accents
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const facials = [
  {
    name: "CLASSIC FACIAL",
    price: "$60",
    desc: "The perfect introduction to facial care. Includes deep cleansing, exfoliation, steam, extractions (if needed), a customized mask, toning, and moisturizing. Leaves skin refreshed and glowing.",
  },
  {
    name: "DELUXE FACIAL",
    price: "$80",
    desc: "An elevated experience. Everything in the Classic Facial plus a specialized serum treatment, eye treatment, and extended massage for face, neck, and décolletage. Perfect for all skin types.",
  },
  {
    name: "MICRODERMABRASION",
    price: "$90",
    desc: "Resurface and renew. This non-invasive treatment uses fine crystals to gently exfoliate the outer layer of skin, reducing fine lines, sun damage, and uneven texture. Includes a hydrating mask finish.",
  },
  {
    name: "BACK FACIAL",
    price: "$70",
    desc: "Give your back the attention it deserves. Includes deep cleansing, exfoliation, steam, extractions, mask, and moisturizing treatment for the back area.",
  },
];

const eyelashes = [
  {
    name: "CLASSIC LASH EXTENSIONS",
    price: "$120",
    desc: "One extension applied to each natural lash for a natural, mascara-like effect. Perfect for everyday wear.",
  },
  {
    name: "VOLUME LASH EXTENSIONS",
    price: "$150",
    desc: "Multiple lightweight extensions applied to each natural lash for a fuller, more dramatic look. Ideal for special occasions.",
  },
  {
    name: "LASH FILL (2 WEEKS)",
    price: "$65",
    desc: "Maintain your lash extensions with a 2-week fill to replace any lashes that have naturally shed.",
  },
  {
    name: "LASH FILL (3 WEEKS)",
    price: "$80",
    desc: "A more comprehensive fill for lashes that are 3 weeks old. Replaces shed lashes and refreshes the overall look.",
  },
  {
    name: "LASH REMOVAL",
    price: "$25",
    desc: "Safe and gentle removal of lash extensions by a trained technician.",
  },
];

function ServiceCard({ name, price, desc }: { name: string; price: string; desc: string }) {
  return (
    <div className="service-card" style={{ padding: "1.75rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
        <h3 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#1C1513", flex: 1, paddingRight: "1rem" }}>
          {name}
        </h3>
        <span className="price-tag" style={{ fontSize: "1.3rem", flexShrink: 0 }}>{price}</span>
      </div>
      <div style={{ width: "30px", height: "1px", background: "#C9A96E", marginBottom: "0.75rem" }} />
      <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.875rem", lineHeight: "1.7", color: "#5a4a3a" }}>
        {desc}
      </p>
    </div>
  );
}

export default function FacialsEyelashes() {
  return (
    <Layout>
      <PageHero
        title="Facials & Eyelashes"
        imageUrl="https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ/manicure-hero_a342e8a4.jpg"
        imageAlt="Facial and eyelash services at SoHo Nail Lounge"
      />

      <section style={{ background: "#FAFAF8", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C9A96E", marginBottom: "0.5rem" }}>
              Skin Care
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 400, color: "#1C1513" }}>
              Facial Treatments
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facials.map((s) => <ServiceCard key={s.name} {...s} />)}
          </div>

          <div style={{ textAlign: "center", margin: "4rem 0 2.5rem" }}>
            <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C9A96E", marginBottom: "0.5rem" }}>
              Lash Services
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 400, color: "#1C1513" }}>
              Eyelash Extensions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eyelashes.map((s) => <ServiceCard key={s.name} {...s} />)}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a href="tel:8324910860" className="btn-gold" style={{ display: "inline-block" }}>
              Book Your Appointment — (832) 491-0860
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
