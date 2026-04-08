/*
 * SoHo Nail Lounge — Nails Specialty Page
 * Design: Dark Spa with Gold Accents
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ";

interface ServiceGroup {
  title: string;
  note?: string;
  items: { name: string; price: string; sub?: boolean }[];
  footer?: string;
}

const serviceGroups: ServiceGroup[] = [
  {
    title: "DIP POWDER (Regular Length)",
    note: "***ADD $5 for Nail Tips Extensions***",
    items: [
      { name: "Dip on Natural Nails", price: "$45+" },
      { name: "Dip w/Tips/Extension Added", price: "$50+" },
      { name: "Dip Ombre", price: "$55+" },
      { name: "Dip Clear w/ Gel", price: "$55+" },
      { name: "Change New Color Dip", price: "$50+" },
      { name: "Change New Color Dip With Tips", price: "$55+" },
      { name: "Long/Extra Long", price: "$5–$25" },
    ],
    footer: "(3 or More Colors add +$10)",
  },
  {
    title: "NEW GEL SYSTEM",
    note: "***ADD $5 for Nail Tips Extensions***",
    items: [
      { name: "Gel-X — FullSet / Refills", price: "$70+ / $60+" },
      { name: "Builder Gel (BIAG) — FullSet / Refills", price: "$65+ / $60+" },
      { name: "TAP Gel — FullSet / Refills", price: "$65+ / $60+" },
    ],
    footer: "**TAP/BIAG add Gel polish additional $5",
  },
  {
    title: "FULL SET (No Extension)",
    note: "***ADD $5 for Nail Tips Extensions***\nAcrylic powder using brush and liquids",
    items: [
      { name: "Overlay w/ Regular Polish", price: "$48 & Up" },
      { name: "w/ Gel Polish", price: "$55 & Up", sub: true },
      { name: "Solar White/Pearl Tips", price: "$50 & Up" },
      { name: "Solar Pink & White", price: "$55 & Up" },
      { name: "Color Powder", price: "$48 & Up" },
      { name: "Glitter Powder", price: "$48 & Up" },
      { name: "Ombre (2 Colors) Powder", price: "$55 & Up" },
    ],
  },
  {
    title: "RE-FILLS (Reg. Length)",
    note: "Acrylic powder using brush and liquids",
    items: [
      { name: "w/ Regular Polish", price: "$40+" },
      { name: "w/ Gel Polish", price: "$50+" },
      { name: "Pink Only (Buff/Clear topcoat)", price: "$40+" },
      { name: "Solar Pink & White", price: "$55 & Up" },
      { name: "Same Powder Color Refills", price: "$45+" },
      { name: "Any 2 Colors Refill", price: "$58+" },
      { name: "Ombre (2 Pink & White)", price: "$55+" },
      { name: "2 any other color Ombre", price: "$58+" },
    ],
    footer: "****(Add $10 to Change Color/Glitter/or White powder)\n(Color/Glitter powder MUST be darker than original)",
  },
  {
    title: "POLISH CHANGE",
    items: [
      { name: "Regular Polish on Natural Nails", price: "$15" },
      { name: "Regular Polish on Acrylic Nails", price: "$16" },
      { name: "Regular Polish on Toes", price: "$15" },
    ],
    footer: "(3 or More Colors add +$5)",
  },
  {
    title: "SHELLAC/GEL POLISH ONLY",
    note: "(NO MANICURES)",
    items: [
      { name: "Shellac/Gel Polish Change Only", price: "$25+" },
      { name: "Shellac/Gel French Polish Change Only", price: "$30+" },
    ],
  },
  {
    title: "EXTRAS SERVICES",
    items: [
      { name: "Gel Soak Off w/ Other Services", price: "$7+" },
      { name: "Gel Soak Off Only no polish", price: "$10+" },
      { name: "Dip Soak Off w/ any services", price: "$10+" },
      { name: "Dip/Acrylic Soak Off Only (no polish)", price: "$12–$15 & Up" },
      { name: "Gel Soak-Off w/ Regular polish", price: "$18 & Up" },
      { name: "Dip/Acrylic Soak Off Only (w/ polish)", price: "$22–$25 & Up" },
    ],
  },
  {
    title: "EXTRA ADD-ON SERVICES",
    items: [
      { name: "Repair", price: "$5+" },
      { name: "Buff Shine", price: "$5" },
      { name: "French/American", price: "$5+" },
      { name: "Curve French/American", price: "$10+" },
      { name: "Nail Arts Each", price: "$5+" },
      { name: "Paraffin Wax", price: "$8" },
      { name: "Cuticle Trim", price: "$5" },
      { name: "Clear Gel Topcoat", price: "$5+" },
      { name: "Length", price: "$5+" },
      { name: "Extra Long", price: "$10–$25" },
      { name: "Any Powders w/ 3 or More Colors", price: "$7+" },
      { name: "Almond, Ballerina, Coffin, Oval, Round, Stiletto", price: "$5+" },
      { name: "Shellac Gel on Services", price: "$17+" },
      { name: "Toe Nails Trim (no other services)", price: "$8" },
      { name: "Cateye/Chrome/Hologram/Unicorn/etc.", price: "$15" },
    ],
  },
];

export default function NailsSpecialty() {
  return (
    <Layout>
      <PageHero
        title="Nails Specialty"
        imageUrl={`${CDN}/homepage-img1_9f2cf9e6.jpg`}
        imageAlt="Nail specialty services at SoHo Nail Lounge"
      />

      <section style={{ background: "#FAFAF8", padding: "4rem 0" }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {serviceGroups.map((group) => (
              <div
                key={group.title}
                className="service-card"
                style={{ padding: "1.75rem" }}
              >
                <h3
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#1C1513",
                    marginBottom: "0.5rem",
                  }}
                >
                  {group.title}
                </h3>
                {group.note && (
                  <p
                    style={{
                      fontFamily: "'Open Sans', sans-serif",
                      fontSize: "0.78rem",
                      fontStyle: "italic",
                      color: "#C9A96E",
                      marginBottom: "0.75rem",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {group.note}
                  </p>
                )}
                <div
                  style={{
                    width: "30px",
                    height: "1px",
                    background: "#C9A96E",
                    marginBottom: "0.75rem",
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "0.5rem",
                        paddingLeft: item.sub ? "1rem" : "0",
                        borderBottom: "1px dotted rgba(90,74,58,0.2)",
                        paddingBottom: "0.35rem",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Open Sans', sans-serif",
                          fontSize: "0.85rem",
                          color: item.sub ? "#8a7060" : "#3a2e28",
                          fontStyle: item.sub ? "italic" : "normal",
                        }}
                      >
                        {item.name}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontWeight: 700,
                          fontSize: "0.9rem",
                          color: "#C9A96E",
                          flexShrink: 0,
                        }}
                      >
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
                {group.footer && (
                  <p
                    style={{
                      fontFamily: "'Open Sans', sans-serif",
                      fontSize: "0.78rem",
                      fontStyle: "italic",
                      color: "#8a7060",
                      marginTop: "0.75rem",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {group.footer}
                  </p>
                )}
              </div>
            ))}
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
