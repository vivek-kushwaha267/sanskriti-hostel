"use client";

import Image from "next/image";
import Link from "next/link";

/* Import Images */
import singleRoom from "@/assests/room1.jpg";
import doubleRoom from "@/assests/room2.jpg";
import tripleRoom from "@/assests/room3.jpg";
import SectionHeader from "../SectionHeader";
import { Wifi } from "lucide-react";

const rooms = [
  {
    title: "Single Room",
    image: singleRoom,
    desc: "Private room perfect for students who prefer quiet and focused living.",
  },
  {
    title: "Double Sharing",
    image: doubleRoom,
    desc: "Comfortable shared room ideal for friends or budget friendly stay.",
  },
  {
    title: "Triple Sharing",
    image: tripleRoom,
    desc: "Spacious room designed for community living with affordable pricing.",
  },
];

export default function RoomsSection() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
       <SectionHeader
          icon={Wifi}
          title="Our-Rooms"
        />
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Our Rooms
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Choose the room type that fits your lifestyle and budget.
            Comfortable living spaces designed for students and professionals.
          </p>
        </div>

        {/* Room Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {rooms.map((room, index) => (
            <div
              key={index}
              className="bg-[#FFF9F0] border border-[#E5D9CC] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 group"
            >
              
              {/* Room Image */}
              <div className="relative w-full h-[220px] overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* Card Content */}
              <div className="p-6">

                <h3 className="text-xl font-semibold text-[#2D2A26] mb-3">
                  {room.title}
                </h3>

                <p className="text-[#4A5568] text-sm mb-6">
                  {room.desc}
                </p>

                {/* Animated Button */}
                <Link
                  href="/booking"
                  className="relative inline-block px-6 py-2 border border-[#C25E3A] text-[#C25E3A] font-medium rounded-lg overflow-hidden group"
                >
                  <span className="absolute inset-0 bg-[#C25E3A] -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>

                  <span className="relative group-hover:text-white transition">
                    Apply Now
                  </span>
                </Link>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}