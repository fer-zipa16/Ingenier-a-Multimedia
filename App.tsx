import { useEffect, useState } from "react";

export default function App() {
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const navigateTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0a0a1a", color: "#e0e0ff", overflowX: "hidden" }}>

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1rem 2.5rem",
        background: "rgba(10,10,26,0.85)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(120,80,255,0.15)"
      }}>
        <span style={{ fontWeight: 800, fontSize: "1.4rem", letterSpacing: "0.15em", color: "#a78bfa" }}>NEXARA</span>
        <div style={{ display: "flex", gap: "2rem" }}>
          {["inicio", "que-es", "materias", "contacto"].map((id) => (
            <button
              key={id}
              onClick={() => navigateTo(id)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: activeSection === id ? "#a78bfa" : "#94a3b8",
                fontWeight: activeSection === id ? 700 : 400,
                fontSize: "0.95rem", textTransform: "capitalize",
                transition: "color 0.2s"
              }}
            >
              {id === "que-es" ? "¿Qué es?" : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      {/* ══════════════════════════════════════
          SECCIÓN: INICIO
      ══════════════════════════════════════ */}
      <section
        id="inicio"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 40%, #1e0a3c 0%, #0a0a1a 70%)",
          overflow: "hidden",
          paddingTop: "5rem"
        }}
      >
        {/* Glow blobs */}
        <div style={{
          position: "absolute", width: 500, height: 500, borderRadius: "50%",
          background: "rgba(139,92,246,0.12)", filter: "blur(80px)",
          top: "10%", left: "10%", pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute", width: 400, height: 400, borderRadius: "50%",
          background: "rgba(59,130,246,0.08)", filter: "blur(80px)",
          bottom: "10%", right: "10%", pointerEvents: "none"
        }} />

        {/* Hero content */}
        <div style={{ textAlign: "center", zIndex: 1, maxWidth: 700, padding: "0 1.5rem" }}>
          <h1 style={{
            fontSize: "clamp(3rem, 8vw, 6rem)", fontWeight: 900,
            letterSpacing: "0.08em", margin: 0,
            background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            NEXARA
          </h1>
          <p style={{ fontSize: "1.3rem", color: "#c4b5fd", marginTop: "0.5rem", letterSpacing: "0.05em" }}>
            Sistema de Aprendizaje <span style={{ color: "#60a5fa" }}>Interactivo</span>
          </p>
          <p style={{ color: "#94a3b8", marginTop: "1rem", lineHeight: 1.7, fontSize: "1rem" }}>
            Explora el fascinante mundo de la Ingeniería Multimedia a través de una experiencia digital inmersiva.
          </p>
          <button
            onClick={() => navigateTo("que-es")}
            style={{
              marginTop: "2rem", padding: "0.85rem 2.2rem",
              background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
              border: "none", borderRadius: 50, color: "#fff",
              fontWeight: 700, fontSize: "1rem", cursor: "pointer",
              boxShadow: "0 0 24px rgba(124,58,237,0.45)",
              transition: "transform 0.2s, box-shadow 0.2s"
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.05)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 36px rgba(124,58,237,0.65)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 24px rgba(124,58,237,0.45)";
            }}
          >
            Iniciar Exploración
          </button>
        </div>

        {/* ── SCROLL INDICATOR — CENTRADO ── */}
        <div style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          color: "#64748b",
          fontSize: "0.8rem",
          letterSpacing: "0.1em",
          cursor: "pointer",
          animation: "fadeInUp 1s ease 1s both"
        }} onClick={() => navigateTo("que-es")}>
          <span>Desplázate para explorar</span>
          <svg
            width={24} height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ animation: "bounce 1.8s infinite" }}
          >
            <path d="M7 13l5 5 5-5" />
            <path d="M7 6l5 5 5-5" />
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECCIÓN: ¿QUÉ ES?
      ══════════════════════════════════════ */}
      <section id="que-es" style={{ padding: "6rem 2rem", background: "#0d0d20" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#a78bfa" }}>
            ¿Qué es la Ingeniería Multimedia?
          </h2>
          <p style={{ color: "#7c86a2", marginTop: "1rem", fontSize: "1.1rem" }}>
            Descubre cómo la tecnología y la creatividad se fusionan para crear experiencias digitales únicas.
          </p>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.5rem", marginTop: "3rem"
          }}>
            {[
              { icon: "🎮", title: "Videojuegos", desc: "Diseño e interacción en tiempo real." },
              { icon: "🎨", title: "Diseño Digital", desc: "Interfaces visuales y experiencia de usuario." },
              { icon: "📡", title: "Comunicación", desc: "Redes, transmisión y contenido multimedia." },
              { icon: "🤖", title: "Inteligencia Artificial", desc: "Automatización y visión por computador." },
            ].map((card) => (
              <div key={card.title} style={{
                background: "rgba(139,92,246,0.07)", border: "1px solid rgba(139,92,246,0.2)",
                borderRadius: 16, padding: "2rem 1.5rem",
                transition: "transform 0.2s, box-shadow 0.2s"
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 30px rgba(139,92,246,0.25)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "none";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: "2.5rem" }}>{card.icon}</div>
                <h3 style={{ color: "#c4b5fd", margin: "0.75rem 0 0.5rem", fontWeight: 700 }}>{card.title}</h3>
                <p style={{ color: "#64748b", fontSize: "0.9rem" }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECCIÓN: MATERIAS
      ══════════════════════════════════════ */}
      <section id="materias" style={{ padding: "6rem 2rem", background: "#0a0a1a" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#60a5fa", textAlign: "center" }}>
            Materias Destacadas
          </h2>
          <p style={{ color: "#7c86a2", textAlign: "center", marginTop: "1rem", marginBottom: "3rem" }}>
            Un recorrido por las principales áreas de estudio del programa.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { num: "01", name: "Fundamentos de Programación", color: "#7c3aed" },
              { num: "02", name: "Diseño de Interfaces de Usuario", color: "#2563eb" },
              { num: "03", name: "Producción Audiovisual", color: "#0891b2" },
              { num: "04", name: "Realidad Virtual y Aumentada", color: "#7c3aed" },
              { num: "05", name: "Análisis de Datos Multimedia", color: "#2563eb" },
            ].map((m) => (
              <div key={m.num} style={{
                display: "flex", alignItems: "center", gap: "1.5rem",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12, padding: "1.25rem 1.75rem",
                transition: "background 0.2s"
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(139,92,246,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
                }}
              >
                <span style={{ fontSize: "1.8rem", fontWeight: 900, color: m.color, opacity: 0.6, minWidth: 48 }}>{m.num}</span>
                <span style={{ fontWeight: 600, fontSize: "1.05rem" }}>{m.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECCIÓN: CONTACTO
      ══════════════════════════════════════ */}
      <section id="contacto" style={{ padding: "6rem 2rem", background: "#0d0d20" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#a78bfa" }}>Contacto</h2>
          <p style={{ color: "#7c86a2", margin: "1rem 0 2.5rem" }}>
            ¿Tienes preguntas? Escríbenos y te responderemos pronto.
          </p>
          <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }} onSubmit={(e) => e.preventDefault()}>
            {[
              { id: "name", placeholder: "Tu nombre", type: "text" },
              { id: "email", placeholder: "Tu correo electrónico", type: "email" },
            ].map((f) => (
              <input
                key={f.id}
                type={f.type}
                placeholder={f.placeholder}
                style={{
                  padding: "0.9rem 1.2rem",
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.25)",
                  borderRadius: 10, color: "#e0e0ff", fontSize: "1rem", outline: "none"
                }}
              />
            ))}
            <textarea
              rows={4}
              placeholder="Tu mensaje"
              style={{
                padding: "0.9rem 1.2rem",
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.25)",
                borderRadius: 10, color: "#e0e0ff", fontSize: "1rem", outline: "none", resize: "vertical"
              }}
            />
            <button type="submit" style={{
              padding: "0.9rem", background: "linear-gradient(135deg, #7c3aed, #3b82f6)",
              border: "none", borderRadius: 50, color: "#fff", fontWeight: 700,
              fontSize: "1rem", cursor: "pointer", boxShadow: "0 0 20px rgba(124,58,237,0.4)"
            }}>
              Enviar Mensaje
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: "2rem", textAlign: "center",
        background: "#07070f", color: "#334155", fontSize: "0.85rem"
      }}>
        © {new Date().getFullYear()} NEXARA · Sistema de Aprendizaje Interactivo
      </footer>

      {/* Global keyframes */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        input::placeholder, textarea::placeholder { color: #475569; }
      `}</style>
    </div>
  );
}
