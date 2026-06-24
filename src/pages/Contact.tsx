import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-52 pb-20 gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative container-church mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-primary-foreground/70 font-semibold tracking-widest uppercase text-sm mb-4">
            We'd Love to Hear From You
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
            Contact Us
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out and we'll respond as soon as we can.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="section-padding bg-background">
        <div className="container-church mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <ScrollReveal direction="left">
                <div className="space-y-8">
                  {/* Address */}
                  <div className="glass-card rounded-2xl p-8 hover-lift">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-2">Visit Us</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      49 Old Aba Road,<br />
                      Rumuobiakani, Port Harcourt,<br />
                      Nigeria, 50102
                    </p>
                  </div>

                  {/* Phone */}
                  <div className="glass-card rounded-2xl p-8 hover-lift">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-2">Call Us</h3>
                    <p className="text-muted-foreground text-sm">
                      +234 0703 203 1778<br />
                      +234 803 414 4434
                    </p>
                  </div>

                  {/* Email */}
                  <div className="glass-card rounded-2xl p-8 hover-lift">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-2">Email Us</h3>
                    <p className="text-muted-foreground text-sm">
                      rccgtfvph@gmail.com<br />
                      pastor@rccgtfvchurch.org
                    </p>
                  </div>

                  {/* Social */}
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-4">Follow Us</h3>
                    <div className="flex gap-3">
                      {[
                      { Icon: Facebook, url: "https://web.facebook.com/rccgtfvph" },
                      { Icon: Twitter, url: "https://twitter.com/rccgtfvph" },
                      { Icon: Instagram, url: "https://www.instagram.com/rccgtfvph" },
                      { Icon: Youtube, url: "https://www.youtube.com/@RCCG%20The%20Fruitful%20Vine%20PH?fbclid" },
                      ].map(({ Icon, url }, i) => (
                      <a
                    key={i}
                    href={url}
                    target="_blank"
                          className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                          aria-label="Social media"
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ScrollReveal direction="right">
                <div className="bg-card rounded-3xl p-8 sm:p-10 shadow-lg border border-border/50">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="John Doe"
                          className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@example.com"
                          className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="prayer">Prayer Request</option>
                        <option value="membership">Membership</option>
                        <option value="volunteering">Volunteering</option>
                        <option value="counseling">Counseling</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="How can we help you?"
                        className="w-full px-4 py-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-[1.02]"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </Button>
                  </form>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
     {/* Find Us + Map */}
{/* Find Us + Map */}
<section className="section-padding bg-muted">
  <div className="container-church mx-auto">

    {/* Centered Header */}
    <ScrollReveal>
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-3">
          Visit Our Church
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
          Find Us & Join Us
        </h2>
        <p className="text-muted-foreground mt-4">
          We would love to welcome you in person. Come worship with us and
          experience God’s presence.
        </p>
      </div>
    </ScrollReveal>

    {/* Content */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

      {/* Find Us */}
      <ScrollReveal direction="left">
        <div className="bg-card rounded-3xl p-10 shadow-lg border border-border/50 text-center lg:text-left">
          <h3 className="font-display text-2xl font-bold text-foreground mb-4">
            Our Location
          </h3>

          <p className="text-muted-foreground mb-8">
            We're located at Azikiwe Junction, Umuahia. Come visit us!
          </p>

          <div className="flex flex-col items-center lg:items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <MapPin className="h-8 w-8 text-primary" />
            </div>

            <div>
              <p className="font-semibold text-foreground">
                49 Old Aba Road, Rumuobiakani, Port Harcourt, Nigeria, 50102
              </p>
              <p className="text-muted-foreground text-sm">
                Rumuobiakani, Port Harcourt, Nigeria
              </p>
            </div>

            <Button
              asChild
              className="mt-6 bg-primary text-primary-foreground rounded-full px-8"
            >
              <a
                href="https://www.google.com/maps?q=49+Old+Aba+Road,+Rumuobiakani,+Port+Harcourt,+Nigeria,+50102"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            </Button>
          </div>
        </div>
      </ScrollReveal>

      {/* Map */}
      <ScrollReveal direction="right">
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl">
          <iframe
            src="https://www.google.com/maps?q=49+Old+Aba+Road,+Rumuobiakani,+Port+Harcourt,+Nigeria,+50102&output=embed"
            className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Church Location"
          />
        </div>
      </ScrollReveal>

    </div>
  </div>
</section>


    </div>
  );
};

export default Contact;
