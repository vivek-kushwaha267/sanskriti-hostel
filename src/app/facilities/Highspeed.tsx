"use client";

import Image from "next/image";
import { Wifi, Laptop, Smartphone, ShieldCheck } from "lucide-react";

/* Wifi Image */
import wifiImg from "@/assests/wifi.jpg";
import SectionHeader from "@/components/SectionHeader";

const wifiFeatures = [
  {
    icon: Wifi,
    title: "High-Speed Internet",
    desc: "Reliable high-speed WiFi available throughout the hostel for smooth browsing and streaming.",
  },
  {
    icon: Laptop,
    title: "Work & Study Ready",
    desc: "Perfect internet connectivity for online classes, remote work and video meetings.",
  },
  {
    icon: Smartphone,
    title: "Multi-Device Support",
    desc: "Connect multiple devices like smartphones, laptops and tablets without interruptions.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Network",
    desc: "Safe and secure internet network with protected access for residents.",
  },
];

export default function HighSpeedWifi() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="wi-Fi" />
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            High-Speed WiFi
          </h2>

          <p className="text-[#4A5568] mt-3 max-w-2xl mx-auto">
            Stay connected with fast and reliable internet access available
            throughout the hostel for work, study and entertainment.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Wifi Features */}
          <div className="grid sm:grid-cols-2 gap-6">
            {wifiFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-[#FFF9F0] border border-[#E5D9CC] p-6 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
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
                  <p className="text-sm text-[#4A5568]">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Image */}
          <div className="relative h-[540px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src={wifiImg}
              alt="High Speed Wifi"
              fill
              className="object-cover hover:scale-110 transition duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
