/*
 * SoHo Nail Lounge — Spa Pedicure Page
 * Design: Dark Spa with Gold Accents
 * Content: Exact copy from existing site
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import BookNowDropdown from "@/components/BookNowDropdown";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ";

const services = [
  {
    name: "CLASSIC PEDICURE",
    price: "$39",
    desc: "Warm bath with sanitize tablet, nail shaping, cuticle trim, and buffing. Includes callus removal treatment, sugar scrub exfoliate dead skin, masque for moisturizing, and warm towel wraps with 6-minute hot stone massage, and regular polish.",
  },
  {
    name: "SOHO DELUXE SPA",
    price: "$49",
    desc: "Warm bath with sanitize tablet, nail shaping, cuticle trim, and buffing. Includes: callus treatment, sugar scrub, masque, moisturizing hot paraffin treatment. Finished with a warm towel wrap with 8-minute hot stone massage, and regular polish.",
  },
  {
    name: "SOHO SIGNATURE SPA",
    price: "$59",
    desc: "Aromatherapy scented neck warmer. Scented bath soak choice of: Lavender, Mint, or Orange. Complete Deluxe Spa finishes with 10-minute hot stone foot massages. Bonus: 8-minute shoulder massage with aromatic scented hot oil and lotion. Choice of Regular Polish.",
  },
  {
    name: "FRESH ORANGE SPA",
    price: "$69",
    desc: "Aromatherapy scented neck warmer. Foot soak in Orange essential oil bath, proceed with full nail care and callus treatment. Includes orange sugar scrub and fresh orange squeeze skin exfoliation, hydrating masque, hot paraffin wax moisturizing and warm towel wrap. 10-minute hot stone massages and finish off with 10-minute shoulder massage. Choice of Regular Polish.",
  },
  {
    name: "MILK & HONEY SPA",
    price: "$69",
    desc: "Milk and Honey foot bath soak while getting a 10-minute shoulder massage with aromatherapy hot oil. Aromatherapy neck warmer and full nail care and callus treatment. Includes a unique Milk & Honey sugar scrub and moisturizing masque, hot paraffin wax and warm towel wraps. finishes with 12-minute hot stone massages. Choice of Regular Polish",
  },
  {
    name: "JELLY OCEAN PEARL",
    price: "$72",
    desc: "The ultimate stress-reliever. Starts with a unique Jelly-like foot soak (high in Calcium & Protein) and a 10-minute shoulder massage. Aromatherapy neck warmer. Full nail care and callus treatments, sugar scrub skin exfoliating, collagen masque moisturizing, and paraffin wax. Warm towels wrap and 12-minute hot stone massage. Choice of Regular Polish.",
  },
];

export default function Pedicure() {
  return (
    <Layout>
      <PageHero
        title="Spa Pedicure"
        imageUrl={`${CDN}/pedicure-hero_143a9145.jpg`}
        imageAlt="Spa pedicure chairs at SoHo Nail Lounge"
      />

      <section style={{ background: "#FAFAF8", padding: "4rem 0" }}>
        <div className="container">
          {/* Pricing note */}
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
                marginBottom: "0.5rem",
              }}
            >
              Shellac/Gel Additional $20+
            </p>
            <p
              style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              w/ Soak Off Add $23
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.name}
                className="service-card"
                style={{ padding: "1.75rem" }}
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
                      fontFamily: "'Raleway', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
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
            <BookNowDropdown variant="gold" label="Book Your Pedicure" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
