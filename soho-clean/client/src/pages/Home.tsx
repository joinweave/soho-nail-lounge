/*
 * SoHo Nail Lounge — Home Page
 * Design: Dark Spa with Gold Accents
 * - Full-bleed hero with logo and CTA
 * - Service categories grid
 * - Gallery section with salon images
 * - Customer reviews section
 * - Info strip
 */

import { Link } from "wouter";
import Layout from "@/components/Layout";
import { Star, MapPin, Clock, Phone } from "lucide-react";
import BookNowDropdown from "@/components/BookNowDropdown";
import { useEffect, useRef, useState } from "react";

const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ";

const IMAGES = {
  logo: `${CDN}/logo_ee4adc13.png`,
  hero1: `${CDN}/homepage-img1_9f2cf9e6.jpg`,
  hero2: `${CDN}/homepage-img2_98e4a567.jpg`,
  pedicure: `${CDN}/pedicure-hero_143a9145.jpg`,
  manicure: `${CDN}/manicure-hero_a342e8a4.jpg`,
  interior: `${CDN}/salon-interior_4d49af55.jpg`,
  welcome: `${CDN}/welcome-hero_875f7a5d.png`,
  heroBg: "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ/soho-hero-bg-QEXnzBSRLrj228XQhjdhsY.webp",
  nailsCloseup: "https://d2xsxph8kpxj0f.cloudfront.net/310519663526496167/5XSHZ64gsjmvQSw2ntM9tQ/soho-nails-closeup-nces9zw85nkGaySGLvnaXR.webp",
};

const services = [
  { label: "Pedicure", href: "/pedicure", img: IMAGES.pedicure, desc: "Spa pedicures from $39 — Classic to Jelly Ocean Pearl" },
  { label: "Manicure", href: "/manicure", img: IMAGES.manicure, desc: "Express, Classic & Deluxe spa manicures from $20" },
  { label: "Nails Specialty", href: "/nails", img: IMAGES.hero1, desc: "Dip powder, gel systems, acrylics & nail art" },
  { label: "Waxing", href: "/waxing", img: IMAGES.hero2, desc: "Facial & body waxing — brows, lip, Brazilian & more" },
  { label: "Facials & Eyelashes", href: "/skin-care-and-more", img: IMAGES.nailsCloseup, desc: "Classic facials, microdermabrasion & lash extensions" },
  { label: "Kids Services", href: "/kids-services", img: IMAGES.interior, desc: "Fun mani-pedi for little ones under 8 years old" },
];

const reviews = [
  {
    name: "Kim Molina",
    badge: null,
    stars: 5,
    text: "Soho Nail Lounge is an absolute treat from start to finish. Their pedicures are truly unmatched! The attention to detail alone sets them apart. The shoulder massage is worth the entire cost of the pedicure (yes, it's that good), and the drink offerings plus calming spa vibes make the whole experience feel indulgent and relaxing. Every visit feels thoughtful, elevated, and unhurried. If you're looking to be genuinely pampered, this is the place!",
  },
  {
    name: "Soraya Nobre",
    badge: "Local Guide",
    stars: 5,
    text: "I have no complaints about my nails anymore. I've been in many salons and always I was frustrated paying for services that was expensive and not good until I found Soho nail lounge. Kris is the best manicure, so sweet, kind and professional. I do deep powder and my nails are healthy and beautiful. Ms Kim does my pedicure perfectly and is adorable as well! 5 stars for you guys!",
  },
  {
    name: "Melissa Muñiz",
    badge: null,
    stars: 5,
    text: "Ann did an amazing job! My nails look perfect – the shape and color were exactly what I asked for. She also did my eyebrows awesome and super quick. I'm definitely going back to her!",
  },
  {
    name: "TLea A",
    badge: "Local Guide",
    stars: 5,
    text: "This was my first time at SoHo! I came across the salon based on reviews, so I had to come check them out myself...And I had the best experience! I wasn't pressured into services that I didn't request. My nail techs weren't rushed, and did an amazing job.",
  },
  {
    name: "Monica G",
    badge: "Local Guide",
    stars: 5,
    text: "The most relaxing, clean and friendliest salon within the memorial city area sharing the same parking lot as HEB. My goodness you must get your services done by Kris or Amy! Very beautiful ladies with an even more beautiful soul! Their customer service is impeccable!!! I have been going here for 2 years and haven't left since.",
  },
  {
    name: "Eunices Palm",
    badge: "Local Guide",
    stars: 5,
    text: "Amy, you're the best!!! Thank you for being so sweet and treating me with so much love 🌸🤍✨ My hands look amazing!",
  },
];

function useIntersectionObserver(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function GlowCTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const [glowing, setGlowing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Reset then re-trigger so the animation replays every time
          setGlowing(false);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => setGlowing(true));
          });
        } else {
          setGlowing(false);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      style={{
        background: "#0f0c0b",
        borderTop: "1px solid rgba(201,169,110,0.3)",
        padding: "4rem 0",
        textAlign: "center",
      }}
    >
      <style>{`
        @keyframes silverGlow {
          0%   { color: white; text-shadow: none; }
          30%  { color: #e8e8f0; text-shadow: 0 0 12px rgba(200,210,230,0.6), 0 0 30px rgba(180,195,220,0.4), 0 0 60px rgba(160,180,210,0.25); }
          60%  { color: #d0d8e8; text-shadow: 0 0 20px rgba(210,220,240,0.9), 0 0 50px rgba(190,205,230,0.6), 0 0 90px rgba(170,190,220,0.35); }
          80%  { color: #e8e8f0; text-shadow: 0 0 12px rgba(200,210,230,0.6), 0 0 30px rgba(180,195,220,0.4), 0 0 60px rgba(160,180,210,0.25); }
          100% { color: white; text-shadow: none; }
        }
        .glow-heading {
          color: white;
          text-shadow: none;
          transition: color 0.4s ease;
        }
        .glow-heading.glowing {
          animation: silverGlow 2.2s ease forwards;
        }
      `}</style>
      <div className="container" ref={ref}>
        <p
          style={{
            fontFamily: "'Raleway', sans-serif",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontSize: "0.7rem",
            color: "#C9A96E",
            marginBottom: "0.75rem",
          }}
        >
          Appointments Recommended · Walk-ins Welcome
        </p>
        <h2
          className={`glow-heading${glowing ? " glowing" : ""}`}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 400,
            marginBottom: "1.5rem",
          }}
        >
          Treat yourself to the ultimate indulgence
        </h2>
        <BookNowDropdown variant="gold" label="Book Now — (832) 491-0860" style={{ fontSize: "0.9rem" }} />
      </div>
    </section>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="#C9A96E" color="#C9A96E" />
      ))}
    </div>
  );
}

function ReviewCard({ review, delay }: { review: typeof reviews[0]; delay: number }) {
  const { ref, visible } = useIntersectionObserver();
  return (
    <div
      ref={ref}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(201,169,110,0.2)",
        padding: "1.75rem",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
    >
      <StarRating count={review.stars} />
      <p
        style={{
          fontFamily: "'Open Sans', sans-serif",
          fontSize: "0.875rem",
          lineHeight: "1.75",
          color: "rgba(255,255,255,0.75)",
          fontStyle: "italic",
          flex: 1,
        }}
      >
        "{review.text}"
      </p>
      <div>
        <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, color: "white", fontSize: "0.95rem" }}>
          {review.name}
        </p>
        {review.badge && (
          <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#C9A96E" }}>
            {review.badge}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { ref: servicesRef, visible: servicesVisible } = useIntersectionObserver();
  const { ref: reviewsRef, visible: reviewsVisible } = useIntersectionObserver();

  // Parallax on hero
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Layout>
      {/* ===== HERO SECTION ===== */}
      <section
        style={{
          position: "relative",
          height: "100vh",
          minHeight: "600px",
          maxHeight: "900px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          ref={heroRef}
          style={{
            position: "absolute",
            inset: "-20%",
            backgroundImage: `url(${IMAGES.heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            willChange: "transform",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(28,21,19,0.7) 60%, rgba(28,21,19,0.95) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            textAlign: "center",
            padding: "0 1.5rem",
            maxWidth: "700px",
          }}
        >
          <img
            src={IMAGES.logo}
            alt="SoHo Nail Lounge"
            style={{ height: "120px", width: "auto", margin: "0 auto 2rem", display: "block" }}
          />
          <p
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontSize: "0.75rem",
              color: "#C9A96E",
              marginBottom: "1rem",
            }}
          >
            Houston's Premier Manicure & Pedicure Destination
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              fontWeight: 400,
              color: "white",
              lineHeight: 1.2,
              marginBottom: "1.5rem",
            }}
          >
            <em>Unwind your stress...</em>
          </h1>
          <p
            style={{
              fontFamily: "'Open Sans', sans-serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              maxWidth: "500px",
              margin: "0 auto 2.5rem",
            }}
          >
            At SoHo Nail Lounge, we provide unmatched service, quality, and comfort in an environment of utmost cleanliness and relaxation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <BookNowDropdown variant="gold" label="Book Now — (832) 491-0860" />
            <Link href="/pedicure" className="btn-gold-outline">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* ===== INFO STRIP ===== */}
      <div
        style={{
          background: "#0f0c0b",
          borderTop: "1px solid rgba(201,169,110,0.3)",
          borderBottom: "1px solid rgba(201,169,110,0.3)",
          padding: "1.25rem 0",
        }}
      >
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="flex items-center justify-center gap-2" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Open Sans', sans-serif", fontSize: "0.85rem" }}>
              <MapPin size={16} color="#C9A96E" />
              <span>9738 Katy Fwy Ste 200, Houston, TX 77055</span>
            </div>
            <div className="flex items-center justify-center gap-2" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Open Sans', sans-serif", fontSize: "0.85rem" }}>
              <Clock size={16} color="#C9A96E" />
              <span>Mon–Sat 9am–7pm &nbsp;·&nbsp; Sun 11am–6pm</span>
            </div>
            <div className="flex items-center justify-center gap-2" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "'Open Sans', sans-serif", fontSize: "0.85rem" }}>
              <Phone size={16} color="#C9A96E" />
              <a href="tel:8324910860" className="hover:text-[#C9A96E] transition-colors">(832) 491-0860</a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== SERVICES SECTION ===== */}
      <section
        style={{ background: "#FAFAF8", padding: "5rem 0" }}
        ref={servicesRef}
      >
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontSize: "0.7rem",
                color: "#C9A96E",
                marginBottom: "0.75rem",
              }}
            >
              Our Services
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 400,
                color: "#1C1513",
                marginBottom: "1rem",
              }}
            >
              A Complete Spa Experience
            </h2>
            <div className="gold-divider" style={{ maxWidth: "300px", margin: "0 auto" }}>
              <span style={{ fontFamily: "'Open Sans', sans-serif", fontSize: "0.9rem", color: "#5a4a3a", whiteSpace: "nowrap" }}>
                Premium services for every need
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Link
                key={service.href}
                href={service.href}
                style={{
                  display: "block",
                  textDecoration: "none",
                  opacity: servicesVisible ? 1 : 0,
                  transform: servicesVisible ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
                }}
              >
                <div
                  className="service-card"
                  style={{ overflow: "hidden", height: "100%" }}
                >
                  <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                    <img
                      src={service.img}
                      alt={service.label}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(28,21,19,0.6) 0%, transparent 60%)",
                      }}
                    />
                  </div>
                  <div style={{ padding: "1.25rem 1.5rem 1.5rem" }}>
                    <h3
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.2rem",
                        fontWeight: 600,
                        color: "#1C1513",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {service.label}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'Open Sans', sans-serif",
                        fontSize: "0.85rem",
                        color: "#6b5a4a",
                        lineHeight: 1.6,
                        marginBottom: "1rem",
                      }}
                    >
                      {service.desc}
                    </p>
                    <span
                      style={{
                        fontFamily: "'Raleway', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.7rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#C9A96E",
                        borderBottom: "1px solid #C9A96E",
                        paddingBottom: "2px",
                      }}
                    >
                      View Menu →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY / ABOUT STRIP ===== */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "400px",
        }}
        className="hidden md:grid"
      >
        <div
          style={{
            backgroundImage: `url(${IMAGES.interior})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          style={{
            background: "#1C1513",
            display: "flex",
            alignItems: "center",
            padding: "4rem",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontSize: "0.7rem",
                color: "#C9A96E",
                marginBottom: "1rem",
              }}
            >
              About SoHo Nail Lounge
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2rem",
                fontWeight: 400,
                color: "white",
                lineHeight: 1.3,
                marginBottom: "1.5rem",
              }}
            >
              A cut above the rest
            </h2>
            <p
              style={{
                fontFamily: "'Open Sans', sans-serif",
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.8,
                marginBottom: "2rem",
              }}
            >
              In our luxuriously designed salon, we strive to provide you a wide range of professional services. We pride ourselves in being a cut above the rest, offering spa manicures & pedicures, shellac nails, acrylic nails, SNS dip, facials, waxing, and much more.
            </p>
            <Link href="/welcome" className="btn-gold-outline" style={{ display: "inline-block" }}>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ===== GALLERY IMAGES ===== */}
      <section style={{ background: "#FAFAF8", padding: "4rem 0" }}>
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div style={{ overflow: "hidden", height: "300px" }}>
              <img
                src={IMAGES.nailsCloseup}
                alt="Nail art at SoHo Nail Lounge"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
            <div style={{ overflow: "hidden", height: "300px" }}>
              <img
                src={IMAGES.hero1}
                alt="Premium nail services at SoHo Nail Lounge"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== REVIEWS SECTION ===== */}
      <section
        style={{ background: "#1C1513", padding: "5rem 0" }}
        ref={reviewsRef}
      >
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontSize: "0.7rem",
                color: "#C9A96E",
                marginBottom: "0.75rem",
              }}
            >
              What Our Clients Say
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 400,
                color: "white",
                marginBottom: "0.5rem",
              }}
            >
              5-Star Google Reviews
            </h2>
            <div className="flex justify-center gap-0.5 mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="#C9A96E" color="#C9A96E" />
              ))}
            </div>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            style={{ opacity: reviewsVisible ? 1 : 0, transition: "opacity 0.4s ease" }}
          >
            {reviews.map((review, i) => (
              <ReviewCard key={review.name} review={review} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== BOOK NOW CTA ===== */}
      <GlowCTASection />
    </Layout>
  );
}
