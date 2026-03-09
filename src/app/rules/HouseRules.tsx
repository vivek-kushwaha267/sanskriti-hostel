"use client";

import Image from "next/image";
import { ShieldCheck, Clock, Users, Ban, Volume2, Wifi } from "lucide-react";

/* Image */
import rulesImg from "@/assests/post1.jpg";
import SectionHeader from "@/components/SectionHeader";

const rules = [
  {
    icon: ShieldCheck,
    text: "All residents must follow hostel safety guidelines and respect security policies.",
  },
  {
    icon: Clock,
    text: "Entry timing must be followed as per hostel regulations.",
  },
  {
    icon: Users,
    text: "Guests are not allowed inside resident rooms without permission.",
  },
  {
    icon: Ban,
    text: "Smoking, alcohol and illegal activities are strictly prohibited.",
  },
  {
    icon: Volume2,
    text: "Maintain silence during study hours and respect other residents.",
  },
];

export default function HouseRules() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="House-Rules" />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative overflow-hidden rounded-xl shadow-lg group">
            <Image
              src={rulesImg}
              alt="Hostel Rules"
              className="w-full h-[470px] object-cover transition duration-500 group-hover:scale-105"
            />
          </div>

          {/* Rules */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26] mb-4">
              House Rules
            </h2>

            <p className="text-[#4A5568] mb-4">
              To maintain a safe, respectful and comfortable environment for
              everyone, all residents are expected to follow these rules.
            </p>

            <div className="space-y-2">
              {rules.map((rule, index) => {
                const Icon = rule.icon;

                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 bg-[#FFF9F0] border border-[#E5D9CC] p-4 rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    <div className="text-[#C25E3A] mt-1">
                      <Icon size={22} />
                    </div>

                    <p className="text-[#4A5568] text-sm">{rule.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
