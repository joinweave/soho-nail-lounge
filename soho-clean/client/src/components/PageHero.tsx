/*
 * SoHo Nail Lounge — PageHero Component
 * Full-bleed hero with dark overlay and centered title
 * Used on all service pages
 */

interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  imageAlt?: string;
}

export default function PageHero({ title, subtitle, imageUrl, imageAlt }: PageHeroProps) {
  return (
    <section
      style={{
        position: "relative",
        height: "340px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        src={imageUrl}
        alt={imageAlt || title}
        loading="lazy"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
        }}
      />
      <div style={{ position: "relative", textAlign: "center", padding: "0 1rem" }}>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 400,
            color: "white",
            letterSpacing: "0.02em",
            textShadow: "0 2px 20px rgba(0,0,0,0.5)",
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#C9A96E",
              marginTop: "0.75rem",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
