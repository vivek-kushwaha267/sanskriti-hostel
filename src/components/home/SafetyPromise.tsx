"use client";

import { Camera, Fingerprint, ShieldCheck, Wifi } from "lucide-react";
import SectionHeader from "../SectionHeader";

const safetyData = [
  {
    icon: Camera,
    title: "24/7 CCTV Surveillance",
    desc: "Our premises are monitored round the clock with CCTV cameras ensuring complete safety for all residents.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Entry",
    desc: "Secure biometric access ensures only authorized residents can enter the building.",
  },
  {
    icon: ShieldCheck,
    title: "Professional Security",
    desc: "Trained security staff available to maintain a safe and protected environment at all times.",
  },
];

export default function SafetyPromise() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          icon={Wifi}
          title="Safety-Promise"
        />
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Our Safety Promise
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Your safety is our priority. Our PG is equipped with modern security
            systems to ensure a comfortable and protected living environment.
          </p>
        </div>

        {/* Safety Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {safetyData.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-[#F9F3E8] border border-[#E5D9CC] rounded-xl p-8 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="flex justify-center mb-5 text-[#C25E3A]">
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
