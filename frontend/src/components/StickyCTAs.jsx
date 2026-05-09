import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "../lib/site";

export default function StickyCTAs() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 items-end">
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        data-testid="sticky-whatsapp"
        className="w-14 h-14 rounded-full bg-[#25D366] grid place-items-center text-white shadow-2xl hover:scale-110 transition-transform pulse-ring"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a
        href={SITE.phoneHref}
        aria-label="Call"
        data-testid="sticky-call"
        className="w-14 h-14 rounded-full bg-[#D4AF37] grid place-items-center text-black shadow-2xl hover:scale-110 transition-transform"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
