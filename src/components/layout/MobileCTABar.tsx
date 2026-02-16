"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function MobileCTABar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-neutral-200 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] safe-area-bottom">
      <div className="flex gap-2 p-3">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 border-primary-600 text-primary-600 font-semibold text-sm transition-colors hover:bg-primary-50"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href="/contact"
          className="flex-1 flex items-center justify-center py-3 rounded-lg bg-primary-600 text-white font-semibold text-sm transition-colors hover:bg-primary-700"
        >
          Get Free Quote
        </a>
      </div>
    </div>
  );
}
