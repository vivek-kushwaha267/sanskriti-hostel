"use client";

import SectionHeader from "@/components/SectionHeader";
import {
  Wifi,
  Utensils,
  ShieldCheck,
  Sparkles,
  Users,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    desc: "Stay connected with fast and reliable internet for study, work and entertainment.",
  },
  {
    icon: Utensils,
    title: "Healthy Mess Food",
    desc: "Fresh and hygienic meals prepared daily to keep residents healthy and energized.",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Security",
    desc: "CCTV monitoring, secure entry and safety measures to ensure complete peace of mind.",
  },
  {
    icon: Sparkles,
    title: "Clean & Hygienic",
    desc: "Regular cleaning and sanitized spaces maintain a healthy and comfortable environment.",
  },
  {
    icon: Users,
    title: "Friendly Community",
    desc: "A welcoming place where residents can connect, study together and build friendships.",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    desc: "Conveniently located in Satna near colleges, markets and transportation.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Why-Choose-US" />
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Why Choose Our PG
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            We provide a comfortable living experience with modern facilities,
            strong security and a welcoming community.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="bg-[#FFF9F0] border border-[#E5D9CC] p-7 rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#C25E3A]/10 text-[#C25E3A] mb-4">
                  <Icon size={24} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#2D2A26] mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-[#4A5568] text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
