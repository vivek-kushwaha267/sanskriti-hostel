"use client";

import Image from "next/image";
import { Star, Wifi } from "lucide-react";

/* Import Resident Images */
import resident1 from "@/assests/user1.jpg";
import resident2 from "@/assests/user2.jpg";
import resident3 from "@/assests/user1.jpg";
import SectionHeader from "../SectionHeader";

const testimonials = [
  {
    name: "Rahul Sharma",
    image: resident1,
    quote:
      "Living here feels like home. The rooms are clean, the food is great and the WiFi is super fast. Perfect for students!",
  },
  {
    name: "Priya Verma",
    image: resident2,
    quote:
      "Safety and hygiene are top notch here. The staff is very supportive and the environment is friendly.",
  },
  {
    name: "Aman Patel",
    image: resident3,
    quote:
      "Best PG in Satna! Comfortable rooms, chill zones and great community. Highly recommended for working professionals.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
       <SectionHeader
          icon={Wifi}
          title="Testimonilas"
        />
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            What Our Residents Say
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Real experiences from students and professionals who call our PG home.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-[#F9F3E8] border border-[#E5D9CC] p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300"
            >

              {/* Stars */}
              <div className="flex mb-4 text-[#C25E3A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#C25E3A" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#4A5568] mb-6 italic">
                "{item.quote}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4">

                <div className="relative w-12 h-12">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="rounded-full  hover:scale-110 cursor-progress transition-all duration-500 object-cover"
                  />
                </div>

                <h4 className="font-semibold text-[#2D2A26]">
                  {item.name}
                </h4>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}