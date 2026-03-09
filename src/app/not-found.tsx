"use client";

import Link from "next/link";
import {
  Wifi,
  Home,
  Bed,
  Coffee,
  MapPin,
  Phone,
  Camera,
  Utensils,
  ShieldCheck,
  Building,
} from "lucide-react";

const icons = [
  Wifi,
  Home,
  Bed,
  Coffee,
  MapPin,
  Phone,
  Camera,
  Utensils,
  ShieldCheck,
  Building,
];

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--page-bg)]">

      {/* Floating Icons */}
      {icons.map((Icon, index) => (
        <Icon
          key={index}
          className={`absolute text-[#C25E3A]/20 floating-icon icon-${index}`}
          size={40}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6">

        <h1 className="text-7xl md:text-8xl font-bold text-[#2D2A26] mb-4">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-[#2D2A26] mb-3">
          Page Not Found
        </h2>

        <p className="text-[#4A5568] max-w-md mx-auto mb-8">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <Link
          href="/"
          className="px-7 py-3 bg-[#C25E3A] text-white rounded-lg font-medium hover:bg-[#A7583C] transition"
        >
          Back to Home
        </Link>

      </div>

    </section>
  );
}