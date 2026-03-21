import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Calendar, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Helmet } from 'react-helmet-async';

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <main className="pt-24 min-h-screen bg-offwhite">
      <Helmet>
        <title>DTCP Approved Plots in Ambattur | Baba Realtors</title>
        <meta name="description" content="Looking for premium plots in Ambattur? Baba Realtors offers the best DTCP approved land and gated community layouts for your dream home or investment." />
      </Helmet>
      
      {/* Header */}
      <section className="py-16 bg-navy blueprint-overlay relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <p className="section-label mb-3">Get in Touch</p>
          <div className="gold-divider mx-auto mb-6" />
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-offwhite">
            Contact Us
          </h1>
          <p className="font-body text-offwhite/65 mt-4 max-w-xl mx-auto text-base">
            Our land investment experts are available to answer all your queries and arrange a complimentary site visit.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14">

            {/* LEFT SIDE */}
            <ScrollReveal>
              <div className="flex flex-col gap-8">

                <div>
                  <p className="section-label mb-2">Office Information</p>
                  <div className="gold-divider mb-6" />

                  <div className="flex flex-col gap-5">

                    {/* Address */}
                    <div className="flex gap-4 items-start glass-card rounded-xl p-5 border border-gold/10 hover:border-gold/30 transition-all duration-300">
                      <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <div className="font-body text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                          Office Address
                        </div>
                        <a
                          href="https://maps.app.goo.gl/pXvLKiLbxtJAxPzC7"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-body text-sm font-medium text-navy hover:text-gold transition-colors whitespace-pre-line"
                        >
                          46/70 North, N Park St, Venkatapuram, Ambattur,
                          {"\n"}Chennai, Tamil Nadu 600053
                        </a>
                      </div>
                    </div>

                    {/* Embedded Google Map */}
                    <div className="rounded-2xl overflow-hidden border border-gold/20 shadow-lg">
                      <iframe
                        src="https://www.google.com/maps?q=46/70%20North,%20N%20Park%20St,%20Venkatapuram,%20Ambattur,%20Chennai%20600053&output=embed"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        className="w-full h-[300px]"
                      ></iframe>
                    </div>

                    {/* Phone */}
                    <div className="flex gap-4 items-start glass-card rounded-xl p-5 border border-gold/10 hover:border-gold/30 transition-all duration-300">
                      <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <div className="font-body text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                          Phone
                        </div>
                        <a
                          href="tel:+919171085999"
                          className="font-body text-sm font-medium text-navy hover:text-gold transition-colors"
                        >
                          +91 9171085999
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex gap-4 items-start glass-card rounded-xl p-5 border border-gold/10 hover:border-gold/30 transition-all duration-300">
                      <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <div className="font-body text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                          Email
                        </div>
                        <a
                          href="mailto:babarealtors14@gmail.com"
                          className="font-body text-sm font-medium text-navy hover:text-gold transition-colors"
                        >
                          babarealtors14@gmail.com
                        </a>
                      </div>
                    </div>

                    {/* Working Hours */}
                    <div className="flex gap-4 items-start glass-card rounded-xl p-5 border border-gold/10 hover:border-gold/30 transition-all duration-300">
                      <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <div className="font-body text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                          Working Hours
                        </div>
                        <p className="font-body text-sm font-medium text-navy whitespace-pre-line">
                          Monday – Saturday: 9 AM – 7 PM{"\n"}
                          Sunday: 10 AM – 5 PM
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Site Visit CTA */}
                <div className="bg-navy-gradient rounded-2xl p-8 border border-gold/20 relative overflow-hidden">
                  <Calendar className="w-8 h-8 text-gold mb-4" />
                  <h3 className="font-display text-xl font-semibold text-offwhite mb-2">
                    Schedule a Free Site Visit
                  </h3>
                  <p className="font-body text-offwhite/60 text-sm mb-5 leading-relaxed">
                    We provide complimentary transportation from the nearest city centre.
                  </p>
                  <a
                    href="tel:+919171085999"
                    className="inline-flex items-center gap-2 font-body font-semibold text-sm bg-gold-gradient text-navy px-6 py-3 rounded hover:opacity-90 transition-all"
                  >
                    <Phone className="w-4 h-4" /> Call to Book Visit
                  </a>
                </div>

              </div>
            </ScrollReveal>

            {/* RIGHT SIDE - FORM */}
            <ScrollReveal delay={150}>
              <div className="glass-card rounded-2xl p-8 border border-gold/15 shadow-navy">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold">
                      <CheckCircle2 className="w-8 h-8 text-navy" />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-navy">
                      Message Sent!
                    </h2>
                    <p className="font-body text-muted-foreground text-sm max-w-sm">
                      Thank you for reaching out. Our advisor will contact you within 2 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <p className="section-label mb-2">Send a Message</p>
                    <div className="gold-divider mb-5" />

                    <input type="text" placeholder="Full Name" className="premium-input" required />
                    <input type="tel" placeholder="Phone Number" className="premium-input" required />
                    <input type="email" placeholder="Email Address" className="premium-input" required />
                    <textarea rows={4} placeholder="Your Message" className="premium-input resize-none" />

                    <button
                      type="submit"
                      disabled={loading}
                      className="font-body font-semibold text-sm bg-gold-gradient text-navy py-4 rounded hover:opacity-90 transition-all disabled:opacity-60"
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>
    </main>
  );
}