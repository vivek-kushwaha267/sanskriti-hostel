"use client";

import SectionHeader from "@/components/SectionHeader";
import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  Wifi,
} from "lucide-react";

const values = [
  {
    icon: HeartHandshake,
    title: "Hospitality",
    desc: "We treat every resident like family and ensure a welcoming and comfortable living experience.",
  },
  {
    icon: ShieldCheck,
    title: "Safety",
    desc: "Security and peace of mind are our top priorities with CCTV and secure access systems.",
  },
  {
    icon: Sparkles,
    title: "Cleanliness",
    desc: "We maintain hygienic spaces and regular cleaning to provide a healthy living environment.",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Our PG creates a positive environment where residents can connect, study and grow together.",
  },
];

export default function ValuesSection() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our-Value" />
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Our Values
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            The principles that guide us in providing a safe, comfortable and
            supportive living environment.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <div
                key={index}
                className="group bg-[#FFF9F0] border border-[#E5D9CC] p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#C25E3A]/10 text-[#C25E3A] mb-5">
                  <Icon size={26} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#2D2A26] mb-3">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {value.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
