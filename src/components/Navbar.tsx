import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import babaLogo from "../assets/babalogo.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/layouts" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [animateLogo, setAnimateLogo] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";

  // Animate ONLY on first load / refresh
  useEffect(() => {
    setAnimateLogo(true);
  }, []);

  // Only handle background change on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when route changes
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
        <div className="container mx-auto flex items-center justify-between py-1.5 px-6">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative bg-white px-3 py-2 rounded-md shadow-md flex items-center justify-center overflow-hidden">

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
                className={`h-14 w-auto object-contain relative z-10 scale-[1.5] transition-transform duration-700 ${
                  animateLogo ? "logo-main-animate" : ""
                }`}
              />
            </div>

            <div className="flex flex-col items-center leading-none">
              <span className="text-offwhite text-xl font-light tracking-[0.3em]">
                BABA
              </span>

              <span
                className="mt-1 px-3 py-[2px] text-[9px] uppercase tracking-[0.4em] rounded"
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
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="gold-underline nav-link text-offwhite/90 hover:text-gold text-base font-medium tracking-wider"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919171085999"
              className="text-xs font-body text-gold-light hover:text-gold transition-colors border border-gold/30 px-3 py-1 rounded hover:border-gold/60"
            >
              +91 91710 85999
            </a>

            <Link
              to="/contact"
              className="text-xs font-body bg-gold-gradient text-navy px-4 py-1 rounded font-semibold hover:opacity-90 transition-opacity"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-offwhite hover:text-gold transition-colors p-1"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

        {/* ✅ MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-navy/95 backdrop-blur-md border-t border-gold/10 px-6 py-4 space-y-4">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block text-offwhite/90 hover:text-gold text-sm tracking-wider"
              >
                {link.label}
              </Link>
            ))}

            <a
              href="tel:+919171085999"
              className="block text-gold-light border border-gold/30 px-3 py-2 rounded text-center"
            >
              +91 91710 85999
            </a>

            <Link
              to="/contact"
              className="block bg-gold-gradient text-navy py-2 rounded text-center font-semibold"
            >
              Enquire Now
            </Link>

          </div>
        </div>
      </header>
    </>
  );
}