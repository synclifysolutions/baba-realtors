import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Calendar, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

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

            {/* Left: contact details */}
            <ScrollReveal>
              <div className="flex flex-col gap-8">
                <div>
                  <p className="section-label mb-2">Office Information</p>
                  <div className="gold-divider mb-6" />
                  <div className="flex flex-col gap-5">
                    {[
                      {
                        icon: MapPin,
                        label: "Office Address",
                        content: "46/70 North, N Park St, Venkatapuram, Ambattur,\nChennai, Tamil Nadu 600053 ",
                      },
                      {
                        icon: Phone,
                        label: "Phone",
                        content: "+91 91710 859990",
                        href: "tel:+91 91710 85999",
                      },
                      {
                        icon: Mail,
                        label: "Email",
                        content: "info@landmarkestates.in",
                        href: "mailto:info@landmarkestates.in",
                      },
                      {
                        icon: Clock,
                        label: "Working Hours",
                        content: "Monday – Saturday: 9 AM – 7 PM\nSunday: 10 AM – 5 PM",
                      },
                    ].map(({ icon: Icon, label, content, href }) => (
                      <div key={label} className="flex gap-4 items-start glass-card rounded-xl p-5 border border-gold/10 hover:border-gold/30 transition-all duration-300">
                        <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                          <div className="font-body text-xs text-muted-foreground mb-1 uppercase tracking-wide">{label}</div>
                          {href ? (
                            <a
                              href={href}
                              className="font-body text-sm font-medium text-navy hover:text-gold transition-colors whitespace-pre-line"
                            >
                              {content}
                            </a>
                          ) : (
                            <p className="font-body text-sm font-medium text-navy whitespace-pre-line">{content}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Site visit CTA */}
                <div className="bg-navy-gradient rounded-2xl p-8 border border-gold/20 relative overflow-hidden">
                  <span className="absolute top-0 left-0 w-12 h-0.5 bg-gold-gradient" />
                  <span className="absolute top-0 left-0 h-12 w-0.5 bg-gold-gradient" />
                  <Calendar className="w-8 h-8 text-gold mb-4" />
                  <h3 className="font-display text-xl font-semibold text-offwhite mb-2">
                    Schedule a Free Site Visit
                  </h3>
                  <p className="font-body text-offwhite/60 text-sm mb-5 leading-relaxed">
                    We provide complimentary transportation from the nearest city centre. Walk your investment before you commit.
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="inline-flex items-center gap-2 font-body font-semibold text-sm bg-gold-gradient text-navy px-6 py-3 rounded hover:opacity-90 transition-all"
                  >
                    <Phone className="w-4 h-4" /> Call to Book Visit
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: form */}
            <ScrollReveal delay={150}>
              <div className="glass-card rounded-2xl p-8 border border-gold/15 shadow-navy">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold">
                      <CheckCircle2 className="w-8 h-8 text-navy" />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-navy">Message Sent!</h2>
                    <p className="font-body text-muted-foreground text-sm max-w-sm">
                      Thank you for reaching out. Our land investment advisor will contact you within 2 business hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", message: "" }); }}
                      className="font-body text-sm text-gold border border-gold/30 px-5 py-2 rounded hover:bg-gold/10 transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                      <p className="section-label mb-2">Send a Message</p>
                      <div className="gold-divider mb-5" />
                    </div>

                    {[
                      { field: "name",    label: "Full Name",     type: "text",  placeholder: "Your full name" },
                      { field: "phone",   label: "Phone Number",  type: "tel",   placeholder: "+91 98765 43210" },
                      { field: "email",   label: "Email Address", type: "email", placeholder: "you@email.com" },
                    ].map(({ field, label, type, placeholder }) => (
                      <div key={field}>
                        <label className="font-body text-xs font-medium text-navy/70 block mb-1.5 uppercase tracking-wide">
                          {label}
                        </label>
                        <input
                          type={type}
                          placeholder={placeholder}
                          className="premium-input"
                          value={form[field as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                          required
                        />
                      </div>
                    ))}

                    <div>
                      <label className="font-body text-xs font-medium text-navy/70 block mb-1.5 uppercase tracking-wide">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your investment goals or the layout you're interested in..."
                        className="premium-input resize-none"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="font-body font-semibold text-sm bg-gold-gradient text-navy py-4 rounded hover:opacity-90 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-navy/30 border-t-navy rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : "Send Message"}
                    </button>

                    <p className="text-xs font-body text-muted-foreground text-center">
                      We respect your privacy. Your details will never be shared.
                    </p>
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
