"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="/videos/pg-hero.mp4" type="video/mp4" />
      </video>

    {/* {Overlay} */}
      <div className="absolute inset-0 bg-[#2D2A26]/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">

        <div className="max-w-xl text-left text-[#FFF9F0]">

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Comfortable & Safe PG Living in Satna
          </h1>

          {/* Paragraph */}
          <p className="text-lg md:text-xl mb-8 text-[#F9F3E8]">
            Experience a home-like environment with fully furnished rooms,
            modern amenities, and a secure community designed for students
            and professionals.
          </p>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="relative inline-block overflow-hidden px-8 py-3 font-medium rounded-lg border-2 border-[#C25E3A] text-white group"
          >
            <span className="absolute inset-0 bg-[#C25E3A] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></span>

            <span className="relative z-10">
              Book Now
            </span>
          </Link>

        </div>
      </div>
    </section>
  );
}