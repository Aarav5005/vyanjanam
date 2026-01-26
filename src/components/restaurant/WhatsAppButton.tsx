// Official WhatsApp icon rendered inline to match provided asset

const WhatsAppButton = () => {
  const phoneNumber = "917240100021"; // +91 72401 00021 without spaces or +
  const message = encodeURIComponent("Hello! I'd like to inquire about VYANJANAM restaurant.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed top-6 right-20 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring effect */}
      <div className="absolute inset-0 w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] animate-ping opacity-30" />
      
      {/* Main button */}
      <div className="relative w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300">
        <svg className="w-7 h-7" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="12" fill="#25D366" />
          <path
            fill="white"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
          />
        </svg>
      </div>

      <span className="mt-1 text-sm font-semibold text-white text-center block">WhatsApp</span>

      {/* Tooltip */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2 px-4 py-2 bg-card rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none border border-border">
        <span className="text-foreground text-sm font-medium">Chat with us</span>
        {/* Tooltip arrow */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-2 h-2 bg-card rotate-45 border-r border-t border-border" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
