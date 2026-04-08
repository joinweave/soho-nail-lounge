/*
 * SoHo Nail Lounge — Kids Services Page
 * Design: Dark Spa with Gold Accents
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ";

const kidsServices = [
  {
    name: "KIDS PEDICURE",
    price: "$30",
    note: "(8 years old and under)",
    desc: "A fun and gentle pedicure experience for little ones. Includes a warm foot soak, nail shaping, light massage, and choice of regular polish.",
  },
  {
    name: "KIDS MANICURE",
    price: "$20",
    note: "(8 years old and under)",
    desc: "A delightful manicure for young nail enthusiasts. Includes nail shaping, light lotion massage, and choice of regular polish.",
  },
  {
    name: "KIDS MANI-PEDI COMBO",
    price: "$45",
    note: "(8 years old and under)",
    desc: "The complete pampering package for your little one! Includes both the Kids Pedicure and Kids Manicure services.",
  },
  {
    name: "KIDS POLISH CHANGE",
    price: "$12",
    note: "(8 years old and under)",
    desc: "A quick and fun polish change for tiny fingers or toes. Let them pick their favorite color!",
  },
];

export default function KidsServices() {
  return (
    <Layout>
      <PageHero
        title="Kids Services"
        subtitle="For children 8 years old and under"
        imageUrl={`${CDN}/homepage-img2_98e4a567.jpg`}
        imageAlt="Kids nail services at SoHo Nail Lounge"
      />

      <section style={{ background: "#FAFAF8", padding: "4rem 0" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              marginBottom: "3rem",
              padding: "1.5rem 2rem",
              background: "#1C1513",
              borderLeft: "3px solid #C9A96E",
              maxWidth: "600px",
              margin: "0 auto 3rem",
            }}
          >
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "1.05rem",
                color: "white",
                lineHeight: "1.7",
              }}
            >
              All kids services are for children 8 years old and under. We love making little ones feel special and pampered in a safe, fun environment!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ maxWidth: "800px", margin: "0 auto" }}>
            {kidsServices.map((service) => (
              <div key={service.name} className="service-card" style={{ padding: "1.75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.25rem" }}>
                  <h3 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#1C1513", flex: 1, paddingRight: "1rem" }}>
                    {service.name}
                  </h3>
                  <span className="price-tag" style={{ fontSize: "1.3rem", flexShrink: 0 }}>{service.price}</span>
                </div>
                <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.78rem", fontStyle: "italic", color: "#C9A96E", marginBottom: "0.5rem" }}>
                  {service.note}
                </p>
                <div style={{ width: "30px", height: "1px", background: "#C9A96E", marginBottom: "0.75rem" }} />
                <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.875rem", lineHeight: "1.7", color: "#5a4a3a" }}>
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a href="tel:8324910860" className="btn-gold" style={{ display: "inline-block" }}>
              Book Kids Services — (832) 491-0860
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
