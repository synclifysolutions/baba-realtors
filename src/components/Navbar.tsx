import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MapPin } from "lucide-react";

const navLinks = [
  { label: "Home",        href: "/" },
  { label: "Our Layouts", href: "/layouts" },
  { label: "About",       href: "/#about" },
  { label: "Contact",     href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const location                  = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === "/";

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
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gold-gradient rounded-sm flex items-center justify-center">
              <MapPin className="w-4 h-4 text-navy" strokeWidth={2.5} />
            </div>
            <div>
              <span className="font-display font-semibold text-offwhite text-lg leading-none tracking-wide block">
                LandMark
              </span>
              <span className="text-gold text-[10px] font-body font-500 tracking-[0.2em] uppercase block leading-none">
                Estates
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="gold-underline nav-link text-offwhite/90 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919876543210"
              className="text-sm font-body font-500 text-gold-light hover:text-gold transition-colors border border-gold/30 px-4 py-2 rounded hover:border-gold/60"
            >
              +91 98765 43210
            </a>
            <Link
              to="/contact"
              className="text-sm font-body font-600 bg-gold-gradient text-navy px-5 py-2 rounded font-semibold hover:opacity-90 transition-opacity"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-offwhite hover:text-gold transition-colors p-2"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-navy/98 backdrop-blur-lg flex flex-col pt-24 px-8 animate-slide-in-right md:hidden">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                to={link.href}
                className={`font-display text-2xl font-medium text-offwhite/90 hover:text-gold transition-colors border-b border-gold/10 pb-4 animate-fade-in-up`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="tel:+919876543210"
              className="text-center font-body font-500 text-gold border border-gold/40 px-4 py-3 rounded text-base"
            >
              +91 98765 43210
            </a>
            <Link
              to="/contact"
              className="text-center font-body font-600 bg-gold-gradient text-navy px-4 py-3 rounded font-semibold text-base"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
