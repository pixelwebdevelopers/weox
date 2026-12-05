import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export function FloatingWhatsApp() {
  const [closed, setClosed] = useState(false);

  if (closed) return null;

  return (
    <div className="floating-whatsapp-widget fixed bottom-5 right-5 z-40 flex items-center gap-2 group">
      <div className="hidden sm:flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-lg backdrop-blur-md transition-all group-hover:border-primary">
        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>Chat with WEOX Support</span>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setClosed(true);
          }}
          className="text-muted-foreground hover:text-foreground ml-1"
          title="Dismiss"
        >
          <X className="size-3" />
        </button>
      </div>

      <a
        href="https://wa.me/923712711010?text=Hello%20WEOX%20Motorcraft,%20I%20would%20like%20to%20enquire%20about%20your%20electric%20scooters."
        target="_blank"
        rel="noopener noreferrer"
        className="flex size-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-500/25 transition-transform duration-300 hover:scale-110 active:scale-95"
        aria-label="Chat on WhatsApp with WEOX Motorcraft"
      >
        <MessageCircle className="size-7 fill-white text-[#25D366]" />
      </a>
    </div>
  );
}
