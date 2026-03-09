"use client";

import Image from "next/image";

/* Images */
import wash1 from "@/assests/washroom1.jpg";
import wash2 from "@/assests/washroom2.jpg";
import wash3 from "@/assests/washroom3.jpg";
import wash4 from "@/assests/washroom4.jpg";
import wash5 from "@/assests/washroom5.jpg";
import wash6 from "@/assests/washroom6.jpg";
import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";

const images = [wash1, wash2, wash3, wash4, wash5, wash6];

export default function HygieneGallery() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our-Gallery" />
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Washroom & Hygiene
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Cleanliness and hygiene are our top priorities. Our washrooms are
            cleaned regularly and maintained to provide a healthy and
            comfortable living environment.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative h-[260px] cursor-wait rounded-xl overflow-hidden group shadow-md"
            >
              <Image
                src={img}
                alt="Washroom Hygiene"
                fill
                className="object-cover  transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
