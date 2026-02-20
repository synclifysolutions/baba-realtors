import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const layoutLinks = [
  { label: "Sunrise Enclave",  href: "/layouts/sunrise-enclave" },
  { label: "Heritage Gardens", href: "/layouts/heritage-gardens" },
  { label: "Meridian Valley",  href: "/layouts/meridian-valley" },
];

const quickLinks = [
  { label: "Home",        href: "/" },
  { label: "Our Layouts", href: "/layouts" },
  { label: "Contact",     href: "/contact" },
  { label: "Why Land?",   href: "/#why-invest" },
];

const socialLinks = [
  { icon: Facebook,  href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin,  href: "#", label: "LinkedIn" },
  { icon: Youtube,   href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep border-t-2 border-gold/30 relative overflow-hidden">
      {/* subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--gold)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--gold)) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="container mx-auto px-6 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-gold-gradient rounded-sm flex items-center justify-center">
                <MapPin className="w-4 h-4 text-navy" strokeWidth={2.5} />
              </div>
              <div>
                <span className="font-display font-semibold text-offwhite text-lg leading-none block">LandMark</span>
                <span className="text-gold text-[10px] font-body tracking-[0.2em] uppercase block leading-none">Estates</span>
              </div>
            </div>
            <p className="text-offwhite/60 text-sm font-body leading-relaxed mb-6">
              Trusted land developers delivering DTCP & RERA approved gated community plots across prime growth corridors since 2005.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-gold/20 flex items-center justify-center text-offwhite/50 hover:text-gold hover:border-gold hover:shadow-gold transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-offwhite font-medium text-base mb-5 relative">
              Quick Links
              <span className="block w-8 h-0.5 bg-gold-gradient mt-2" />
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-offwhite/60 hover:text-gold font-body text-sm transition-colors gold-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Layouts */}
          <div>
            <h3 className="font-display text-offwhite font-medium text-base mb-5 relative">
              Our Layouts
              <span className="block w-8 h-0.5 bg-gold-gradient mt-2" />
            </h3>
            <ul className="space-y-3">
              {layoutLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-offwhite/60 hover:text-gold font-body text-sm transition-colors gold-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-offwhite font-medium text-base mb-5 relative">
              Contact Us
              <span className="block w-8 h-0.5 bg-gold-gradient mt-2" />
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-offwhite/60 text-sm font-body leading-relaxed">
                  42, Third Floor, Anna Salai<br />Chennai – 600 002
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:+919876543210" className="text-offwhite/60 hover:text-gold text-sm font-body transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:info@landmarkestates.in" className="text-offwhite/60 hover:text-gold text-sm font-body transition-colors">
                  info@landmarkestates.in
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <Clock className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-offwhite/60 text-sm font-body leading-relaxed">
                  Mon–Sat: 9 AM – 7 PM<br />Sun: 10 AM – 5 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gold/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-offwhite/40 text-xs font-body">
            © {new Date().getFullYear()} LandMark Estates. All rights reserved.
          </p>
          <p className="text-offwhite/30 text-xs font-body">
            DTCP Approved · RERA Registered · 100% Clear Titles
          </p>
        </div>
      </div>
    </footer>
  );
}
