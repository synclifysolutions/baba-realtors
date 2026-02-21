import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import babaLogo from "../assets/babalogo.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/layouts" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [animateLogo, setAnimateLogo] = useState(true);
  const location = useLocation();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Replay animation when back at top of hero
      if (window.scrollY < 20 && isHome) {
        setAnimateLogo(false);
        setTimeout(() => {
          setAnimateLogo(true);
        }, 50);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? "bg-navy/95 backdrop-blur-md shadow-navy border-b border-gold/10"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between py-4 px-6">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3 group">

            <div className="relative bg-white px-4 py-2 rounded-md shadow-sm flex items-center justify-center overflow-hidden">

              {animateLogo && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="logo-fragment fragment-1" />
                  <div className="logo-fragment fragment-2" />
                  <div className="logo-fragment fragment-3" />
                  <div className="logo-fragment fragment-4" />
                </div>
              )}

              <img
                src={babaLogo}
                alt="Baba Realtors Logo"
                className={`h-16 w-auto object-contain relative z-10 ${
                  animateLogo ? "logo-main-animate" : ""
                }`}
              />
            </div>

            <div className="flex flex-col items-center leading-none">
              <span className="text-offwhite text-3xl font-light tracking-[0.3em]">
                BABA
              </span>

              <span
                className="mt-1 px-5 py-[2px] text-[10px] uppercase tracking-[0.5em] rounded"
                style={{
                  background: "linear-gradient(90deg, #C6A14A, #E5C76B)",
                  color: "#111"
                }}
              >
                REALTORS
              </span>
            </div>

          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="gold-underline nav-link text-offwhite/90 hover:text-gold text-lg font-medium tracking-wider leading-none"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919171085999"
              className="text-sm font-body font-500 text-gold-light hover:text-gold transition-colors border border-gold/30 px-4 py-2 rounded hover:border-gold/60"
            >
              +91 91710 85999
            </a>

            <Link
              to="/contact"
              className="text-sm font-body font-600 bg-gold-gradient text-navy px-5 py-2 rounded font-semibold hover:opacity-90 transition-opacity"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-offwhite hover:text-gold transition-colors p-2"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>
    </>
  );
}