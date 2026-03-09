"use client";

import SectionHeader from "@/components/SectionHeader";
import { Zap, Droplets, Car, Wifi } from "lucide-react";

const perks = [
  {
    icon: Zap,
    title: "24/7 Power Backup",
    desc: "Uninterrupted electricity with power backup to ensure comfort and productivity at all times.",
  },
  {
    icon: Droplets,
    title: "Purified Drinking Water",
    desc: "Safe and clean drinking water available through advanced purification systems.",
  },
  {
    icon: Car,
    title: "Parking Facility",
    desc: "Secure parking space available for residents with two-wheelers and bicycles.",
  },
];

export default function AdditionalPerks() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
 <SectionHeader icon={Wifi} title="Our-Perk" />
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Additional Perks
          </h2>

          <p className="text-[#4A5568] mt-3 max-w-2xl mx-auto">
            Extra facilities that make your stay more convenient,
            comfortable and stress-free.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {perks.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-[#FFF9F0] border border-[#E5D9CC] p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 text-center"
              >
                {/* Icon */}
                <div className="flex justify-center mb-5">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#C25E3A]/10 text-[#C25E3A]">
                    <Icon size={24} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#2D2A26] mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#4A5568]">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}