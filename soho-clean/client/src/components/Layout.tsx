/*
 * SoHo Nail Lounge — Layout Component
 * Design: Dark Spa with Gold Accents
 * - Dark espresso (#1C1513) header and footer
 * - Gold (#C9A96E) accents on hover and CTA
 * - Raleway font for navigation (wide tracking, all-caps)
 * - Playfair Display for logo/brand text
 */

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Clock, ChevronDown } from "lucide-react";
import BookNowDropdown from "@/components/BookNowDropdown";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ/logo_ee4adc13.png";

const serviceLinks = [
  { label: "Pedicure", href: "/pedicure" },
  { label: "Manicure", href: "/manicure" },
  { label: "Nails Specialty", href: "/nails" },
  { label: "Waxing", href: "/waxing" },
  { label: "Facials & Eyelashes", href: "/skin-care-and-more" },
  { label: "Kids Services", href: "/kids-services" },
];

const navLinks = [
  { label: "New Menu", href: "/" },
  { label: "Quick Spa Menu", href: "/new-page-2" },
  { label: "Welcome", href: "/welcome" },
  { label: "Menu", href: "#", hasDropdown: true },
  { label: "Contact Us", href: "/locations" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#1C1513" }}>
      {/* Top info bar */}
      <div
        style={{
          background: "#0f0c0b",
          borderBottom: "1px solid rgba(201,169,110,0.2)",
          padding: "6px 0",
        }}
      >
        <div className="container flex items-center justify-between text-xs" style={{ fontFamily: "'Raleway', sans-serif" }}>
          <div className="flex items-center gap-4 text-white/60">
            <span className="flex items-center gap-1">
              <Phone size={11} />
              <a href="tel:8324910860" className="hover:text-[#C9A96E] transition-colors">(832) 491-0860</a>
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <Clock size={11} />
              <span>Mon–Sat 9am–7pm &nbsp;|&nbsp; Sun 11am–6pm</span>
            </span>
          </div>
          <a
            href="mailto:sohonaillounge@gmail.com"
            className="text-white/60 hover:text-[#C9A96E] transition-colors tracking-wide"
          >
            SOHONAILLOUNGE@GMAIL.COM
          </a>
        </div>
      </div>

      {/* Main header */}
      <header
        style={{
          background: scrolled ? "rgba(0,0,0,0.97)" : "#000000",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          position: "sticky",
          top: 0,
          zIndex: 50,
          transition: "background 0.3s ease",
        }}
      >
        <div className="container flex items-center justify-between py-3">
          {/* Logo */}
          <Link href="/">
            <img
              src={LOGO_URL}
              alt="SoHo Nail Lounge"
              style={{ height: "64px", width: "auto", objectFit: "contain" }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.label} className="relative">
                  <button
                    className="nav-link flex items-center gap-1"
                    onClick={() => setMenuOpen(!menuOpen)}
                    onBlur={() => setTimeout(() => setMenuOpen(false), 150)}
                  >
                    {link.label}
                    <ChevronDown size={12} className={`transition-transform ${menuOpen ? "rotate-180" : ""}`} />
                  </button>
                  {menuOpen && (
                    <div
                      style={{
                        position: "absolute",
                        top: "calc(100% + 12px)",
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "#0f0c0b",
                        border: "1px solid rgba(201,169,110,0.3)",
                        minWidth: "180px",
                        zIndex: 100,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                      }}
                    >
                      {serviceLinks.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          style={{
                            display: "block",
                            padding: "10px 16px",
                            fontFamily: "'Raleway', sans-serif",
                            fontWeight: 600,
                            fontSize: "0.7rem",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            color: "rgba(255,255,255,0.8)",
                            borderBottom: "1px solid rgba(255,255,255,0.06)",
                            transition: "color 0.2s, background 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            (e.target as HTMLElement).style.color = "#C9A96E";
                            (e.target as HTMLElement).style.background = "rgba(201,169,110,0.08)";
                          }}
                          onMouseLeave={(e) => {
                            (e.target as HTMLElement).style.color = "rgba(255,255,255,0.8)";
                            (e.target as HTMLElement).style.background = "transparent";
                          }}
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </Link>
              )
            )}
            <BookNowDropdown variant="gold" label="Book Now" style={{ fontSize: "0.7rem" }} />
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div
            style={{
              background: "#0f0c0b",
              borderTop: "1px solid rgba(201,169,110,0.2)",
              padding: "1rem 0",
            }}
          >
            <div className="container flex flex-col gap-1">
              {navLinks.filter((l) => !l.hasDropdown).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link py-3 border-b border-white/5"
                >
                  {link.label}
                </Link>
              ))}
              <div className="py-2">
                <p className="nav-link text-[#C9A96E] mb-2">Services</p>
                {serviceLinks.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="block py-2 pl-4 text-white/70 hover:text-[#C9A96E] transition-colors"
                    style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.7rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
              <BookNowDropdown variant="gold" label="Book Now" className="w-full mt-2" style={{ width: "100%" }} />
            </div>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer
        style={{
          background: "rgba(28,21,19,0.97)",
          borderTop: "1px solid rgba(201,169,110,0.2)",
          padding: "3rem 0 1.5rem",
        }}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <img src={LOGO_URL} alt="SoHo Nail Lounge" style={{ height: "60px", marginBottom: "1rem" }} />
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", lineHeight: "1.7", fontFamily: "'Open Sans', sans-serif" }}>
                Houston's Premier Manicure & Pedicure Destination. Serving the Katy Freeway area since 2015.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C9A96E", marginBottom: "1rem" }}>
                Contact & Hours
              </h4>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem", lineHeight: "2", fontFamily: "'Open Sans', sans-serif" }}>
                <p>9738 Katy Fwy Ste 200</p>
                <p>Houston, TX 77055</p>
                <p>
                  <a href="tel:8324910860" className="hover:text-[#C9A96E] transition-colors">(832) 491-0860</a>
                </p>
                <p>
                  <a href="mailto:sohonaillounge@gmail.com" className="hover:text-[#C9A96E] transition-colors">sohonaillounge@gmail.com</a>
                </p>
                <p className="mt-2">Mon–Sat: 9:00am – 7:00pm</p>
                <p>Sun: 11:00am – 6:00pm</p>
              </div>
            </div>

            {/* Amenities & Info */}
            <div>
              <h4 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", fontSize: "0.7rem", color: "#C9A96E", marginBottom: "1rem" }}>
                About & Amenities
              </h4>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.82rem", lineHeight: "1.9", fontFamily: "'Open Sans', sans-serif" }}>
                <p>🍷 Complimentary beverages (incl. alcohol)</p>
                <p>📶 Free Wi-Fi · Restrooms available</p>
                <p>♿ Wheelchair accessible entrance & parking</p>
                <p>🚗 Free on-site parking</p>
                <p>👶 Kid-friendly · Walk-ins accepted</p>
                <p>💳 Credit/debit cards · NFC mobile payments</p>
                <p>♻ Plastic bottle recycling</p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.08)",
              paddingTop: "1.5rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", fontFamily: "'Open Sans', sans-serif", textAlign: "center" }}>
              Copyright 2015–2026, SoHo Nail Lounge. All rights reserved.
            </p>
            <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.7rem", fontFamily: "'Open Sans', sans-serif" }}>
              9738 Katy Freeway, Houston, TX, 77055, United States
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
