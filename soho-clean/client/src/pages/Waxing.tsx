/*
 * SoHo Nail Lounge — Waxing Page
 * Design: Dark Spa with Gold Accents
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const facialWaxing = [
  {
    name: "FEMALE BROW SHAPING",
    price: "$13",
    desc: "Flatter your face with beautiful brows. After you share your brow likes, dislikes, and desires, we assess them from every angle before we expertly wax, trim, and tweeze to achieve their best shape.",
  },
  {
    name: "LIP",
    price: "$8",
    desc: "Gives \"lip service\" a whole new meaning. We wax the sides, middle (Cupid's Bow), and corners of the mouth. Lower lip included upon request.",
  },
  {
    name: "FULL FACE",
    price: "$42+",
    desc: "Face the world with full confidence. Hair is waxed from forehead, cheeks, sideburns, lip, chin, and brows, neck not included.",
  },
  {
    name: "CHIN",
    price: "$10",
    desc: "Bid goodbye to chinny-chin-chin hair. Chin is waxed according to your desires or personal needs. Can include lower lip to just under the jawbone.",
  },
  {
    name: "NECK",
    price: "$15+",
    desc: "Female | Don't neglect your neck. Shape things up around your hairline or wax away strays under your jawbone. Male | Clean things up in the neck of time. Hair is removed from the front or back of your lower neck.",
  },
];

const bodyWaxing = [
  { name: "ABDOMENS", price: "$32+", desc: "You'll want to bare your belly after this service. Hair is removed from your sternum to your hip bones." },
  { name: "FULL ARM", price: "$45+", desc: "Wrap hair-free arms around the one you love. Hair is waxed from the tips of your fingers to the top of your shoulders." },
  { name: "HALF ARM", price: "$25+", desc: "A hair-free forearm is a happy forearm. We wax from the elbow to fingertips." },
  { name: "FULL BACK", price: "$50+", desc: "Don't look back—at hair, that is. Hair is waxed from the base of the neck to the small of your back, including the shoulders." },
  { name: "HALF BACK", price: "$30+", desc: "When just a half will do. We wax away hair on either your upper or lower back." },
  { name: "INNER BACKSIDE", price: "$25+", desc: "Be neat and discreet by waxing hair on the inner buttocks." },
  { name: "BUTTOCKS", price: "$30+", desc: "Don't disregard your derrière. Hair is removed from the cheeks and the strip in between the buttocks." },
  { name: "BASIC BIKINI", price: "$35+", desc: "There's nothing basic about looking great in a bikini. Hair is removed outside the panty line, plus a little off the top. Creates a clean, yet natural, shape." },
  { name: "FULL BRAZILIAN", price: "$65+", desc: "For the whole kit and kaboodle. Waxes the shaft, scrotum, top, sides, and full buttocks. For hair on top, leave some or none." },
  { name: "FULL LEGS", price: "$65+", desc: "Get great gams the waxing way. Hair is waxed from the tips of your toes to the top of your thighs." },
  { name: "HALF LEG", price: "$38+", desc: "Go halfsies with your legs. Hair is removed from the top of the knee down to the toes." },
  { name: "UNDERARM", price: "$25+", desc: "The favorite of sleeveless tops everywhere. Hair is waxed from the entire armpit, and tweezing ensures no strays are left behind." },
];

const combinations = [
  { name: "BROW SHAPING & LIP & CHIN COMBO", price: "$30", desc: "The ultimate confidence-building combo. Achieve your best brows and a perfect pout in one relaxing visit." },
  { name: "BROWS TINTING", price: "$20", desc: "" },
  { name: "LASHES TINTING", price: "$25", desc: "" },
  { name: "TINTING COMBO", price: "$42", desc: "" },
];

function ServiceCard({ name, price, desc }: { name: string; price: string; desc: string }) {
  return (
    <div className="service-card" style={{ padding: "1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
        <h3 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#1C1513", flex: 1, paddingRight: "1rem" }}>
          {name}
        </h3>
        <span className="price-tag" style={{ fontSize: "1.2rem", flexShrink: 0 }}>{price}</span>
      </div>
      <div style={{ width: "24px", height: "1px", background: "#C9A96E", marginBottom: "0.5rem" }} />
      {desc && (
        <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.85rem", lineHeight: "1.65", color: "#5a4a3a" }}>
          {desc}
        </p>
      )}
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{ textAlign: "center", margin: "3rem 0 2rem" }}>
      <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C9A96E" }}>
        {title}
      </p>
      <div style={{ width: "60px", height: "1px", background: "#C9A96E", margin: "0.75rem auto 0" }} />
    </div>
  );
}

export default function Waxing() {
  return (
    <Layout>
      <PageHero
        title="Waxing"
        imageUrl="https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ/homepage-img2_98e4a567.jpg"
        imageAlt="Waxing services at SoHo Nail Lounge"
      />

      <section style={{ background: "#FAFAF8", padding: "4rem 0" }}>
        <div className="container">
          <SectionHeader title="Facial Waxing" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {facialWaxing.map((s) => <ServiceCard key={s.name} {...s} />)}
          </div>

          <SectionHeader title="Body Waxing" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {bodyWaxing.map((s) => <ServiceCard key={s.name} {...s} />)}
          </div>

          <SectionHeader title="Combinations" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {combinations.map((s) => <ServiceCard key={s.name} {...s} />)}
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
