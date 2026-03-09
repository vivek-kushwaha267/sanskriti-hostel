"use client";

import Image from "next/image";

/* Images */
import breakfastImg from "@/assests/breakfast.png";
import lunchImg from "@/assests/lunch.png";
import snacksImg from "@/assests/snacks.png";
import dinnerImg from "@/assests/dinner.png";
import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";

const timings = [
  {
    image: breakfastImg,
    meal: "Breakfast",
    time: "7:30 AM – 9:30 AM",
  },
  {
    image: lunchImg,
    meal: "Lunch",
    time: "12:30 PM – 2:00 PM",
  },
  {
    image: snacksImg,
    meal: "Snacks",
    time: "5:00 PM – 6:00 PM",
  },
  {
    image: dinnerImg,
    meal: "Dinner",
    time: "8:00 PM – 9:30 PM",
  },
];

export default function MessTimings() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our-Mess-Timing" />
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Mess Timings
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Fresh and hygienic meals are served daily at scheduled times to
            ensure a healthy and comfortable living experience for our
            residents.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {timings.map((item, index) => (
            <div
              key={index}
              className="relative h-[250px] rounded-xl overflow-hidden shadow-md group"
            >
              {/* Background Image */}
              <Image
                src={item.image}
                alt={item.meal}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

              {/* Text Content */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
                <h3 className="text-xl font-semibold text-white">
                  {item.meal}
                </h3>

                <p className="text-sm text-gray-200 mt-2">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
