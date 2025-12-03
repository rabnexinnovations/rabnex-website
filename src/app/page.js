// app/page.js
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";



gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: "Home", href: "hero" },
  { label: "About", href: "about" },
  { label: "Services", href: "services" },
  { label: "Portfolio", href: "portfolio" },
  { label: "Offers", href: "offers" },
  { label: "Contact", href: "contact" },
];


// Smooth scroll helper
const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* ---------------- LOADING SCREEN ---------------- */

function LoadingScreen({ isLoaded }) {
  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(circle at top, #1e293b, #020617 60%, #000 100%)",
          }}
        >
          <motion.div
            className="glass-panel"
            style={{
              padding: "2.2rem 3rem",
              borderRadius: "999px",
              position: "relative",
            }}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="neon-outline" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              style={{
                width: 64,
                height: 64,
                borderRadius: "999px",
                border: "2px solid rgba(245,183,74,0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem",
              }}
            >
              <span
                style={{
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  fontSize: 12,
                }}
              >
                RABX
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ textAlign: "center" }}
            >
              <div
                style={{
                  fontSize: 14,
                  textTransform: "uppercase",
                  letterSpacing: "0.24em",
                  color: "#e5e7eb",
                  marginBottom: 4,
                }}
              >
                RABNEX Innovations
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "#9ca3af",
                  letterSpacing: "0.08em",
                }}
              >
                Initializing next-gen interface...
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- NAVBAR ---------------- */

function Navbar() {
  return (
    <motion.header
      className="nav-blur fixed inset-x-0 top-0 z-[100]"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div
        className="section"
        style={{ paddingTop: 18, paddingBottom: 18, maxWidth: 1120 }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.5rem",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            {/* Replace this circle with your uploaded logo later */}
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "999px",
                background:
                  "radial-gradient(circle at top, rgba(245,183,74,0.7), transparent)",
                border: "1px solid rgba(245,183,74,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              R
            </div>
            <div>
              <div
                style={{
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontSize: 11,
                }}
              >
                RABNEX Innovations
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "#9ca3af",
                  marginTop: 2,
                }}
              >
                Building the Next Generation of Smart Tech
              </div>
            </div>
          </div>

          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "1.1rem",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.16em",
              }}
              className="nav-links"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToId(item.href)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#e5e7eb",
                    cursor: "pointer",
                    position: "relative",
                    padding: 0,
                      pointerEvents: "auto",  // ✅ FORCE CLICKS
                     zIndex: 50      
                  }}
                >
                  <span className="nav-link-inner">{item.label}</span>
                  <style jsx>{`
                    .nav-link-inner::after {
                      content: "";
                      position: absolute;
                      inset-x: 0;
                      bottom: -4px;
                      height: 1px;
                      transform-origin: center;
                      transform: scaleX(0);
                      background: linear-gradient(
                        90deg,
                        rgba(245, 183, 74, 0),
                        rgba(245, 183, 74, 0.8),
                        rgba(245, 183, 74, 0)
                      );
                      transition: transform 0.22s ease;
                    }
                    button:hover .nav-link-inner::after {
                      transform: scaleX(1);
                    }
                  `}</style>
                </button>
              ))}
            </div>
            <motion.button
              className="btn-primary"
              onClick={() => scrollToId("contact")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
            >
              Let’s Talk
            </motion.button>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}

/* ---------------- 3D CHIP ---------------- */

function Chip3D() {
  // Simple 3D “chip” with floating shapes
  return (
    <>
      <Float speed={2} rotationIntensity={1.4} floatIntensity={1.5}>
        <mesh>
          <boxGeometry args={[1.8, 0.15, 1.25]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.8}
            roughness={0.25}
            emissive="#f5b74a"
            emissiveIntensity={0.45}
          />
        </mesh>
      </Float>

      <Float speed={3} rotationIntensity={2} floatIntensity={2}>
        <mesh position={[1.5, 0.8, -0.6]}>
          <torusKnotGeometry args={[0.25, 0.06, 90, 12]} />
          <meshStandardMaterial
            color="#f5b74a"
            metalness={0.9}
            roughness={0.2}
            emissive="#facc15"
            emissiveIntensity={0.6}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={1.6} floatIntensity={1.7}>
        <mesh position={[-1.7, -0.6, 0.3]}>
          <icosahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            metalness={0.8}
            roughness={0.1}
            emissive="#38bdf8"
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>

      <ambientLight intensity={0.7} />
      <pointLight position={[3, 4, 4]} intensity={1.3} color="#f5b74a" />
      <pointLight position={[-2, -3, -1]} intensity={0.8} color="#38bdf8" />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.4} />
    </>
  );
}

/* ---------------- HERO SECTION ---------------- */

function HeroSection() {
  const gridRef = useRef(null);

  // GSAP scroll-trigger background drift
  useEffect(() => {
    if (!gridRef.current) return;

    const el = gridRef.current;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: 80,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="page-shell"
      style={{
        paddingTop: 96,
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <div ref={gridRef} className="hero-bg-grid" />
      <div className="hero-gradient-orb" />

      {/* floating shapes */}
      <div
        className="floating-shape"
        style={{ width: 140, height: 140, top: "20%", left: "6%" }}
      />
      <div
        className="floating-shape"
        style={{ width: 80, height: 80, bottom: "10%", right: "15%" }}
      />

      <div className="section" style={{ display: "flex", gap: "3rem" }}>
        <div
          style={{
            flex: 1.2,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
            zIndex: 5,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="section-kicker">RABNEX INNOVATIONS</div>
            <h1
              style={{
                fontSize: "clamp(2.6rem, 4vw, 3.3rem)",
                lineHeight: 1.1,
                marginTop: 14,
                marginBottom: 10,
              }}
            >
              <span style={{ color: "#e5e7eb" }}>Building the Next </span>
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(120deg,#facc15,#f97316,#f97316)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Generation
              </span>
              <span style={{ color: "#e5e7eb" }}> of Smart Tech.</span>
            </h1>
            <p
              style={{
                color: "#9ca3af",
                maxWidth: 520,
                fontSize: 14,
                lineHeight: 1.6,
              }}
            >
              From high-impact web experiences and Android apps to IoT, smart
              automation and social media ecosystems — we architect digital
              systems that feel one step ahead of the present.
            </p>
          </motion.div>

          <motion.div
            style={{ marginTop: 26, display: "flex", gap: "1rem" }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          >
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToId("contact")}
            >
              Start a Project
            </motion.button>
            <motion.button
              className="btn-ghost"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToId("services")}
            >
              Explore Services
            </motion.button>
          </motion.div>

          <motion.div
            style={{
              display: "flex",
              gap: "2.5rem",
              marginTop: 28,
              fontSize: 12,
              color: "#9ca3af",
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div>
              <div style={{ color: "#e5e7eb", fontWeight: 600 }}>Web & Apps</div>
              <div>Immersive UI, blazing performance.</div>
            </div>
            <div>
              <div style={{ color: "#e5e7eb", fontWeight: 600 }}>IoT & Smart</div>
              <div>Connected devices, real-time data.</div>
            </div>
            <div>
              <div style={{ color: "#e5e7eb", fontWeight: 600 }}>Social DNA</div>
              <div>Brand stories that spread organically.</div>
            </div>
          </motion.div>
        </div>

        {/* 3D Area */}
<motion.div
  style={{
    flex: 1,
    minHeight: 360,
    maxHeight: 480,
    borderRadius: "1.8rem",
    overflow: "hidden",
    position: "relative",
    zIndex: 5,   // ✅ lower than buttons
  }}
  className="glass-panel"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          <div className="neon-outline" />
          <Canvas
            camera={{ position: [0, 1.8, 5], fov: 55 }}
            style={{ width: "100%", height: "100%" }}
          >
            <color attach="background" args={["#020617"]} />
            <Chip3D />
          </Canvas>
          {/* subtle overlay label */}
          <div
            style={{
              position: "absolute",
              left: 20,
              bottom: 18,
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              color: "#64748b",
            }}
          >
            Smart Systems • 3D Interface • RABNEX
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- SECTION WRAPPER (SCROLL ANIMATIONS) ---------------- */

function Section({ id, kicker, title, subtitle, children }) {
  return (
    <motion.section
      id={id}
      className="section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div style={{ marginBottom: 30 }}>
        {kicker && <div className="section-kicker">{kicker}</div>}
        {title && <h2 className="section-title">{title}</h2>}
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {children}
    </motion.section>
  );
}

/* ---------------- ABOUT SECTION ---------------- */

function AboutSection() {
  return (
    <Section
      id="about"
      kicker="About Us"
      title="An innovation studio for the connected decade."
      subtitle="RABNEX Innovations is a tech-first studio focused on building integrated digital ecosystems — products, platforms and automation that feel like magic to your users."
    >
      <div
        className="glass-panel"
        style={{
          padding: "1.8rem 2rem",
          display: "grid",
          gridTemplateColumns: "minmax(0,2fr) minmax(0,1.4fr)",
          gap: "1.5rem",
        }}
      >
        <div className="neon-outline" />
        <div>
          <h3 style={{ fontSize: 16, marginBottom: 10 }}>Our DNA</h3>
          <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.7 }}>
            We believe the future of tech is invisible: intuitive products, smart
            environments, and content that adapts itself. Our team blends
            engineering, design and strategy to craft holistic experiences —
            from device to cloud to social.
          </p>
          <div
            style={{
              marginTop: 16,
              display: "grid",
              gridTemplateColumns: "repeat(3,minmax(0,1fr))",
              gap: 12,
              fontSize: 12,
              color: "#e5e7eb",
            }}
          >
            <div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>3+</div>
              <div style={{ color: "#9ca3af" }}>Service Verticals</div>
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>End-to-End</div>
              <div style={{ color: "#9ca3af" }}>From idea to rollout</div>
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>Human-Centric</div>
              <div style={{ color: "#9ca3af" }}>Design for people first</div>
            </div>
          </div>
        </div>
        <div
          style={{
            borderRadius: "18px",
            padding: "1.2rem 1.4rem",
            border: "1px solid rgba(148,163,184,0.4)",
            background:
              "linear-gradient(135deg,rgba(245,183,74,0.08),rgba(15,23,42,0.9))",
            fontSize: 13,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: "#facc15",
              marginBottom: 8,
            }}
          >
            What we optimise for
          </div>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              color: "#e5e7eb",
            }}
          >
            <li>• Business outcomes, not vanity metrics.</li>
            <li>• Systems that are maintainable and scalable.</li>
            <li>• Delightful, cinematic user experiences.</li>
          </ul>
          <div
            style={{
              position: "absolute",
              width: 120,
              height: 120,
              borderRadius: "999px",
              background:
                "radial-gradient(circle,rgba(56,189,248,0.4),transparent)",
              filter: "blur(10px)",
              right: -30,
              bottom: -40,
            }}
          />
        </div>
      </div>
    </Section>
  );
}

/* ---------------- SERVICES SECTION ---------------- */

const SERVICE_CATEGORIES = [
  {
    id: "web",
    title: "Web Development",
    tag: "Web",
    description:
      "High-performance, animation-rich web apps that feel like native products.",
    bullets: [
      "Responsive, mobile-first frontends",
      "3D experiences with WebGL / R3F",
      "Landing pages & dashboards",
    ],
  },
  {
    id: "android",
    title: "Android App Development",
    tag: "Android",
    description:
      "Android experiences tuned for speed, ease-of-use and real-world constraints.",
    bullets: [
      "Native & cross-platform builds",
      "Push, auth, in-app analytics",
      "Play Store launch support",
    ],
  },
  {
    id: "iot",
    title: "IoT & Smart Tech",
    tag: "IoT",
    description:
      "Connect devices, collect data and orchestrate environments intelligently.",
    bullets: [
      "Sensor networks & automation",
      "Cloud dashboards & alerts",
      "Edge processing & integrations",
    ],
  },
  {
    id: "smm",
    title: "Social Media Management",
    tag: "SMM",
    description:
      "A consistent digital voice with content systems that don’t burn you out.",
    bullets: [
      "Content calendars & playbooks",
      "Creative assets & motion posts",
      "Performance insights & iteration",
    ],
  },
];

function ServicesSection() {
  return (
    <Section
      id="services"
      kicker="Services"
      title="One partner for product, platforms & presence."
      subtitle="Whether you’re shipping a new product or upgrading your ecosystem, we assemble the right stack of design, engineering and content."
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
          gap: "1.4rem",
        }}
      >
        {SERVICE_CATEGORIES.map((svc, idx) => (
          <motion.div
            key={svc.id}
            className="glass-panel"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
            style={{
              padding: "1.4rem 1.5rem 1.5rem",
              position: "relative",
              overflow: "hidden",
              borderRadius: 20,
              cursor: "pointer",
            }}
          >
            <div className="neon-outline" />
            <div
              style={{
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                color: "#facc15",
                marginBottom: 8,
              }}
            >
              {svc.tag}
            </div>
            <h3 style={{ fontSize: 15, marginBottom: 6 }}>{svc.title}</h3>
            <p
              style={{
                fontSize: 13,
                color: "#9ca3af",
                marginBottom: 10,
                minHeight: 52,
              }}
            >
              {svc.description}
            </p>
            <ul
              style={{
                fontSize: 12,
                color: "#e5e7eb",
                listStyle: "none",
                padding: 0,
                margin: 0,
              }}
            >
              {svc.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
            <motion.div
              style={{
                position: "absolute",
                width: 120,
                height: 120,
                borderRadius: "999px",
                background:
                  idx % 2 === 0
                    ? "radial-gradient(circle,rgba(245,183,74,0.3),transparent)"
                    : "radial-gradient(circle,rgba(56,189,248,0.3),transparent)",
                right: -40,
                top: -40,
                filter: "blur(6px)",
              }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
            />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- PORTFOLIO SECTION ---------------- */

const PROJECTS = [
  {
    name: "NeuroGrid Dashboard",
    type: "Web • IoT",
    description:
      "Real-time energy monitoring dashboard with 3D grid visualizations for industrial devices.",
  },
  {
    name: "PulseWave Commerce",
    type: "Android • Web",
    description:
      "Multi-channel commerce suite with one-tap checkout and live product stories.",
  },
  {
    name: "Beacon Home",
    type: "IoT • Automation",
    description:
      "Smart home stack with scene-based lighting, security and energy automation.",
  },
  {
    name: "Social Orbit Engine",
    type: "SMM • Content Systems",
    description:
      "Content engine powering daily posts, reels and performance loops for digital brands.",
  },
];

function PortfolioSection() {
  return (
    <Section
      id="portfolio"
      kicker="Portfolio"
      title="Concepts that hint at where we’re headed."
      subtitle="A glimpse into the types of ecosystems and experiences we design. Your project could be the next one here."
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr)",
          gap: "1.2rem",
        }}
      >
        {PROJECTS.map((p, idx) => (
          <motion.div
            key={p.name}
            className="glass-panel"
            whileHover={{ rotateX: 7, rotateY: -7, y: -6 }}
            style={{
              padding: "1.3rem 1.4rem",
              transformStyle: "preserve-3d",
              borderRadius: 20,
              border: "1px solid rgba(148,163,184,0.35)",
              background:
                "linear-gradient(135deg,rgba(15,23,42,0.95),rgba(15,23,42,0.8))",
            }}
          >
            <div
              style={{
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                color: "#94a3b8",
                marginBottom: 6,
              }}
            >
              {p.type}
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                marginBottom: 6,
              }}
            >
              {p.name}
            </div>
            <p
              style={{
                fontSize: 13,
                color: "#9ca3af",
                marginBottom: 12,
              }}
            >
              {p.description}
            </p>
            <motion.div
              style={{
                fontSize: 11,
                color: "#e5e7eb",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
              whileHover={{ x: 4 }}
            >
              View case study (concept)
              <span>↗</span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- OFFERS SECTION ---------------- */

const OFFERS = [
  {
    name: "Referral Loop",
    highlight: "Give 10% • Get 10%",
    description:
      "Refer a brand or startup. When they sign up for a project, both of you unlock 10% credit on services.",
  },
  {
    name: "Launch Bundle",
    highlight: "Web + Android + Social",
    description:
      "End-to-end launch stack for new products: site, Android app and social playbook in one aligned package.",
  },
  {
    name: "Smart Space Combo",
    highlight: "IoT + Dashboards",
    description:
      "Bundle smart devices, automations and monitoring dashboards for offices, cafés or studios.",
  },
];

function OffersSection() {
  return (
    <Section
      id="offers"
      kicker="Offers"
      title="Early-stage friendly packages that still feel premium."
      subtitle="We know not every startup wants a huge retainer. These bundles give you leverage and clarity from day one."
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "1.4rem",
        }}
      >
        {OFFERS.map((ofr, idx) => (
          <motion.div
            key={ofr.name}
            className="glass-panel"
            whileHover={{ y: -6, scale: 1.02 }}
            style={{ padding: "1.5rem 1.6rem", borderRadius: 22 }}
          >
            <div className="neon-outline" />
            <div
              style={{
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.16em",
                color: "#facc15",
                marginBottom: 6,
              }}
            >
              {ofr.highlight}
            </div>
            <h3 style={{ fontSize: 16, marginBottom: 4 }}>{ofr.name}</h3>
            <p style={{ fontSize: 13, color: "#9ca3af", marginBottom: 12 }}>
              {ofr.description}
            </p>
            <motion.button
              className="btn-ghost"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{ fontSize: 12 }}
              onClick={() => scrollToId("contact")}
            >
              Ask about this offer
            </motion.button>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- CONTACT SECTION ---------------- */
function ContactSection() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Web Development",
    message: "",
  });
  const [status, setStatus] = useState("idle"); 
// idle | sending | success | error

const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus("sending");

  try {
    const res = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (data.success) {
      setStatus("success");

      setFormData({
        name: "",
        email: "",
        projectType: "Web Development",
        message: "",
      });

      setTimeout(() => setStatus("idle"), 2500);
    } else {
      setStatus("error");
    }
  } catch (err) {
    setStatus("error");
  }
};


  return (
    <Section
      id="contact"
      kicker="Contact"
      title="Let’s architect something future-proof."
      subtitle="Tell us a little about your product or idea and we’ll reply with a direction, not just a quote."
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)",
          gap: "1.8rem",
        }}
      >
     <motion.form
  onSubmit={handleSubmit}
  className="glass-panel"
  style={{
    padding: "1.8rem 1.8rem 1.6rem",
    borderRadius: 22,
    border: "1px solid rgba(148,163,184,0.35)",
    pointerEvents: "auto",   // ✅ FORCE INPUT ACCESS
    zIndex: 100,             // ✅ ABOVE ALL EFFECTS
    position: "relative",   // ✅ REQUIRED for z-index
  }}
>

          <div className="neon-outline" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,minmax(0,1fr))",
              gap: "2rem",   // ✅ More breathing space

            }}
          >
         <input
  required
  type="text"
  placeholder="Name"
  value={formData.name}
  onChange={(e) =>
    setFormData({ ...formData, name: e.target.value })
  }
  style={inputStyle}
/>
<input
  required
  type="email"
  placeholder="you@example.com"
  value={formData.email}
  onChange={(e) =>
    setFormData({ ...formData, email: e.target.value })
  }
  style={inputStyle}
/>

          </div>
          <select
  value={formData.projectType}
  onChange={(e) =>
    setFormData({ ...formData, projectType: e.target.value })
  }
  style={inputStyle}
>
  <option>Web Development</option>
  <option>Android App</option>
  <option>IoT & Smart Tech</option>
  <option>Social Media Management</option>
  <option>Multi-service bundle</option>
</select>

       <textarea
  rows={4}
  placeholder="What are you building? Timelines, goals, current challenges..."
  value={formData.message}
  onChange={(e) =>
    setFormData({ ...formData, message: e.target.value })
  }
  style={{ ...inputStyle, resize: "vertical" }}
/>

          <div
            style={{
              marginTop: 20,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
                  resize: "none",
        padding: "1.2rem 1.4rem",
        lineHeight: "1.6",
         // ✅ BETTER TEXT BREATHING
            }}
          >
            <motion.button
  type="submit"
  className="btn-primary"
  whileHover={{ scale: status === "sending" ? 1 : 1.05, y: status === "sending" ? 0 : -1 }}
  whileTap={{ scale: status === "sending" ? 1 : 0.97 }}
  disabled={status === "sending"}
  style={{
    opacity: status === "sending" ? 0.6 : 1,
    cursor: status === "sending" ? "not-allowed" : "pointer",
  }}
>
  {status === "idle" && "Send Message"}
  {status === "sending" && "Sending..."}
  {status === "success" && "✅ Message Sent"}
  {status === "error" && "❌ Try Again"}
</motion.button>

            <div style={{ fontSize: 11, color: "#9ca3af" }}>
              Or email us directly at{" "}
              <a
                href="mailto:rabnexx@outlook.com"
                style={{ color: "#facc15", textDecoration: "none" }}
              >
                rabnexx@outlook.com
              </a>
            </div>
          </div>
        </motion.form>

        <motion.div
          className="glass-panel"
          style={{
            padding: "1.6rem 1.7rem",
            borderRadius: 22,
            border: "1px solid rgba(148,163,184,0.35)",
            fontSize: 13,
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="neon-outline" />
          <h3 style={{ fontSize: 15, marginBottom: 8 }}>Social Links</h3>
          <p style={{ color: "#9ca3af", marginBottom: 14 }}>
            Stay in the loop as we roll out new case studies, experiments and
            product drops.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <SocialItem
              label="LinkedIn"
              href="https://www.linkedin.com/company/rabnexxinnovation"
              username="/rabnexxinnovation"
            />
            <SocialItem
              label="Instagram"
              href="https://www.instagram.com/rabnexxinnovation"
              username="@rabnexxinnovation"
            />
          </div>
          <div
            style={{
              marginTop: 20,
              paddingTop: 12,
              borderTop: "1px dashed rgba(148,163,184,0.45)",
              fontSize: 11,
              color: "#9ca3af",
            }}
          >
            We typically reply within{" "}
            <span style={{ color: "#e5e7eb" }}>24–48 hours</span>. For urgent
            collaborations or launch-critical timelines, mention your dates in
            the message.
          </div>
        </motion.div>
      </div>
      <footer
        style={{
          marginTop: 40,
          fontSize: 11,
          color: "#6b7280",
          display: "flex",
          justifyContent: "space-between",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <span>© {new Date().getFullYear()} RABNEX Innovations.</span>
        <span>Built for the next generation of smart tech.</span>
      </footer>
    </Section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "0.85rem 1.25rem",   // ✅ EVENLY BALANCED
  borderRadius: 999,
  border: "1px solid rgba(148,163,184,0.5)",
  background: "rgba(15,23,42,0.8)",
  color: "#f1f5f9",             // ✅ Slightly brighter text
  fontSize: 13,
  lineHeight: "1.5",
  outline: "none",
  pointerEvents: "auto",
  zIndex: 200,
  position: "relative",
};



/* Simple label wrapper */
function Field({ label, children, style }) {
  return (
    <div style={{marginBottom: "1.2rem", ...style}}>
      <label
        style={{
          fontSize: 11,
          color: "#9ca3af",
          marginBottom: 4,
          display: "block",
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function SocialItem({ label, href, username }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0.6rem 0.85rem",
        borderRadius: 999,
        border: "1px solid rgba(148,163,184,0.45)",
        background:
          "linear-gradient(120deg,rgba(15,23,42,0.95),rgba(15,23,42,0.8))",
        textDecoration: "none",
        color: "#e5e7eb",
      }}
      whileHover={{ x: 3, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontSize: 12 }}>{label}</span>
        <span style={{ fontSize: 11, color: "#9ca3af" }}>{username}</span>
      </div>
      <span style={{ fontSize: 14 }}>↗</span>
    </motion.a>
  );
}

/* ---------------- ROOT PAGE COMPONENT ---------------- */

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Fake loading – you can wire this to real asset loading if you want
    const t = setTimeout(() => setIsLoaded(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <LoadingScreen isLoaded={isLoaded} />
      <div className="page-shell">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <OffersSection />
        <ContactSection />
      </div>
    </>
  );
}
