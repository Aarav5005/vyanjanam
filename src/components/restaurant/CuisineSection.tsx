import { useState } from "react";

interface CuisineItem {
  id: number;
  name: string;
  description: string;
  image: string;
  featured: string[];
}

const cuisineItems: CuisineItem[] = [
  {
    id: 1,
    name: "Dosa Collection",
    description: "Crispy, golden fermented rice crepes served with aromatic sambar and fresh chutneys",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800",
    featured: ["Masala Dosa", "Mysore Dosa", "Rava Dosa", "Paper Dosa"],
  },
  {
    id: 2,
    name: "Idli & Vada",
    description: "Soft steamed rice cakes and crispy lentil fritters, the quintessential South Indian breakfast",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
    featured: ["Idli Sambar", "Medu Vada", "Idli Vada Combo", "Tatte Idli"],
  },
  {
    id: 3,
    name: "South Indian Thali",
    description: "A complete royal feast featuring an array of curries, rice, breads, and desserts",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=800",
    featured: ["Mini Thali", "Special Thali", "Royal Feast", "Weekend Special"],
  },
  {
    id: 4,
    name: "Uttapam",
    description: "Thick, savory pancakes topped with fresh vegetables and served with signature chutneys",
    image: "https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=800",
    featured: ["Onion Uttapam", "Mixed Veg Uttapam", "Cheese Uttapam", "Masala Uttapam"],
  },
  {
    id: 5,
    name: "Filter Coffee & Beverages",
    description: "Authentic South Indian filter coffee and refreshing traditional drinks",
    image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?q=80&w=800",
    featured: ["Filter Coffee", "Masala Chai", "Buttermilk", "Fresh Juices"],
  },
];

const CuisineSection = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  return (
    <section id="cuisine" className="py-24 px-4 relative overflow-hidden bg-charcoal-light/50 scroll-mt-14">
      {/* Background elements */}
      <div className="absolute inset-0 bg-radial-gold opacity-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-primary tracking-wider uppercase">Our Specialties</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            <span className="text-foreground">Culinary</span>{" "}
            <span className="gold-text">Excellence</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated menu featuring the finest South Indian delicacies, 
            each dish crafted with passion and authentic recipes.
          </p>
        </div>

        {/* Cuisine grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cuisineItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden glass-card transition-all duration-500 hover:border-primary/40 ${
                index === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Image */}
              <div className={`relative overflow-hidden ${index === 0 ? "aspect-square lg:aspect-[16/10]" : "aspect-[4/3]"}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className={`font-serif font-bold mb-2 transition-colors ${index === 0 ? "text-2xl md:text-3xl" : "text-xl"} ${hoveredItem === item.id ? "gold-text" : "text-foreground"}`}>
                  {item.name}
                </h3>
                <p className={`text-muted-foreground mb-4 transition-all duration-300 ${hoveredItem === item.id ? "opacity-100" : "opacity-80"}`}>
                  {item.description}
                </p>

                {/* Featured items */}
                <div className={`flex flex-wrap gap-2 transition-all duration-500 ${hoveredItem === item.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                  {item.featured.map((dish) => (
                    <span
                      key={dish}
                      className="px-3 py-1 text-xs rounded-full bg-primary/20 text-primary border border-primary/30"
                    >
                      {dish}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover accent */}
              <div className={`absolute top-4 right-4 w-12 h-12 rounded-full gold-gradient flex items-center justify-center transition-all duration-300 ${hoveredItem === item.id ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}>
                <span className="text-lg">✨</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CuisineSection;
