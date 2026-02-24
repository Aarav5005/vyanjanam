import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const links = [
    { label: "Home", href: "home" },
    { label: "About", href: "about" },
    { label: "Cuisine", href: "cuisine" },
    { label: "Gallery", href: "gallery" },
    { label: "Reviews", href: "reviews" },
    { label: "Location", href: "location" },
    { label: "Reservation", href: "reservation" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section detection
      const sectionIds = links.map((l) => l.href);
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 80) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/20"
            : "bg-background/70 backdrop-blur border-b border-border/30"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="flex flex-col items-start"
          >
            <span className="text-lg font-serif font-bold gold-text leading-tight">VYANJANAM</span>
            <span className="text-[10px] text-primary/60 tracking-[0.15em] leading-none">व्यंजनों</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 text-sm">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`px-3 py-1.5 rounded-lg transition-all duration-200 ${
                  activeSection === link.href
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+917240100021"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 72401 00021</span>
            </a>
            <button
              onClick={() => scrollTo("reservation")}
              className="px-4 py-2 rounded-lg gold-gradient text-primary-foreground text-sm font-semibold hover:opacity-90 transition-all duration-200 hover:scale-105 shadow-md shadow-primary/20"
            >
              Reserve Table
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile nav overlay */}
      <div
        className={`fixed inset-0 z-30 lg:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        {/* Drawer */}
        <nav
          className={`absolute top-[57px] left-0 right-0 bg-card/95 backdrop-blur-xl border-b border-border/50 shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`text-left px-4 py-3 rounded-xl text-base transition-all duration-200 ${
                  activeSection === link.href
                    ? "text-primary bg-primary/10 font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-border/30 mt-2 flex flex-col gap-2">
              <a
                href="tel:+917240100021"
                className="flex items-center gap-2 px-4 py-3 text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +91 72401 00021
              </a>
              <button
                onClick={() => scrollTo("reservation")}
                className="mx-4 mb-2 py-3 rounded-xl gold-gradient text-primary-foreground text-base font-semibold hover:opacity-90 transition-opacity"
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Spacer */}
      <div className="h-[57px]" />
    </>
  );
};

export default Header;
