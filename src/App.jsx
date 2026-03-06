import { useState, useEffect } from "react";

const HERO_IMAGE = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80&fit=crop";
const BANNER_IMAGE = "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=80&fit=crop";

const PRODUCTS = [
  { id: 1, name: "Classic White Tee",  price: "$65",  tag: "NEW",       img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&fit=crop", accent: "#FF6B35" },
  { id: 2, name: "Midnight Hoodie",    price: "$145", tag: "BESTSELLER", img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80&fit=crop", accent: "#4ECDC4" },
  { id: 3, name: "Cargo Trousers",     price: "$175", tag: "LIMITED",    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4f51?w=600&q=80&fit=crop", accent: "#FFB830" },
  { id: 4, name: "Linen Shirt",        price: "$110", tag: "SUMMER",     img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80&fit=crop", accent: "#6BCB77" },
  { id: 5, name: "Bomber Jacket",      price: "$310", tag: "FW25",       img: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80&fit=crop", accent: "#FF8FA3" },
  { id: 6, name: "Wide Leg Denim",     price: "$190", tag: "ESSENTIAL",  img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80&fit=crop", accent: "#9B89F5" },
];

const LOOKBOOK = [
  { img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80&fit=crop", label: "Urban Edge" },
  { img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80&fit=crop",  label: "Street Luxe" },
  { img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80&fit=crop",  label: "Daily Essential" },
];

/* ─── WELCOME SCREEN ─────────────────────────────────────────────────────── */
function WelcomeScreen({ user, onDismiss }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 150);
    const t2 = setTimeout(() => setPhase(2), 1800);
    const t3 = setTimeout(() => setPhase(3), 3200);
    const t4 = setTimeout(onDismiss, 4000);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "#FF6B35",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column",
      transition: "transform 0.9s cubic-bezier(0.76,0,0.24,1)",
      transform: phase === 3 ? "translateY(-100%)" : "translateY(0)",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: "clamp(100px,22vw,320px)",
        color: "rgba(255,255,255,0.06)",
        letterSpacing: "-0.04em",
        userSelect: "none", pointerEvents: "none",
        whiteSpace: "nowrap",
      }}>VØID</div>

      <div style={{
        position: "relative", zIndex: 2, textAlign: "center", padding: "2rem",
        opacity: phase >= 1 ? 1 : 0,
        transform: phase >= 1 ? "translateY(0)" : "translateY(36px)",
        transition: "opacity 0.7s, transform 0.7s cubic-bezier(0.34,1.3,0.64,1)",
      }}>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
          fontSize: "clamp(12px,1.4vw,15px)", letterSpacing: "0.3em",
          color: "rgba(255,255,255,0.75)", marginBottom: "0.6rem", textTransform: "uppercase",
        }}>Welcome back</p>

        <h1 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: "clamp(48px,9vw,120px)",
          color: "#fff", lineHeight: 1, letterSpacing: "-0.03em",
        }}>
          {user.charAt(0).toUpperCase() + user.slice(1)}
        </h1>

        <div style={{
          height: 4, background: "#fff", borderRadius: 2, marginTop: "1rem",
          width: phase >= 1 ? "100%" : "0%",
          transition: "width 0.8s 0.35s cubic-bezier(0.34,1.2,0.64,1)",
        }} />

        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(14px,1.4vw,17px)",
          color: "rgba(255,255,255,0.8)", marginTop: "1.25rem",
          opacity: phase >= 1 ? 1 : 0,
          transition: "opacity 0.6s 0.55s",
        }}>
          Your drop is waiting. ✦
        </p>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "rgba(255,255,255,0.2)" }}>
        <div style={{
          height: "100%", background: "#fff",
          width: phase >= 2 ? "100%" : phase >= 1 ? "55%" : "0%",
          transition: "width 1.1s cubic-bezier(0.25,0.46,0.45,0.94)",
        }} />
      </div>
    </div>
  );
}

/* ─── AUTH MODAL ─────────────────────────────────────────────────────────── */
function AuthModal({ mode, onClose, onAuth }) {
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!email) return;
    setLoading(true);
    setTimeout(() => onAuth(isLogin ? email.split("@")[0] : (name || email.split("@")[0])), 900);
  };

  const iStyle = {
    display: "block", width: "100%", padding: "13px 15px", marginBottom: "11px",
    background: "#f7f7f5", border: "2px solid transparent", borderRadius: "10px",
    fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#1a1a1a",
    outline: "none", transition: "border-color 0.2s", boxSizing: "border-box",
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(15,15,15,0.55)", backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "1rem", animation: "fadeIn 0.22s ease",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#fff", borderRadius: "20px",
        width: "min(460px, 100%)", padding: "clamp(1.5rem,5vw,2.5rem)",
        boxShadow: "0 30px 80px rgba(0,0,0,0.18)",
        animation: "modalUp 0.32s cubic-bezier(0.34,1.2,0.64,1)",
        position: "relative",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 5,
          background: "linear-gradient(90deg,#FF6B35,#FF9A6C)",
          borderRadius: "20px 20px 0 0",
        }} />

        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16,
          background: "#f2f2f0", border: "none", borderRadius: "50%",
          width: 32, height: 32, fontSize: 18, cursor: "pointer", color: "#666",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>×</button>

        <h2 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 700,
          fontSize: "clamp(22px,4vw,30px)", color: "#1a1a1a",
          marginBottom: "0.3rem", marginTop: "0.5rem",
        }}>{isLogin ? "Welcome back" : "Join VØID"}</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#999", marginBottom: "1.6rem" }}>
          {isLogin ? "Sign in to your account." : "Get early access to every drop."}
        </p>

        {!isLogin && (
          <input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} style={iStyle}
            onFocus={e => e.target.style.borderColor = "#FF6B35"}
            onBlur={e  => e.target.style.borderColor = "transparent"} />
        )}
        <input placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} style={iStyle}
          onFocus={e => e.target.style.borderColor = "#FF6B35"}
          onBlur={e  => e.target.style.borderColor = "transparent"} />
        <input type="password" placeholder="Password" style={{ ...iStyle, marginBottom: "1.4rem" }}
          onFocus={e => e.target.style.borderColor = "#FF6B35"}
          onBlur={e  => e.target.style.borderColor = "transparent"} />

        <button onClick={submit} disabled={loading} style={{
          width: "100%", padding: "14px",
          background: loading ? "#FFAD90" : "linear-gradient(135deg,#FF6B35,#FF8B5E)",
          border: "none", borderRadius: "10px",
          fontFamily: "'Syne', sans-serif", fontWeight: 700,
          fontSize: 16, color: "#fff", cursor: loading ? "default" : "pointer",
          transition: "all 0.2s", boxShadow: "0 4px 18px rgba(255,107,53,0.38)",
        }}
          onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(255,107,53,0.48)"; }}}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 18px rgba(255,107,53,0.38)"; }}
        >
          {loading ? "..." : isLogin ? "Sign In" : "Create Account"}
        </button>

        <p style={{ textAlign: "center", marginTop: "1.1rem", fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#aaa" }}>
          {isLogin ? "No account? " : "Already joined? "}
          <span onClick={() => setIsLogin(!isLogin)} style={{ color: "#FF6B35", cursor: "pointer", fontWeight: 600 }}>
            {isLogin ? "Join now" : "Sign in"}
          </span>
        </p>
      </div>
    </div>
  );
}

/* ─── PRODUCT CARD ───────────────────────────────────────────────────────── */
function ProductCard({ product, index }) {
  const [hovered, setHovered] = useState(false);
  const [loaded,  setLoaded]  = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff", borderRadius: "16px", overflow: "hidden", cursor: "pointer",
        transition: "transform 0.32s cubic-bezier(0.34,1.2,0.64,1), box-shadow 0.32s",
        transform:  hovered ? "translateY(-7px)" : "translateY(0)",
        boxShadow:  hovered
          ? `0 20px 50px rgba(0,0,0,0.13), 0 0 0 2.5px ${product.accent}`
          : "0 2px 14px rgba(0,0,0,0.07)",
        animationName: "cardIn",
        animationDuration: "0.55s",
        animationDelay: `${index * 75}ms`,
        animationFillMode: "both",
      }}
    >
      <div style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden", background: `${product.accent}18` }}>
        {!loaded && (
          <div style={{
            position: "absolute", inset: 0,
            background: `linear-gradient(135deg,${product.accent}22,${product.accent}44)`,
            animation: "shimmer 1.4s ease-in-out infinite",
          }} />
        )}
        <img src={product.img} alt={product.name} onLoad={() => setLoaded(true)} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.35s",
          transform: hovered ? "scale(1.07)" : "scale(1)",
          opacity: loaded ? 1 : 0,
        }} />

        <div style={{
          position: "absolute", top: 11, left: 11,
          background: product.accent, color: "#fff",
          padding: "4px 11px", borderRadius: "20px",
          fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: "0.05em",
        }}>{product.tag}</div>

        <div style={{
          position: "absolute", bottom: 11, left: 11, right: 11,
          background: "#1a1a1a", color: "#fff",
          padding: "11px", borderRadius: "9px",
          fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, textAlign: "center",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 0.28s, transform 0.28s",
        }}>+ Add to Cart</div>
      </div>

      <div style={{ padding: "0.9rem 1rem 1.1rem" }}>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: "#1a1a1a", marginBottom: "0.4rem" }}>
          {product.name}
        </h3>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 17, color: product.accent }}>
            {product.price}
          </span>
          <div style={{ display: "flex", gap: 4 }}>
            {["S","M","L"].map(s => (
              <span key={s} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#aaa",
                border: "1px solid #e8e8e8", borderRadius: 5, padding: "2px 6px",
              }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── LOOKBOOK ITEM ──────────────────────────────────────────────────────── */
function LookbookItem({ item, tall }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: "16px", overflow: "hidden",
        aspectRatio: tall ? "3/4" : "2/3",
        position: "relative", cursor: "pointer",
        transition: "box-shadow 0.32s, transform 0.32s",
        boxShadow: hov ? "0 20px 48px rgba(0,0,0,0.17)" : "0 4px 14px rgba(0,0,0,0.07)",
        transform: hov ? "scale(1.015)" : "scale(1)",
      }}
    >
      <img src={item.img} alt={item.label} style={{
        width: "100%", height: "100%", objectFit: "cover",
        transition: "transform 0.55s",
        transform: hov ? "scale(1.07)" : "scale(1)",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.52) 0%,transparent 50%)" }} />
      <div style={{
        position: "absolute", bottom: 14, left: 14,
        fontFamily: "'Syne', sans-serif", fontWeight: 700,
        fontSize: "clamp(13px,1.4vw,17px)", color: "#fff",
      }}>{item.label}</div>
    </div>
  );
}

/* ─── APP ────────────────────────────────────────────────────────────────── */
export default function App() {
  const [authModal,    setAuthModal]    = useState(null);
  const [user,         setUser]         = useState(null);
  const [showWelcome,  setShowWelcome]  = useState(false);
  const [scrollY,      setScrollY]      = useState(0);
  const [mobileMenu,   setMobileMenu]   = useState(false);
  const [heroLoaded,   setHeroLoaded]   = useState(false);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleAuth = (username) => {
    setAuthModal(null);
    setUser(username);
    setShowWelcome(true);
  };

  const navScrolled = scrollY > 55;

  return (
    <div style={{ background: "#f9f9f7", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f9f9f7; }
        ::-webkit-scrollbar-thumb { background: #FF6B35; border-radius: 3px; }
        ::placeholder { color: #bbb; }
        @keyframes heroFade   { from{opacity:0;transform:scale(1.05)} to{opacity:1;transform:scale(1)} }
        @keyframes floatUp    { from{opacity:0;transform:translateY(38px)} to{opacity:1;transform:translateY(0)} }
        @keyframes tickerMove { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes cardIn     { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer    { 0%,100%{opacity:.5} 50%{opacity:1} }
        @keyframes fadeIn     { from{opacity:0} to{opacity:1} }
        @keyframes modalUp    { from{transform:translateY(28px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes slideDown  { from{opacity:0;transform:translateY(-14px)} to{opacity:1;transform:translateY(0)} }
        @media (max-width: 768px) {
          .desktop-only   { display: none !important; }
          .hamburger      { display: flex !important; }
          .hero-ctas      { flex-direction: column !important; }
          .lookbook-grid  { grid-template-columns: 1fr !important; }
          .footer-cols    { flex-direction: column !important; gap: 2rem !important; }
        }
        @media (min-width: 769px) {
          .hamburger { display: none !important; }
        }
      `}</style>

      {showWelcome  && <WelcomeScreen user={user} onDismiss={() => setShowWelcome(false)} />}
      {authModal    && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} onAuth={handleAuth} />}

      {/* ── MOBILE MENU ── */}
      {mobileMenu && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 800, background: "#fff",
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", gap: "1.8rem",
          animation: "slideDown 0.28s ease",
        }}>
          <button onClick={() => setMobileMenu(false)} style={{
            position: "absolute", top: 18, right: 18,
            background: "#f2f2f0", border: "none", borderRadius: "50%",
            width: 38, height: 38, fontSize: 20, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>×</button>
          {["Collection","Lookbook","About","Stockists"].map(l => (
            <a key={l} href="#" onClick={() => setMobileMenu(false)} style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 700,
              fontSize: 28, color: "#1a1a1a", textDecoration: "none",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.color = "#FF6B35"}
              onMouseLeave={e => e.currentTarget.style.color = "#1a1a1a"}
            >{l}</a>
          ))}
          <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.5rem" }}>
            {user ? (
              <button onClick={() => { setUser(null); setMobileMenu(false); }} style={{
                padding: "12px 26px", background: "#1a1a1a", color: "#fff",
                border: "none", borderRadius: "9px",
                fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer",
              }}>Sign Out</button>
            ) : (
              <>
                <button onClick={() => { setAuthModal("login"); setMobileMenu(false); }} style={{
                  padding: "12px 24px", background: "#f2f2f0", color: "#1a1a1a",
                  border: "none", borderRadius: "9px",
                  fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer",
                }}>Sign In</button>
                <button onClick={() => { setAuthModal("signup"); setMobileMenu(false); }} style={{
                  padding: "12px 24px", background: "#FF6B35", color: "#fff",
                  border: "none", borderRadius: "9px",
                  fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer",
                }}>Join Now</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
        height: 66, display: "flex", alignItems: "center",
        justifyContent: "space-between",
        padding: "0 clamp(1rem,5vw,4rem)",
        background: navScrolled ? "rgba(255,255,255,0.96)" : "transparent",
        backdropFilter: navScrolled ? "blur(14px)" : "none",
        boxShadow: navScrolled ? "0 1px 0 rgba(0,0,0,0.07)" : "none",
        transition: "all 0.32s",
      }}>
        <div style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 25,
          color: navScrolled ? "#1a1a1a" : "#fff",
          letterSpacing: "-0.03em", transition: "color 0.32s",
        }}>VØID</div>

        <div className="desktop-only" style={{ display: "flex", gap: "2.5rem" }}>
          {["Collection","Lookbook","About","Stockists"].map(l => (
            <a key={l} href="#" style={{
              fontFamily: "'DM Sans',sans-serif", fontWeight: 500, fontSize: 15,
              color: navScrolled ? "#555" : "rgba(255,255,255,0.85)",
              textDecoration: "none", transition: "color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.color = "#FF6B35"}
              onMouseLeave={e => e.currentTarget.style.color = navScrolled ? "#555" : "rgba(255,255,255,0.85)"}
            >{l}</a>
          ))}
        </div>

        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
          {user ? (
            <div style={{ display: "flex", gap: "0.7rem", alignItems: "center" }}>
              <div style={{
                width: 34, height: 34, borderRadius: "50%",
                background: "linear-gradient(135deg,#FF6B35,#FF9A6C)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: "#fff",
              }}>{user[0].toUpperCase()}</div>
              <button onClick={() => setUser(null)} style={{
                background: "none", border: "none",
                fontFamily: "'DM Sans',sans-serif", fontSize: 13,
                color: navScrolled ? "#999" : "rgba(255,255,255,0.7)", cursor: "pointer",
              }}>Sign out</button>
            </div>
          ) : (
            <div className="desktop-only" style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => setAuthModal("login")} style={{
                background: "none",
                border: `1.5px solid ${navScrolled ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.4)"}`,
                padding: "7px 17px", borderRadius: "8px",
                fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 14,
                color: navScrolled ? "#1a1a1a" : "#fff", cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#FF6B35"; e.currentTarget.style.color = "#FF6B35"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = navScrolled ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.4)"; e.currentTarget.style.color = navScrolled ? "#1a1a1a" : "#fff"; }}
              >Sign in</button>
              <button onClick={() => setAuthModal("signup")} style={{
                background: "#FF6B35", border: "none", padding: "7px 17px", borderRadius: "8px",
                fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 14,
                color: "#fff", cursor: "pointer", transition: "all 0.2s",
                boxShadow: "0 2px 10px rgba(255,107,53,0.35)",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "#e85e2a"}
                onMouseLeave={e => e.currentTarget.style.background = "#FF6B35"}
              >Join</button>
            </div>
          )}

          <button className="hamburger" onClick={() => setMobileMenu(true)} style={{
            background: "none", border: "none", cursor: "pointer",
            flexDirection: "column", gap: 5, padding: "6px",
          }}>
            {[0,1,2].map(i => (
              <div key={i} style={{
                width: 23, height: 2, borderRadius: 2,
                background: navScrolled ? "#1a1a1a" : "#fff",
                transition: "background 0.32s",
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: "relative", height: "100vh", minHeight: 560, overflow: "hidden" }}>
        <img src={HERO_IMAGE} alt="Hero" onLoad={() => setHeroLoaded(true)} style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", filter: "brightness(0.6)",
          animation: heroLoaded ? "heroFade 1.1s ease both" : "none",
          transform: `translateY(${scrollY * 0.22}px)`,
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom,rgba(0,0,0,0.08) 0%,rgba(0,0,0,0.12) 40%,rgba(0,0,0,0.58) 100%)",
        }} />
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 5, background: "linear-gradient(to bottom,#FF6B35,rgba(255,107,53,0))" }} />

        <div style={{
          position: "relative", zIndex: 2, height: "100%",
          display: "flex", flexDirection: "column", justifyContent: "flex-end",
          padding: "0 clamp(1.5rem,6vw,7rem) clamp(3rem,7vw,5.5rem)",
          animation: heroLoaded ? "floatUp 0.9s 0.25s both" : "none",
        }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.55rem",
            background: "rgba(255,107,53,0.92)",
            padding: "5px 13px", borderRadius: "20px",
            marginBottom: "1.1rem", alignSelf: "flex-start",
          }}>
            <span style={{ width: 6, height: 6, background: "#fff", borderRadius: "50%", display: "block" }} />
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 12, color: "#fff", letterSpacing: "0.1em" }}>
              FW 2025 — NOW LIVE
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: "clamp(46px,9vw,128px)",
            color: "#fff", lineHeight: "0.94", letterSpacing: "-0.03em", marginBottom: "1.1rem",
          }}>
            Wear<br />
            <span style={{ color: "#FF6B35" }}>Bold.</span>
          </h1>

          <p style={{
            fontFamily: "'DM Sans',sans-serif",
            fontSize: "clamp(15px,1.7vw,18px)", color: "rgba(255,255,255,0.78)",
            maxWidth: 440, lineHeight: 1.65, marginBottom: "2rem",
          }}>
            Clothes for the ones who own the room before they say a word. New collection — limited pieces.
          </p>

          <div className="hero-ctas" style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
            <button style={{
              background: "#FF6B35", border: "none", padding: "14px 34px", borderRadius: "10px",
              fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: "#fff",
              cursor: "pointer", transition: "all 0.22s", boxShadow: "0 5px 22px rgba(255,107,53,0.44)",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 9px 30px rgba(255,107,53,0.52)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";  e.currentTarget.style.boxShadow = "0 5px 22px rgba(255,107,53,0.44)"; }}
            >Shop the Drop →</button>
            <button style={{
              background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)",
              border: "1.5px solid rgba(255,255,255,0.38)",
              padding: "14px 34px", borderRadius: "10px",
              fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: "#fff",
              cursor: "pointer", transition: "all 0.22s",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.24)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.14)"}
            >View Lookbook</button>
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div style={{ background: "#FF6B35", overflow: "hidden", padding: "12px 0" }}>
        <div style={{ display: "flex", animation: "tickerMove 20s linear infinite", width: "max-content", whiteSpace: "nowrap" }}>
          {[...Array(10)].map((_,i) => (
            <span key={i} style={{
              fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13,
              color: "#fff", marginRight: "3rem", letterSpacing: "0.08em",
            }}>
              NEW DROP ✦ FREE SHIPPING OVER $150 ✦ FW25 ESSENTIALS ✦ LIMITED UNITS ✦ VØID
            </span>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ── */}
      <section style={{ padding: "clamp(3rem,7vw,7rem) clamp(1.5rem,5vw,5rem)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "clamp(1.5rem,3vw,3rem)", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#FF6B35", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.35rem" }}>
              — Fall / Winter 2025
            </p>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(26px,5vw,54px)", color: "#1a1a1a", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              The Collection
            </h2>
          </div>
          <a href="#" style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 15, color: "#FF6B35", textDecoration: "none", borderBottom: "2px solid #FF6B35", paddingBottom: "2px" }}>
            View all →
          </a>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(250px,100%),1fr))",
          gap: "clamp(0.9rem,2.2vw,1.8rem)",
        }}>
          {PRODUCTS.map((p,i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* ── MID BANNER ── */}
      <section style={{
        margin: "0 clamp(1.5rem,5vw,5rem)",
        borderRadius: "20px", overflow: "hidden",
        position: "relative", height: "clamp(280px,40vw,500px)",
      }}>
        <img src={BANNER_IMAGE} alt="Banner" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.58)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(255,107,53,0.55) 0%,transparent 60%)" }} />
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "clamp(2rem,6vw,5.5rem)",
        }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: "clamp(11px,1.1vw,13px)", color: "rgba(255,255,255,0.78)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.65rem" }}>
            Limited Edition
          </p>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(30px,6vw,78px)", color: "#fff", lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "1.4rem" }}>
            The Archive<br />Drop
          </h2>
          <button style={{
            background: "#fff", border: "none", padding: "13px 30px", borderRadius: "9px",
            fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#FF6B35",
            cursor: "pointer", alignSelf: "flex-start", transition: "transform 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateX(4px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateX(0)"}
          >Explore →</button>
        </div>
      </section>

      {/* ── LOOKBOOK ── */}
      <section style={{ padding: "clamp(3rem,7vw,7rem) clamp(1.5rem,5vw,5rem)" }}>
        <div style={{ textAlign: "center", marginBottom: "clamp(1.5rem,3vw,3rem)" }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#FF6B35", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.35rem" }}>
            — Visual Stories
          </p>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(26px,5vw,54px)", color: "#1a1a1a", letterSpacing: "-0.02em" }}>
            Lookbook
          </h2>
        </div>
        <div className="lookbook-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 0.9fr 1fr", gap: "clamp(0.75rem,1.8vw,1.4rem)" }}>
          {LOOKBOOK.map((item,i) => <LookbookItem key={i} item={item} tall={i === 0} />)}
        </div>
      </section>

      {/* ── JOIN CTA ── */}
      {!user && (
        <section style={{
          margin: "0 clamp(1.5rem,5vw,5rem) clamp(3rem,6vw,6rem)",
          background: "linear-gradient(135deg,#1c1c1c,#2a2a2a)",
          borderRadius: "20px",
          padding: "clamp(2.5rem,6vw,5rem)",
          textAlign: "center", position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "-30%", right: "-5%", width: "40%", aspectRatio: "1",
            background: "radial-gradient(circle,rgba(255,107,53,0.22) 0%,transparent 70%)",
            pointerEvents: "none",
          }} />
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 13, color: "#FF6B35", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.65rem" }}>
            Members Only
          </p>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(24px,4vw,50px)", color: "#fff", letterSpacing: "-0.02em", marginBottom: "0.85rem" }}>
            Early Access to Every Drop
          </h2>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(14px,1.5vw,17px)", color: "rgba(255,255,255,0.5)", maxWidth: 400, margin: "0 auto 1.8rem", lineHeight: 1.65 }}>
            Join VØID — free shipping, exclusive colorways, and first access to new releases.
          </p>
          <button onClick={() => setAuthModal("signup")} style={{
            background: "#FF6B35", border: "none", padding: "14px 38px", borderRadius: "10px",
            fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: "#fff",
            cursor: "pointer", boxShadow: "0 5px 24px rgba(255,107,53,0.42)", transition: "all 0.22s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 9px 32px rgba(255,107,53,0.52)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";  e.currentTarget.style.boxShadow = "0 5px 24px rgba(255,107,53,0.42)"; }}
          >Join for Free →</button>
        </section>
      )}

      {/* ── FOOTER ── */}
      <footer style={{ background: "#1a1a1a", padding: "clamp(2.5rem,5vw,4rem) clamp(1.5rem,5vw,5rem)" }}>
        <div className="footer-cols" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem", marginBottom: "2.5rem" }}>
          <div style={{ maxWidth: 250 }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 26, color: "#fff", marginBottom: "0.65rem" }}>VØID</div>
            <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#666", lineHeight: 1.7 }}>
              Clothes for people who move through the world on their own terms.
            </p>
          </div>
          {[
            { title: "Shop",    links: ["New Arrivals","Tops","Bottoms","Outerwear"] },
            { title: "Company", links: ["About","Careers","Press","Stockists"] },
            { title: "Support", links: ["Sizing","Returns","Shipping","Contact"] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: "0.9rem" }}>{col.title}</h4>
              {col.links.map(l => (
                <div key={l} style={{ marginBottom: "0.55rem" }}>
                  <a href="#" style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#666", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#FF6B35"}
                    onMouseLeave={e => e.currentTarget.style.color = "#666"}
                  >{l}</a>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "1.4rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#444" }}>© 2025 VØID. All rights reserved.</p>
          <div style={{ display: "flex", gap: "1.4rem" }}>
            {["Instagram","TikTok","Twitter"].map(s => (
              <a key={s} href="#" style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#444", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#FF6B35"}
                onMouseLeave={e => e.currentTarget.style.color = "#444"}
              >{s}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
