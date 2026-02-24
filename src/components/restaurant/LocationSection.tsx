import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const LocationSection = () => {
  const address = "605, 9th B Rd, opposite Burger Farm, Sardarpura, Jodhpur, Rajasthan 342003";
  const phone = "+91 72401 00021";
  const mapsUrl = "https://maps.app.goo.gl/pcLeszxD6RLNjbPD9";

  const hours = [
    { day: "Monday", time: "10:00 AM – 10:00 PM" },
    { day: "Tuesday", time: "10:00 AM – 10:00 PM" },
    { day: "Wednesday", time: "10:00 AM – 10:00 PM" },
    { day: "Thursday", time: "10:00 AM – 10:00 PM" },
    { day: "Friday", time: "10:00 AM – 10:00 PM" },
    { day: "Saturday", time: "10:00 AM – 10:00 PM" },
    { day: "Sunday", time: "10:00 AM – 10:00 PM" },
  ];

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section id="location" className="py-24 px-4 relative overflow-hidden scroll-mt-14">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-primary tracking-wider uppercase">Find Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            <span className="text-foreground">Visit</span>{" "}
            <span className="gold-text">VYANJANAM</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Located in the heart of Sardarpura, Jodhpur — your destination for authentic South Indian cuisine
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map embed */}
          <div className="rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl shadow-primary/10 aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.4823!2d73.0272376!3d26.2912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394018c745555555%3A0x0!2sSardarpura%2C%20Jodhpur%2C%20Rajasthan%20342003!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.8)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="VYANJANAM Location - Sardarpura, Jodhpur"
            />
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            {/* Address card */}
            <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-lg mb-2">Address</h3>
                  <p className="text-muted-foreground leading-relaxed">{address}</p>
                  <Button
                    variant="link"
                    className="text-primary p-0 h-auto mt-2 hover:text-primary/80"
                    onClick={() => window.open(mapsUrl, "_blank")}
                  >
                    Open in Google Maps <ExternalLink className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Phone card */}
            <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-lg mb-2">Phone</h3>
                  <a 
                    href={`tel:${phone}`}
                    className="text-xl text-foreground hover:text-primary transition-colors font-medium"
                  >
                    {phone}
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">Click to call</p>
                </div>
              </div>
            </div>

            {/* Hours card */}
            <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-lg mb-4">Opening Hours</h3>
                  <div className="space-y-2">
                    {hours.map((item) => (
                      <div
                        key={item.day}
                        className={`flex justify-between items-center py-2 border-b border-border/50 last:border-0 ${
                          item.day === today ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        <span className={item.day === today ? "font-semibold" : ""}>
                          {item.day}
                          {item.day === today && (
                            <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-primary/20">Today</span>
                          )}
                        </span>
                        <span>{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
