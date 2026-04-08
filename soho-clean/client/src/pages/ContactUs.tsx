/*
 * SoHo Nail Lounge — Contact Us / Locations Page
 * Design: Dark Spa with Gold Accents
 */

import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import BookNowDropdown from "@/components/BookNowDropdown";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ";

export default function ContactUs() {
  return (
    <Layout>
      <PageHero
        title="Contact Us"
        imageUrl={`${CDN}/salon-interior_4d49af55.jpg`}
        imageAlt="SoHo Nail Lounge location"
      />

      <section style={{ background: "#FAFAF8", padding: "5rem 0" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C9A96E", marginBottom: "0.75rem" }}>
                Get In Touch
              </p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.25rem", fontWeight: 400, color: "#1C1513", marginBottom: "2rem" }}>
                Visit SoHo Nail Lounge
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <div style={{ width: "40px", height: "40px", background: "#1C1513", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <MapPin size={18} color="#C9A96E" />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#1C1513", marginBottom: "0.35rem" }}>
                      Address
                    </p>
                    <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.95rem", color: "#3a2e28", lineHeight: "1.7" }}>
                      9738 Katy Fwy, Suite 200<br />
                      in Village Plaza of Bunker Hill<br />
                      Houston, TX 77055<br />
                      United States
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1rem" }}>
                  <div style={{ width: "40px", height: "40px", background: "#1C1513", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Phone size={18} color="#C9A96E" />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#1C1513", marginBottom: "0.35rem" }}>
                      Phone
                    </p>
                    <a href="tel:8324910860" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "#1C1513", textDecoration: "none" }}>
                      (832) 491-0860
                    </a>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1rem" }}>
                  <div style={{ width: "40px", height: "40px", background: "#1C1513", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Mail size={18} color="#C9A96E" />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#1C1513", marginBottom: "0.35rem" }}>
                      Email
                    </p>
                    <a href="mailto:sohonaillounge@gmail.com" style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.95rem", color: "#3a2e28", textDecoration: "none" }}>
                      sohonaillounge@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1rem" }}>
                  <div style={{ width: "40px", height: "40px", background: "#1C1513", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Clock size={18} color="#C9A96E" />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#1C1513", marginBottom: "0.35rem" }}>
                      Hours
                    </p>
                    <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.95rem", color: "#3a2e28", lineHeight: "1.8" }}>
                      <p><strong>Monday – Saturday</strong> &nbsp; 9:00am – 7:00pm</p>
                      <p><strong>Sunday</strong> &nbsp; 11:00am – 6:00pm</p>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "2.5rem" }}>
                <BookNowDropdown variant="gold" label="Book Your Appointment" />
              </div>
            </div>

            {/* Map embed */}
            <div>
              <div
                style={{
                  width: "100%",
                  height: "450px",
                  overflow: "hidden",
                  border: "1px solid #e8e0d5",
                }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3463.6!2d-95.5374!3d29.7765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640c3a3b3b3b3b3%3A0x0!2s9738+Katy+Fwy+%23200%2C+Houston%2C+TX+77055!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SoHo Nail Lounge Location"
                />
              </div>
              <div
                style={{
                  background: "#1C1513",
                  padding: "1.25rem 1.5rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.7)" }}>
                  Sharing parking lot with HEB
                </p>
                <a
                  href="https://maps.google.com/?q=9738+Katy+Fwy+Ste+200+Houston+TX+77055"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#C9A96E",
                    textDecoration: "none",
                  }}
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities section */}
      <section style={{ background: "#1C1513", padding: "4rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C9A96E", marginBottom: "0.5rem" }}>
              What To Expect
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 400, color: "white" }}>
              Amenities & Accessibility
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "♀", label: "Woman-owned" },
              { icon: "🏪", label: "Asian-owned" },
              { icon: "🍷", label: "Complimentary beverages" },
              { icon: "📶", label: "Free Wi-Fi" },
              { icon: "♿", label: "Wheelchair accessible" },
              { icon: "🚗", label: "Free parking" },
              { icon: "👶", label: "Kid-friendly" },
              { icon: "💳", label: "All payment methods" },
              { icon: "🚶", label: "Walk-ins welcome" },
              { icon: "🧴", label: "Restrooms available" },
              { icon: "♻", label: "Plastic bottle recycling" },
              { icon: "⭐", label: "5-Star rated on Google" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(201,169,110,0.15)",
                  padding: "1.25rem",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{item.icon}</div>
                <p style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.7)", lineHeight: "1.4" }}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
