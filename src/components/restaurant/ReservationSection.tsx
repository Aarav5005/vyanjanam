import { useState } from "react";
import { Calendar, Clock, Users, User, Phone, MessageSquare, Send, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ReservationSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    requests: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Reservation Requested!",
      description: "We'll confirm your booking shortly via phone.",
    });

    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: "",
        requests: "",
      });
    }, 3000);
  };

  const timeSlots = [
    "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM",
    "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"
  ];

  const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "10+"];

  return (
    <section id="reservation" className="py-24 px-4 relative overflow-hidden bg-charcoal-light/50 scroll-mt-14">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-radial-gold opacity-10" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-radial-gold opacity-10" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-primary tracking-wider uppercase">Reserve Your Table</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            <span className="text-foreground">Make a</span>{" "}
            <span className="gold-text">Reservation</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Book your table and experience the finest South Indian cuisine in Jodhpur
          </p>
        </div>

        {/* Reservation form */}
        <div className="glass-card rounded-2xl p-8 md:p-12 border border-primary/20">
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full gold-gradient flex items-center justify-center animate-scale-in">
                <Check className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                Reservation Requested!
              </h3>
              <p className="text-muted-foreground">
                We'll call you shortly to confirm your booking.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="bg-background/50 border-border/50 focus:border-primary"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000"
                    required
                    className="bg-background/50 border-border/50 focus:border-primary"
                  />
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Preferred Date
                  </Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split("T")[0]}
                    className="bg-background/50 border-border/50 focus:border-primary"
                  />
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <Label htmlFor="time" className="text-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    Preferred Time
                  </Label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full h-10 px-3 rounded-md bg-background/50 border border-border/50 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Guests */}
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="guests" className="text-foreground flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    Number of Guests
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {guestOptions.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setFormData({ ...formData, guests: num })}
                        className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                          formData.guests === num
                            ? "gold-gradient text-primary-foreground shadow-lg shadow-primary/20"
                            : "glass-card text-muted-foreground hover:text-foreground hover:border-primary/30"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Special requests */}
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="requests" className="text-foreground flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    Special Requests (Optional)
                  </Label>
                  <Textarea
                    id="requests"
                    name="requests"
                    value={formData.requests}
                    onChange={handleChange}
                    placeholder="Any dietary requirements or special occasions?"
                    rows={3}
                    className="bg-background/50 border-border/50 focus:border-primary resize-none"
                  />
                </div>
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                size="lg"
                className="w-full gold-gradient text-primary-foreground font-semibold py-6 text-lg hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/20"
                disabled={isSubmitting || !formData.guests}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    Request Reservation
                  </span>
                )}
              </Button>

              <p className="text-center text-muted-foreground text-sm">
                We'll call you to confirm your reservation within 30 minutes
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;
