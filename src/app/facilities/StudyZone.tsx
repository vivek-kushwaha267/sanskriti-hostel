"use client";

import Image from "next/image";
import { BookOpen, Laptop, Wifi, Lightbulb } from "lucide-react";

/* Study Zone Image */
import studyImg from "@/assests/studyzone.jpg";
import SectionHeader from "@/components/SectionHeader";

const studyFeatures = [
  {
    icon: BookOpen,
    title: "Quiet Study Environment",
    desc: "A peaceful study area designed for focused learning and productivity.",
  },
  {
    icon: Laptop,
    title: "Work-Friendly Space",
    desc: "Comfortable desks and seating perfect for online classes and remote work.",
  },
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    desc: "Fast and reliable internet connection for research, meetings and assignments.",
  },
  {
    icon: Lightbulb,
    title: "Good Lighting",
    desc: "Well-lit study zones that reduce eye strain and improve concentration.",
  },
];

export default function StudyZone() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
 <SectionHeader icon={Wifi} title="Our-StudyZone" />
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Study Zone
          </h2>

          <p className="text-[#4A5568] mt-3 max-w-2xl mx-auto">
            Dedicated study spaces for students and professionals
            to focus on learning, work and personal growth.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div className="relative h-[530px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src={studyImg}
              alt="Study Zone"
              fill
              className="object-cover hover:scale-110 transition duration-700"
            />
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-6">

            {studyFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-[#F9F3E8] border border-[#E5D9CC] p-6 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
                >
                  {/* Icon */}
                  <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-[#C25E3A]/10 text-[#C25E3A] mb-4">
                    <Icon size={22} />
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-[#2D2A26] mb-2">
                    {item.title}
                  </h3>

                  {/* Text */}
                  <p className="text-sm text-[#4A5568]">
                    {item.desc}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}