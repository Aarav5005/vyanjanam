import { Heart, Users, Leaf } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden scroll-mt-14">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-radial-gold opacity-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-radial-gold opacity-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            {/* Section label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm text-primary tracking-wider uppercase">Our Story</span>
            </div>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold">
              <span className="text-foreground">A Legacy of</span>
              <br />
              <span className="gold-text">Authentic Flavors</span>
            </h2>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed">
              At VYANJANAM (व्यंजनों), we bring the rich culinary heritage of South India to the heart of Jodhpur. 
              Our kitchen celebrates time-honored recipes passed down through generations, 
              crafted with the finest ingredients and unwavering dedication to authenticity.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              As a proudly women-owned establishment, we blend tradition with warmth, 
              creating an inclusive space where everyone is welcomed to experience the true essence of South Indian cuisine. 
              Every dish tells a story of culture, love, and culinary excellence.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6 pt-6">
              <div className="text-center p-4 glass-card rounded-xl group hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Heart className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Women Owned</h3>
                <p className="text-sm text-muted-foreground">Proudly led by women entrepreneurs</p>
              </div>

              <div className="text-center p-4 glass-card rounded-xl group hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">LGBTQ+ Friendly</h3>
                <p className="text-sm text-muted-foreground">A welcoming space for all</p>
              </div>

              <div className="text-center p-4 glass-card rounded-xl group hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Leaf className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Fresh Ingredients</h3>
                <p className="text-sm text-muted-foreground">Locally sourced, daily fresh</p>
              </div>
            </div>
          </div>

          {/* Right side - Image composition */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main image */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl shadow-primary/10">
                <img 
                  src="https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=1000" 
                  alt="Traditional South Indian Thali" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Floating accent card */}
              <div className="absolute -bottom-6 -left-6 p-4 glass-card rounded-xl shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🍛</div>
                  <div>
                    <p className="text-primary font-bold text-xl">4.7★</p>
                    <p className="text-muted-foreground text-sm">Google Rating</p>
                  </div>
                </div>
              </div>

              {/* Top accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-full" />
            </div>

            {/* Background decoration */}
            <div className="absolute -z-10 top-8 right-8 w-full h-full rounded-2xl bg-primary/5" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
