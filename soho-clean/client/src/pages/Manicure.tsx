/*
 * SoHo Nail Lounge — Spa Manicure Page
 * Design: Dark Spa with Gold Accents
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ";

const services = [
  {
    name: "EXPRESS MANICURE",
    price: "$20",
    desc: "Soaked in warm soapy water. Nails gently shaped and buffed, cuticle trimmed, then Light Lotion hands massages. Choice of regular polish.",
  },
  {
    name: "Shellac/Gel Manicure",
    price: "$40",
    desc: "Soaked in warm soapy water. Nails gently shaped and buffed, cuticle trimmed, then Light Lotion hands massages. Choice of regular polish.",
    isSubItem: true,
  },
  {
    name: "CLASSIC MANICURE",
    price: "$29",
    desc: "Soaked in warm soapy water. Nails gently shaped and buffed, cuticle trimmed. Skin is moisturized and soften with paraffin wax soaks. Relaxing massages with lotion. Finish up with hot towels. Choice of regular polish.",
  },
  {
    name: "SOHO DELUXE MANICURE",
    price: "$40",
    desc: "Soaked in warm soapy water. Nails gently shaped and buffed, cuticle trimmed. Exfoliation treatment with sugar scrub and collagen mask. Deep massage with Shea Butter. Skin is moisturized and soften with paraffin wax and Hot towel wraps. Choice of polish.",
  },
];

export default function Manicure() {
  return (
    <Layout>
      <PageHero
        title="Spa Manicure"
        imageUrl={`${CDN}/manicure-hero_a342e8a4.jpg`}
        imageAlt="Spa manicure at SoHo Nail Lounge"
      />

      <section style={{ background: "#FAFAF8", padding: "4rem 0" }}>
        <div className="container">
          <div
            style={{
              textAlign: "center",
              marginBottom: "3rem",
              padding: "1.5rem",
              background: "#1C1513",
              borderLeft: "3px solid #C9A96E",
            }}
          >
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "1.1rem",
                color: "white",
              }}
            >
              Shellac/Gel add $20+
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.name}
                className="service-card"
                style={{
                  padding: "1.75rem",
                  borderLeft: service.isSubItem ? "3px solid rgba(201,169,110,0.3)" : "none",
                  marginLeft: service.isSubItem ? "1rem" : "0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "0.75rem",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: service.isSubItem ? "'Open Sans', sans-serif" : "'Raleway', sans-serif",
                      fontWeight: 700,
                      fontSize: service.isSubItem ? "0.95rem" : "0.8rem",
                      letterSpacing: service.isSubItem ? "0" : "0.1em",
                      textTransform: service.isSubItem ? "none" : "uppercase",
                      color: "#1C1513",
                      flex: 1,
                      paddingRight: "1rem",
                    }}
                  >
                    {service.name}
                  </h3>
                  <span className="price-tag" style={{ fontSize: "1.3rem", flexShrink: 0 }}>
                    {service.price}
                  </span>
                </div>
                <div
                  style={{
                    width: "30px",
                    height: "1px",
                    background: "#C9A96E",
                    marginBottom: "0.75rem",
                  }}
                />
                <p
                  style={{
                    fontFamily: "'Open Sans', sans-serif",
                    fontSize: "0.875rem",
                    lineHeight: "1.7",
                    color: "#5a4a3a",
                  }}
                >
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a href="tel:8324910860" className="btn-gold" style={{ display: "inline-block" }}>
              Book Your Manicure — (832) 491-0860
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
