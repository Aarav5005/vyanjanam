import { MapPin, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  const mapsUrl = "https://maps.app.goo.gl/pcLeszxD6RLNjbPD9";

  const scrollToReservation = () => {
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070')] bg-cover bg-center bg-fixed">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/90" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-40 h-40 border border-primary/20 rounded-full animate-float opacity-20" />
      <div className="absolute bottom-10 left-10 w-24 h-24 border border-primary/30 rounded-full animate-float opacity-30" style={{ animationDelay: "1s" }} />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Hindi text accent */}
        <p className="text-primary/60 text-lg tracking-[0.3em] mb-4">स्वाद का अनुभव</p>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
          <span className="text-foreground">Experience Authentic</span>
          <br />
          <span className="gold-text">South Indian Flavors</span>
        </h2>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Join us for an unforgettable culinary journey. From crispy dosas to aromatic filter coffee, 
          every dish is crafted with love and tradition.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="gold-gradient text-primary-foreground font-semibold px-8 py-6 text-lg hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/20"
            onClick={scrollToReservation}
          >
            <Utensils className="mr-2 h-5 w-5" />
            Reserve a Table
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
            onClick={() => window.open(mapsUrl, "_blank")}
          >
            <MapPin className="mr-2 h-5 w-5" />
            Get Directions
          </Button>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
          <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full">
            <span className="text-primary text-lg">★</span>
            <span className="text-foreground font-semibold">4.7</span>
            <span className="text-muted-foreground">Google Rating</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full">
            <span className="text-primary">♀</span>
            <span className="text-foreground/80">Women Owned</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full">
            <span className="text-primary">🏳️‍🌈</span>
            <span className="text-foreground/80">LGBTQ+ Friendly</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
