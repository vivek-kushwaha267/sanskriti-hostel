"use client";

import { Wifi, Utensils, Sparkles, Sofa } from "lucide-react";
import SectionHeader from "../SectionHeader";

const vibeData = [
  {
    icon: Wifi,
    title: "High Speed WiFi",
    desc: "Stay connected with fast and reliable internet perfect for study, work and entertainment.",
  },
  {
    icon: Utensils,
    title: "Healthy Mess",
    desc: "Fresh and hygienic home-style meals served daily with nutritious options.",
  },
  {
    icon: Sparkles,
    title: "Clean & Hygienic",
    desc: "Daily cleaning and well-maintained rooms to ensure a safe living environment.",
  },
  {
    icon: Sofa,
    title: "Chill Zones",
    desc: "Relax with friends in comfortable lounge areas designed for social and leisure time.",
  },
];

export default function TheVibe() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
         <SectionHeader
          icon={Wifi}
          title="The Vide"
          
        />

        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            The Vibe
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Experience a perfect balance of comfort, community and convenience
            designed for modern student living in Satna.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {vibeData.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-[#FFF9F0] border border-[#E5D9CC] p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="mb-5 text-[#C25E3A]">
                  <Icon size={40} />
                </div>

                <h3 className="text-xl font-semibold text-[#2D2A26] mb-3">
                  {item.title}
                </h3>

                <p className="text-[#4A5568] text-sm leading-relaxed">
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