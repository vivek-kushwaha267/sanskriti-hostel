"use client";

import Image from "next/image";
import { Shirt, WashingMachine, Sparkles, Clock, Wifi } from "lucide-react";

/* Image */
import laundryImg from "@/assests/laundary.jpg";
import SectionHeader from "@/components/SectionHeader";

const services = [
  {
    icon: Sparkles,
    title: "Regular Housekeeping",
    desc: "Rooms and common areas are cleaned regularly to maintain hygiene and comfort.",
  },
  {
    icon: WashingMachine,
    title: "Laundry Facility",
    desc: "Convenient laundry services available for residents with washing machines.",
  },
  {
    icon: Shirt,
    title: "Clothes Washing Support",
    desc: "Residents can easily wash and maintain their clothes with provided facilities.",
  },
  {
    icon: Clock,
    title: "Scheduled Cleaning",
    desc: "Routine cleaning schedules ensure a neat and organized living environment.",
  },
];

export default function HousekeepingLaundry() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="House-Keeping" />
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Housekeeping & Laundry
          </h2>

          <p className="text-[#4A5568] mt-3 max-w-2xl mx-auto">
            We maintain a clean and hygienic living environment with regular
            housekeeping services and convenient laundry facilities.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <div className="relative h-[530px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src={laundryImg}
              alt="Laundry and Housekeeping"
              fill
              className="object-cover hover:scale-110 transition duration-700"
            />
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((item, index) => {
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

                  {/* Description */}
                  <p className="text-sm line-clamp-3 text-[#4A5568]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
