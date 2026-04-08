/*
 * SoHo Nail Lounge — Welcome Page
 * Design: Dark Spa with Gold Accents
 * Content: Exact copy from existing site
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { MapPin, Phone, Clock } from "lucide-react";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ";

export default function Welcome() {
  return (
    <Layout>
      <PageHero
        title="Welcome"
        imageUrl={`${CDN}/salon-interior_4d49af55.jpg`}
        imageAlt="SoHo Nail Lounge interior"
      />

      <section style={{ background: "#FAFAF8", padding: "5rem 0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#1C1513",
                marginBottom: "2rem",
              }}
            >
              Unwind your stress...
            </h2>
            <div
              style={{
                width: "60px",
                height: "1px",
                background: "#C9A96E",
                margin: "0 auto 2rem",
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p
                style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: "1rem",
                  lineHeight: "1.85",
                  color: "#3a2e28",
                  marginBottom: "1.5rem",
                }}
              >
                At SoHo Nail Lounge, the premier nail care destination in Houston Texas, our mission is to provide unmatched service, quality, and comfort. All the while compromising nothing in maintaining an environment of utmost comfort and cleanliness.
              </p>
              <p
                style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: "1rem",
                  lineHeight: "1.85",
                  color: "#3a2e28",
                  marginBottom: "1.5rem",
                }}
              >
                In our luxuriously designed salon, we strive to provide you a wide range of professional services. We pride ourselves in being a cut above the rest, offering an array of services including spa manicures & pedicures, shellac nails, acrylic nails, SNS dip, facials, waxing, and much more, all within an immaculately designed chic and shimmering facility.
              </p>
              <p
                style={{
                  fontFamily: "'Open Sans', sans-serif",
                  fontSize: "1rem",
                  lineHeight: "1.85",
                  color: "#3a2e28",
                  marginBottom: "2rem",
                }}
              >
                We cut no corners when it comes to both quality and care. Give your nails the attention and care they deserve.
              </p>
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.1rem",
                  fontStyle: "italic",
                  color: "#1C1513",
                  fontWeight: 600,
                }}
              >
                Call or visit our salon, and treat yourself to the ultimate indulgence!
              </p>
            </div>

            <div
              style={{
                background: "#1C1513",
                padding: "2.5rem",
                color: "white",
              }}
            >
              <div style={{ marginBottom: "2rem" }}>
                <h3
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    fontSize: "0.7rem",
                    color: "#C9A96E",
                    marginBottom: "0.75rem",
                  }}
                >
                  Phone
                </h3>
                <a
                  href="tel:8324910860"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.4rem",
                    color: "white",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <Phone size={18} color="#C9A96E" />
                  (832) 491-0860
                </a>
              </div>

              <div style={{ marginBottom: "2rem" }}>
                <h3
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    fontSize: "0.7rem",
                    color: "#C9A96E",
                    marginBottom: "0.75rem",
                  }}
                >
                  Location
                </h3>
                <div
                  style={{
                    fontFamily: "'Open Sans', sans-serif",
                    fontSize: "0.95rem",
                    color: "rgba(255,255,255,0.8)",
                    lineHeight: "1.7",
                    display: "flex",
                    gap: "0.5rem",
                  }}
                >
                  <MapPin size={18} color="#C9A96E" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <p>9738 Katy Fwy, Ste 200</p>
                    <p>in Village Plaza of Bunker Hill</p>
                    <p>Houston, TX 77055</p>
                  </div>
                </div>
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    fontSize: "0.7rem",
                    color: "#C9A96E",
                    marginBottom: "0.75rem",
                  }}
                >
                  Hours
                </h3>
                <div
                  style={{
                    fontFamily: "'Open Sans', sans-serif",
                    fontSize: "0.95rem",
                    color: "rgba(255,255,255,0.8)",
                    lineHeight: "1.8",
                    display: "flex",
                    gap: "0.5rem",
                  }}
                >
                  <Clock size={18} color="#C9A96E" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <p><strong style={{ color: "white" }}>Mon–Sat</strong> 9:00am – 7:00pm</p>
                    <p><strong style={{ color: "white" }}>Sun</strong> 11:00am – 6:00pm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business card image */}
      <section style={{ background: "#1C1513", padding: "4rem 0", textAlign: "center" }}>
        <div className="container">
          <img
            src={`${CDN}/business-card_99351a41.jpg`}
            alt="SoHo Nail Lounge business card"
            loading="lazy"
            style={{ maxWidth: "400px", width: "100%", margin: "0 auto", display: "block", boxShadow: "0 8px 40px rgba(0,0,0,0.5)" }}
          />
        </div>
      </section>
    </Layout>
  );
}
