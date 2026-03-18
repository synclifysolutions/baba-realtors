import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
} from "lucide-react";
import babaLogo from "../assets/babalogo.png";

const layoutLinks = [
  { label: "Kaanchi Kaviya Garden", href: "/layouts/kaanchi-kaviya-garden" },
  { label: "Kaanchi Model City", href: "/layouts/kaanchi-model-city" },
  { label: "Vettri Green Field", href: "/layouts/Vettri-Green-Field" },
  { label: "Kaanchi Subam Nagar", href: "/layouts/kaanchi-subam-nagar" },
  { label: "Guru Thadshinamurthy Nagar", href: "/layouts/thadshinamurthynagar" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Our Projects", href: "/layouts" },
  { label: "Contact", href: "/contact" },
  { label: "Why Land?", href: "/#why-invest" },
];

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/share/18WWFDbkfn/", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/@babarealtors_ambattur", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep border-t-2 border-gold/30 relative overflow-hidden">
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
          <div className="lg:col-span-1 text-center">
            <div className="mb-6 flex justify-center">
              <div className="bg-white rounded-md px-5 py-4 shadow-md inline-flex items-center justify-center">
                <img
                  src={babaLogo}
                  alt="Baba Realtors Logo"
                  className="h-24 w-auto object-contain"
                />
              </div>
            </div>

            <p className="text-offwhite/60 text-sm font-body leading-relaxed mb-6 max-w-xs mx-auto">
              Trusted land developers delivering DTCP & RERA approved gated
              community plots across prime growth corridors since 2005.
            </p>

            <div className="flex items-center justify-center gap-3">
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
            <h3 className="font-display text-offwhite font-medium text-base mb-5">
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

          {/* Our Projects */}
          <div>
            <h3 className="font-display text-offwhite font-medium text-base mb-5">
              Our Projects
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
            <h3 className="font-display text-offwhite font-medium text-base mb-5">
              Contact Us
              <span className="block w-8 h-0.5 bg-gold-gradient mt-2" />
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-offwhite/60 text-sm font-body leading-relaxed">
                  46/70 North, N Park St, Venkatapuram, Ambattur,<br />
                  Chennai, Tamil Nadu 600053
                </span>
              </li>

              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="tel:+919171085999"
                  className="text-offwhite/60 hover:text-gold text-sm font-body transition-colors"
                >
                  +91 9171085999
                </a>
              </li>

              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a
                  href="mailto:babarealtors14@gmail.com"
                  className="text-offwhite/60 hover:text-gold text-sm font-body transition-colors"
                >
                  babarealtors14@gmail.com
                </a>
              </li>

              <li className="flex gap-3 items-start">
                <Clock className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-offwhite/60 text-sm font-body leading-relaxed">
                  Mon–Sat: 9 AM – 7 PM<br />
                  Sun: 10 AM – 5 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gold/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          
          <p className="text-offwhite/40 text-xs font-body">
            © {new Date().getFullYear()} LandMark Estates. All rights reserved.
          </p>

          <p className="text-offwhite/30 text-xs font-body">
            DTCP Approved · RERA Registered · 100% Clear Titles
          </p>

          <p className="text-offwhite/40 text-xs font-body">
            Developed by{" "}
            <a
              href="https://synclifysolutions.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors font-medium"
            >
              SynclifySolutions
            </a>
          </p>

        </div>
      </div>
    </footer>
  );
}