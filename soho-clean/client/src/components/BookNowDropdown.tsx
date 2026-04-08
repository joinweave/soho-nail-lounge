/*
 * SoHo Nail Lounge — BookNowDropdown Component
 * Design: Dark Spa with Gold Accents
 * Renders a "Book Now" button that opens a dropdown with Phone and Email options.
 */

import { useState, useRef, useEffect } from "react";
import { Phone, Mail, ChevronDown } from "lucide-react";

interface BookNowDropdownProps {
  /** Visual variant: "gold" (filled gold) | "outline" (gold border, transparent bg) */
  variant?: "gold" | "outline";
  /** Optional label override */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function BookNowDropdown({
  variant = "gold",
  label = "Book Now",
  className = "",
  style,
}: BookNowDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const buttonStyle: React.CSSProperties =
    variant === "gold"
      ? {
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          background: "#C9A96E",
          color: "#1C1513",
          fontFamily: "'Raleway', sans-serif",
          fontWeight: 700,
          fontSize: "0.75rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase" as const,
          padding: "0.75rem 1.5rem",
          border: "none",
          cursor: "pointer",
          whiteSpace: "nowrap" as const,
          transition: "background 0.2s ease",
        }
      : {
          display: "inline-flex",
          alignItems: "center",
          gap: "0.4rem",
          background: "transparent",
          color: "#C9A96E",
          fontFamily: "'Raleway', sans-serif",
          fontWeight: 700,
          fontSize: "0.75rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase" as const,
          padding: "0.75rem 1.5rem",
          border: "1px solid #C9A96E",
          cursor: "pointer",
          whiteSpace: "nowrap" as const,
          transition: "background 0.2s ease, color 0.2s ease",
        };

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "relative", display: "inline-block", ...style }}
    >
      <button
        style={buttonStyle}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={(e) => {
          if (variant === "gold") {
            (e.currentTarget as HTMLButtonElement).style.background = "#b8924f";
          } else {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,169,110,0.1)";
          }
        }}
        onMouseLeave={(e) => {
          if (variant === "gold") {
            (e.currentTarget as HTMLButtonElement).style.background = "#C9A96E";
          } else {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
          }
        }}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {label}
        <ChevronDown
          size={14}
          style={{
            transition: "transform 0.2s ease",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            minWidth: "220px",
            background: "#1C1513",
            border: "1px solid rgba(201,169,110,0.3)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            zIndex: 9999,
            overflow: "hidden",
            animation: "fadeInDown 0.15s ease",
          }}
        >
          <a
            href="tel:8324910860"
            onClick={() => setOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.9rem 1.25rem",
              textDecoration: "none",
              color: "white",
              fontFamily: "'Open Sans', sans-serif",
              fontSize: "0.875rem",
              borderBottom: "1px solid rgba(201,169,110,0.15)",
              transition: "background 0.15s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.background =
                "rgba(201,169,110,0.1)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.background = "transparent")
            }
          >
            <span
              style={{
                width: "32px",
                height: "32px",
                background: "rgba(201,169,110,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Phone size={15} color="#C9A96E" />
            </span>
            <span>
              <span
                style={{
                  display: "block",
                  fontFamily: "'Raleway', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  marginBottom: "2px",
                }}
              >
                Call Us
              </span>
              (832) 491-0860
            </span>
          </a>

          <a
            href="mailto:sohonaillounge@gmail.com"
            onClick={() => setOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.9rem 1.25rem",
              textDecoration: "none",
              color: "white",
              fontFamily: "'Open Sans', sans-serif",
              fontSize: "0.875rem",
              transition: "background 0.15s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.background =
                "rgba(201,169,110,0.1)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.background = "transparent")
            }
          >
            <span
              style={{
                width: "32px",
                height: "32px",
                background: "rgba(201,169,110,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Mail size={15} color="#C9A96E" />
            </span>
            <span>
              <span
                style={{
                  display: "block",
                  fontFamily: "'Raleway', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#C9A96E",
                  marginBottom: "2px",
                }}
              >
                Email Us
              </span>
              sohonaillounge@gmail.com
            </span>
          </a>
        </div>
      )}

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
