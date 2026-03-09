"use client";

import { useState } from "react";
import Image from "next/image";

/* Images */
import single1 from "@/assests/post1.jpg";
import single2 from "@/assests/post2.jpg";

import double1 from "@/assests/room2.jpg";
import double2 from "@/assests/room2.jpg";

import triple1 from "@/assests/room3.jpg";
import triple2 from "@/assests/post6.jpg";
import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";

const rooms = [
  { category: "single", image: single1 },
  { category: "single", image: single2 },

  { category: "double", image: double1 },
  { category: "double", image: double2 },

  { category: "triple", image: triple1 },
  { category: "triple", image: triple2 },
];

export default function RoomsGallery() {
  const [filter, setFilter] = useState("all");

  const filteredRooms =
    filter === "all" ? rooms : rooms.filter((room) => room.category === filter);

  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our-Rooms & Gallery" />
        {/* Heading */}
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Rooms & Gallery
          </h2>

          <p className="mt-3 text-[#4A5568]">
            Explore our comfortable rooms designed for modern student living.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {["all", "single", "double", "triple"].map((btn) => (
            <button
              key={btn}
              onClick={() => setFilter(btn)}
              className={`px-6 py-2 cursor-pointer rounded-lg border transition 
              ${
                filter === btn
                  ? "bg-[#C25E3A] text-white border-[#C25E3A]"
                  : "bg-white text-[#2D2A26] border-[#E5D9CC]"
              }`}
            >
              {btn === "all"
                ? "All Rooms"
                : btn.charAt(0).toUpperCase() + btn.slice(1)}
            </button>
          ))}
        </div>

        {/* Room Images Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRooms.map((room, index) => (
            <div
              key={index}
              className="relative h-[260px] rounded-xl overflow-hidden group shadow-md"
            >
              <Image
                src={room.image}
                alt="Room"
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition"></div>

              {/* Room Type Label */}
              <div className="absolute bottom-4 left-4 bg-white px-3 py-1 text-sm rounded-md text-[#2D2A26] capitalize">
                {room.category} Room
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
