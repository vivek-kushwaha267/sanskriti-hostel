"use client";

import Link from "next/link";

export default function PrivacyHero() {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden">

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

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-6">

        <div className="text-white max-w-xl">

          {/* Breadcrumb */}
          <p className="text-sm text-gray-300 mb-3">
            <Link href="/" className="hover:underline">
              Home
            </Link>{" "}
            / Privacy Policy
          </p>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-semibold mb-4">
            Privacy Policy
          </h1>

          {/* Description */}
          <p className="text-gray-200 max-w-md">
            Your privacy is important to us. This page explains how
            Sanskriti PG Hostel collects, uses, and protects your
            personal information when you visit our website or
            contact us.
          </p>

        </div>

      </div>
    </section>
  );
}