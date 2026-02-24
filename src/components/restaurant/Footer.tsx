import { MapPin, Phone, Clock, Instagram, Facebook, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const mapsUrl = "https://maps.app.goo.gl/pcLeszxD6RLNjbPD9";
  const phone = "+91 72401 00021";
  const phoneNumber = "917240100021";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hello! I'd like to inquire about VYANJANAM restaurant.")}`;

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Cuisine", href: "#cuisine" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Location", href: "#location" },
    { label: "Reservation", href: "#reservation" },
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const id = href.replace("#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-border/30 bg-charcoal">
      <div className="h-0.5 w-full gold-gradient" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-radial-gold opacity-5 pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-radial-gold opacity-5 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1 space-y-4">
            <button onClick={() => scrollToSection("#home")} className="inline-block text-left">
              <h2 className="text-2xl font-serif font-bold gold-text">VYANJANAM</h2>
              <p className="text-primary/60 text-sm tracking-[0.2em] mt-0.5">वयजन</p>
            </button>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Authentic South Indian Excellence in the heart of Jodhpur. A proudly women-owned, LGBTQ+ friendly dining experience.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://www.instagram.com/vyanjanam_jodhpur" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/vyanjanam" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground uppercase tracking-wider text-sm">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    605, 9th B Rd, opposite Burger Farm,<br />
                    Sardarpura, Jodhpur, Rajasthan 342003
                  </p>
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary text-xs hover:text-primary/80 mt-1 transition-colors">
                    View on Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href={`tel:${phone}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">{phone}</a>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground uppercase tracking-wider text-sm">Hours</h3>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div className="space-y-1">
                <p className="text-sm text-foreground font-medium">Monday – Sunday</p>
                <p className="text-sm text-muted-foreground">10:00 AM – 10:00 PM</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-green-400 font-medium">Open Today</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 glass-card rounded-lg w-fit">
              <span className="text-primary"></span>
              <span className="text-foreground font-bold text-sm">4.7</span>
              <span className="text-muted-foreground text-xs">Google Rating</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs text-center sm:text-left">
             {currentYear} VYANJANAM (वयजन). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
            <span><span className="text-primary"></span> Women Owned</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span> LGBTQ+ Friendly</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span><span className="text-primary"></span> Fresh Ingredients Daily</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
