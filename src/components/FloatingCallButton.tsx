"use client";

import { Phone } from "lucide-react";
import { useState } from "react";

export default function FloatingCallButton() {
  const [showText, setShowText] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">

      {/* Popup Label */}
      {showText && (
        <div className="bg-white text-[#2D2A26] px-4 py-2 rounded-lg shadow-md text-sm animate-fadeIn">
          Call Us Now
        </div>
      )}

      {/* Call Button */}
      <a
        href="tel:+919876543210"
        onMouseEnter={() => setShowText(true)}
        onMouseLeave={() => setShowText(false)}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#C25E3A] text-white shadow-lg group"
      >
        <Phone size={22} />

        {/* Ping Animation */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#C25E3A] opacity-75 animate-ping"></span>
      </a>

    </div>
  );
}