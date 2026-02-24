import { ChevronDown, MapPin, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background video with overlay */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/front_image.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-radial-gold opacity-30" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-primary/20 rounded-full animate-float opacity-30" />
      <div className="absolute bottom-40 right-20 w-24 h-24 border border-primary/30 rounded-full animate-float opacity-20" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-primary rounded-full animate-pulse-slow" />
      <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-amber rounded-full animate-pulse-slow" style={{ animationDelay: "1s" }} />

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Hindi accent text */}
        <p className="text-primary/80 text-lg md:text-xl font-light tracking-[0.3em] mb-4 animate-fade-up">
          व्यं ज न म्
        </p>

        {/* Main title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <span className="gold-text">VYANJANAM</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl lg:text-3xl text-foreground/80 font-light mb-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          Authentic South Indian Excellence
        </p>
        <p className="text-base md:text-lg text-muted-foreground mb-12 animate-fade-up" style={{ animationDelay: "0.5s" }}>
          In the Heart of Jodhpur
        </p>

        {/* Rating badge */}
        <div className="flex items-center justify-center gap-2 mb-10 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <div className="flex items-center gap-1 px-4 py-2 glass-card rounded-full">
            <span className="text-primary text-lg">★</span>
            <span className="text-foreground font-semibold">4.7</span>
            <span className="text-muted-foreground text-sm ml-1">Rating</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.7s" }}>
          <Button 
            size="lg" 
            className="gold-gradient text-primary-foreground font-semibold px-8 py-6 text-lg hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/20"
            onClick={() => scrollToSection("cuisine")}
          >
            <Utensils className="mr-2 h-5 w-5" />
            View Menu
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
            onClick={() => scrollToSection("location")}
          >
            <MapPin className="mr-2 h-5 w-5" />
            Get Directions
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection("about")}
          className="text-primary/60 hover:text-primary transition-colors"
          aria-label="Scroll down"
        >
          <ChevronDown className="h-8 w-8" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
