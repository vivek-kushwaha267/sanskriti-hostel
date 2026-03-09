"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";

/* Background Image */
import ctaBg from "@/assests/post4.jpg";

export default function AvailabilityCTA() {
  return (
    <section className="relative py-24 text-white overflow-hidden">

      {/* Background Image */}
      <Image
        src={ctaBg}
        alt="Hostel"
        fill
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Check Room Availability
        </h2>

        <p className="max-w-2xl mx-auto text-gray-200 mb-8">
          Looking for a comfortable and safe place to stay in Satna?
          Contact us today to check room availability and book your stay.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">

          {/* Call Button */}
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 px-6 py-3 bg-white text-[#C25E3A] rounded-lg font-medium shadow hover:scale-105 transition"
          >
            <Phone size={18} />
            Call Now
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 bg-[#6B8E4C] text-white rounded-lg font-medium shadow hover:scale-105 transition"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>

        </div>

      </div>

    </section>
  );
}