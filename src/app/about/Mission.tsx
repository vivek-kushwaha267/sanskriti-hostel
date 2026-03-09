"use client";

import Image from "next/image";

/* Image from assets */
import missionImg from "@/assests/user2.jpg";
import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";

export default function MissionSection() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <SectionHeader icon={Wifi} title="Our-Mission" />
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26] mb-6">
              Our Mission
            </h2>

            <p className="text-[#4A5568] text-lg mb-4 leading-relaxed">
              Our mission is to provide a safe, comfortable and affordable
              living environment for students and working professionals in
              Satna.
            </p>

            <p className="text-[#4A5568] mb-4 leading-relaxed">
              We focus on creating a home-like experience where residents feel
              secure, supported and connected with a positive community
              atmosphere.
            </p>

            <p className="text-[#4A5568] leading-relaxed">
              With clean rooms, hygienic food, strong security and modern
              amenities, our goal is to make everyday living simple, peaceful
              and enjoyable.
            </p>

            {/* Mission Highlight Card */}
            <div className="mt-6 bg-[#F9F3E8] border border-[#E5D9CC] p-5 rounded-xl shadow-sm">
              <p className="text-[#C25E3A] font-medium">
                "A safe place to stay, grow and build your future."
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative group overflow-hidden rounded-xl shadow-md">
            <Image
              src={missionImg}
              alt="Mission"
              className="object-cover w-full h-[380px] transition duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
