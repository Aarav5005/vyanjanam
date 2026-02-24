import { useState } from "react";
import { ImagePlus, X } from "lucide-react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800",
    alt: "Restaurant interior ambiance",
    category: "Interior",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=800",
    alt: "South Indian Thali spread",
    category: "Food",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800",
    alt: "Golden crispy dosa",
    category: "Food",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800",
    alt: "Idli sambar plate",
    category: "Food",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=800",
    alt: "Fresh uttapam",
    category: "Food",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?q=80&w=800",
    alt: "Filter coffee preparation",
    category: "Beverages",
  },
  {
    id: 7,
    src: "/interior-1.jpg.jpeg",
    alt: "Restaurant seating area with green booths",
    category: "Interior",
  },
  {
    id: 8,
    src: "/interior-2.jpeg",
    alt: "Modern restaurant dining space",
    category: "Interior",
  },
];

// Placeholder slots for future photos
const placeholderSlots = [
  { id: 101, label: "Interior Shot" },
  { id: 102, label: "Chef Special" },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Food", "Interior", "Beverages"];
  
  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-24 px-4 relative overflow-hidden scroll-mt-14">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-primary tracking-wider uppercase">Visual Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            <span className="text-foreground">Capture the</span>{" "}
            <span className="gold-text">Essence</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into our culinary artistry and the warm ambiance that awaits you
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? "gold-gradient text-primary-foreground shadow-lg shadow-primary/20"
                  : "glass-card text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 ${
                index % 5 === 0 ? "row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-110"
                style={{ aspectRatio: index % 5 === 0 ? "1/2" : "1/1" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-foreground font-medium">{image.alt}</p>
                <p className="text-primary text-sm">{image.category}</p>
              </div>
            </div>
          ))}

          {/* Placeholder slots */}
          {filter === "All" && placeholderSlots.map((slot) => (
            <div
              key={slot.id}
              className="relative rounded-xl overflow-hidden aspect-square glass-card border-2 border-dashed border-primary/20 flex flex-col items-center justify-center gap-3 group hover:border-primary/40 transition-colors"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ImagePlus className="w-8 h-8 text-primary/60" />
              </div>
              <p className="text-muted-foreground text-sm">{slot.label}</p>
              <p className="text-primary/60 text-xs">Coming Soon</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass-card flex items-center justify-center text-foreground hover:text-primary transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl shadow-primary/20">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
            <p className="text-foreground font-medium text-lg">{selectedImage.alt}</p>
            <p className="text-primary">{selectedImage.category}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
