"use client";

import Image from "next/image";

/* Founder Image */
import founder from "@/assests/user2.jpg";
import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";

export default function FounderStory() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <SectionHeader icon={Wifi} title="Our-Story" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Founder Image */}
          <div className="relative group overflow-hidden rounded-xl">
            <Image
              src={founder}
              alt="Founder"
              className="object-cover w-full h-[340px] transition duration-500 group-hover:scale-110"
            />
          </div>

          {/* Story Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26] mb-6">
              Our Story
            </h2>

            <p className="text-[#4A5568] mb-4 leading-relaxed">
              Our PG Hostel in Satna was founded with a simple vision — to
              create a safe, comfortable and friendly living space for students
              and working professionals.
            </p>

            <p className="text-[#4A5568] mb-4 leading-relaxed">
              The founder noticed that many students coming to Satna struggled
              to find clean and secure accommodation. With this challenge in
              mind, the idea of building a modern PG with quality facilities and
              a welcoming environment was born.
            </p>

            <p className="text-[#4A5568] leading-relaxed">
              Today, our PG is home to a vibrant community where residents enjoy
              comfortable rooms, hygienic food, strong security and a place that
              truly feels like home.
            </p>

            {/* Founder Name */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold text-[#C25E3A]">
                — Founder, Satna PG Hostel
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
