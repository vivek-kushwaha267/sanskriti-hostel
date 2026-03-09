"use client";

import SectionHeader from "@/components/SectionHeader";
import {
  ShieldCheck,
  Camera,
  Fingerprint,
  Bell,
  Lock,
  Wifi,
} from "lucide-react";

const protocols = [
  {
    icon: Camera,
    title: "CCTV Surveillance",
    desc: "24/7 CCTV monitoring across entrances, corridors and common areas to ensure safety.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Entry",
    desc: "Secure biometric access system to allow entry only to authorized residents.",
  },
  {
    icon: Bell,
    title: "Emergency Support",
    desc: "Emergency contact and support available to assist residents anytime.",
  },
  {
    icon: Lock,
    title: "Secure Rooms",
    desc: "All rooms and entry points are equipped with secure locks for resident safety.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Guidelines",
    desc: "Clear safety rules and protocols followed by residents and management.",
  },
];

export default function SafetyProtocols() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our-Safety" />
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Safety Protocols
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            The safety of our residents is our highest priority. We follow
            strict security protocols to ensure a safe and comfortable living
            environment.
          </p>
        </div>

        {/* Protocol Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {protocols.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-[#F9F3E8] border border-[#E5D9CC] p-7 rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#C25E3A]/10 text-[#C25E3A] mb-4">
                  <Icon size={24} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#2D2A26] mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#4A5568] leading-relaxed">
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
