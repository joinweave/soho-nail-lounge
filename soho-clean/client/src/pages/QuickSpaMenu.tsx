/*
 * SoHo Nail Lounge — Quick Spa Menu Page
 * Design: Dark Spa with Gold Accents
 * A condensed overview of all services with prices
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import BookNowDropdown from "@/components/BookNowDropdown";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ";

interface MenuItem {
  name: string;
  price: string;
}

interface MenuSection {
  title: string;
  note?: string;
  items: MenuItem[];
}

const menuSections: MenuSection[] = [
  {
    title: "SPA PEDICURE",
    note: "Shellac/Gel Additional $20+ | w/ Soak Off Add $23",
    items: [
      { name: "Classic Pedicure", price: "$39" },
      { name: "SoHo Deluxe Spa", price: "$49" },
      { name: "SoHo Signature Spa", price: "$59" },
      { name: "Fresh Orange Spa", price: "$69" },
      { name: "Milk & Honey Spa", price: "$69" },
      { name: "Jelly Ocean Pearl", price: "$72" },
    ],
  },
  {
    title: "SPA MANICURE",
    note: "Shellac/Gel add $20+",
    items: [
      { name: "Express Manicure", price: "$20" },
      { name: "Shellac/Gel Manicure", price: "$40" },
      { name: "Classic Manicure", price: "$29" },
      { name: "SoHo Deluxe Manicure", price: "$40" },
    ],
  },
  {
    title: "DIP POWDER",
    note: "Add $5 for Nail Tips Extensions",
    items: [
      { name: "Dip on Natural Nails", price: "$45+" },
      { name: "Dip w/ Tips/Extension", price: "$50+" },
      { name: "Dip Ombre", price: "$55+" },
      { name: "Dip Clear w/ Gel", price: "$55+" },
      { name: "Change New Color Dip", price: "$50+" },
    ],
  },
  {
    title: "NEW GEL SYSTEM",
    note: "Add $5 for Nail Tips Extensions",
    items: [
      { name: "Gel-X Full Set / Refills", price: "$70+ / $60+" },
      { name: "Builder Gel (BIAG) Full Set / Refills", price: "$65+ / $60+" },
      { name: "TAP Gel Full Set / Refills", price: "$65+ / $60+" },
    ],
  },
  {
    title: "FULL SET (Acrylic)",
    items: [
      { name: "Overlay w/ Regular Polish", price: "$48+" },
      { name: "w/ Gel Polish", price: "$55+" },
      { name: "Solar White/Pearl Tips", price: "$50+" },
      { name: "Solar Pink & White", price: "$55+" },
      { name: "Color Powder", price: "$48+" },
      { name: "Ombre (2 Colors) Powder", price: "$55+" },
    ],
  },
  {
    title: "RE-FILLS",
    items: [
      { name: "w/ Regular Polish", price: "$40+" },
      { name: "w/ Gel Polish", price: "$50+" },
      { name: "Pink Only (Buff/Clear)", price: "$40+" },
      { name: "Solar Pink & White", price: "$55+" },
      { name: "Same Powder Color Refills", price: "$45+" },
      { name: "Ombre (2 Pink & White)", price: "$55+" },
    ],
  },
  {
    title: "POLISH CHANGE",
    items: [
      { name: "Regular Polish on Natural Nails", price: "$15" },
      { name: "Regular Polish on Acrylic Nails", price: "$16" },
      { name: "Regular Polish on Toes", price: "$15" },
      { name: "Shellac/Gel Polish Change Only", price: "$25+" },
      { name: "Shellac/Gel French Polish Change Only", price: "$30+" },
    ],
  },
  {
    title: "WAXING",
    items: [
      { name: "Brow Shaping", price: "$13" },
      { name: "Lip", price: "$8" },
      { name: "Chin", price: "$10" },
      { name: "Full Face", price: "$42+" },
      { name: "Neck", price: "$15+" },
      { name: "Underarm", price: "$25+" },
      { name: "Half Leg", price: "$38+" },
      { name: "Full Leg", price: "$65+" },
      { name: "Basic Bikini", price: "$35+" },
      { name: "Full Brazilian", price: "$65+" },
      { name: "Brow & Lip & Chin Combo", price: "$30" },
    ],
  },
  {
    title: "FACIALS",
    items: [
      { name: "Classic Facial", price: "$60" },
      { name: "Deluxe Facial", price: "$80" },
      { name: "Microdermabrasion", price: "$90" },
      { name: "Back Facial", price: "$70" },
    ],
  },
  {
    title: "KIDS SERVICES",
    note: "8 years old and under",
    items: [
      { name: "Kids Pedicure", price: "$30" },
      { name: "Kids Manicure", price: "$20" },
      { name: "Kids Mani-Pedi Combo", price: "$45" },
      { name: "Kids Polish Change", price: "$12" },
    ],
  },
  {
    title: "ADD-ON SERVICES",
    items: [
      { name: "Repair", price: "$5+" },
      { name: "French/American", price: "$5+" },
      { name: "Nail Arts Each", price: "$5+" },
      { name: "Paraffin Wax", price: "$8" },
      { name: "Cuticle Trim", price: "$5" },
      { name: "Gel Soak Off w/ Services", price: "$7+" },
      { name: "Dip Soak Off w/ Services", price: "$10+" },
      { name: "Cateye/Chrome/Hologram", price: "$15" },
      { name: "Shellac Gel on Services", price: "$17+" },
    ],
  },
];

export default function QuickSpaMenu() {
  return (
    <Layout>
      <PageHero
        title="Quick Spa Menu"
        subtitle="Complete service menu at a glance"
        imageUrl={`${CDN}/pedicure-hero_143a9145.jpg`}
        imageAlt="SoHo Nail Lounge services"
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
              maxWidth: "700px",
              margin: "0 auto 3rem",
            }}
          >
            <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "1.05rem", color: "white", lineHeight: "1.7" }}>
              Prices may vary. Call us at (832) 491-0860 for exact pricing and availability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {menuSections.map((section) => (
              <div key={section.title} className="service-card" style={{ padding: "1.5rem" }}>
                <h3 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#1C1513", marginBottom: "0.4rem" }}>
                  {section.title}
                </h3>
                {section.note && (
                  <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.75rem", fontStyle: "italic", color: "#C9A96E", marginBottom: "0.5rem" }}>
                    {section.note}
                  </p>
                )}
                <div style={{ width: "24px", height: "1px", background: "#C9A96E", marginBottom: "0.75rem" }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                  {section.items.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "0.5rem",
                        borderBottom: "1px dotted rgba(90,74,58,0.15)",
                        paddingBottom: "0.3rem",
                      }}
                    >
                      <span style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.82rem", color: "#3a2e28" }}>
                        {item.name}
                      </span>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "0.88rem", color: "#C9A96E", flexShrink: 0 }}>
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <BookNowDropdown variant="gold" label="Book Your Appointment" />
          </div>
        </div>
      </section>
    </Layout>
  );
}
