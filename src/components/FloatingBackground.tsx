"use client";

import {
  Wifi,
  Home,
  Bed,
  Coffee,
  ShieldCheck,
  MapPin,
  Utensils,
  Camera,
  BookOpen,
  Dumbbell,
} from "lucide-react";

const icons = [
  Wifi,
  Home,
  Bed,
  Coffee,
  ShieldCheck,
  MapPin,
  Utensils,
  Camera,
  BookOpen,
  Dumbbell,
];

export default function FloatingBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">

      {icons.map((Icon, index) => (
        <Icon
          key={index}
          size={40}
          className={`absolute text-[#C25E3A]/40 floating-icon icon-${index}`}
        />
      ))}

    </div>
  );
}