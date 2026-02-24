import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    text: "Absolutely incredible South Indian food! The dosas are crispy perfection and the sambar has the most authentic taste I've found outside of Chennai. A hidden gem in Jodhpur!",
    date: "2 weeks ago",
    avatar: "P",
  },
  {
    id: 2,
    name: "Rahul Mehra",
    rating: 5,
    text: "The filter coffee alone is worth the visit. Combined with their perfectly soft idlis and spicy vadas, this place is now my go-to breakfast spot. Highly recommend!",
    date: "1 month ago",
    avatar: "R",
  },
  {
    id: 3,
    name: "Ananya Krishnan",
    rating: 5,
    text: "Finally, authentic South Indian thali in Rajasthan! The variety of dishes, the flavors, the presentation - everything screams quality. The staff is wonderful too.",
    date: "3 weeks ago",
    avatar: "A",
  },
  {
    id: 4,
    name: "Vikram Singh",
    rating: 4,
    text: "Great food with generous portions. The masala dosa is exceptional. Love that it's women-owned and they create such a welcoming atmosphere for everyone.",
    date: "1 week ago",
    avatar: "V",
  },
  {
    id: 5,
    name: "Deepa Nair",
    rating: 5,
    text: "Tastes just like home cooking from Kerala! The coconut chutney is divine and the uttapam is perfectly spiced. Will definitely be a regular here.",
    date: "2 months ago",
    avatar: "D",
  },
];

const ReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextReview = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextReview, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextReview]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? "fill-primary text-primary" : "text-muted-foreground"}`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-24 px-4 relative overflow-hidden bg-charcoal-light/50 scroll-mt-14">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-radial-gold opacity-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-radial-gold opacity-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-primary tracking-wider uppercase">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            <span className="text-foreground">What Our</span>{" "}
            <span className="gold-text">Guests Say</span>
          </h2>

          {/* Overall rating display */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <div className="text-center">
              <div className="text-6xl font-bold gold-text mb-2">4.7</div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {renderStars(5)}
              </div>
              <p className="text-muted-foreground">Based on Google Reviews</p>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main review card */}
          <div className="max-w-3xl mx-auto">
            <div className="glass-card rounded-2xl p-8 md:p-12 relative overflow-hidden">
              {/* Quote icon */}
              <Quote className="absolute top-6 left-6 w-12 h-12 text-primary/20" />

              {/* Review content */}
              <div className="relative z-10 text-center">
                {/* Avatar */}
                <div className="w-20 h-20 mx-auto mb-6 rounded-full gold-gradient flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-lg shadow-primary/30">
                  {reviews[currentIndex].avatar}
                </div>

                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {renderStars(reviews[currentIndex].rating)}
                </div>

                {/* Text */}
                <blockquote className="text-xl md:text-2xl text-foreground leading-relaxed mb-6 font-light">
                  "{reviews[currentIndex].text}"
                </blockquote>

                {/* Author */}
                <div>
                  <p className="font-semibold text-foreground text-lg">{reviews[currentIndex].name}</p>
                  <p className="text-muted-foreground text-sm">{reviews[currentIndex].date}</p>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-primary/20 rounded-full" />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-primary/30 text-primary hover:bg-primary/10"
              onClick={prevReview}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 gold-gradient"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  onClick={() => setCurrentIndex(index)}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-primary/30 text-primary hover:bg-primary/10"
              onClick={nextReview}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
