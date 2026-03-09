"use client";

import Image from "next/image";
import { Utensils, Leaf, Coffee, ShieldCheck, Wifi } from "lucide-react";

/* Dining Image */
import diningImg from "@/assests/post1.jpg";
import SectionHeader from "@/components/SectionHeader";

const diningFeatures = [
  {
    icon: Utensils,
    title: "Healthy Home-Style Meals",
    desc: "Freshly prepared meals served daily with balanced nutrition for residents.",
  },
  {
    icon: Leaf,
    title: "Vegetarian Options",
    desc: "Pure vegetarian meals prepared with hygienic ingredients and quality standards.",
  },
  {
    icon: Coffee,
    title: "Evening Snacks",
    desc: "Light snacks and refreshments served in the evening for residents.",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Kitchen",
    desc: "Strict hygiene and cleanliness maintained in the kitchen and dining area.",
  },
];

export default function FoodDiningSection() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Food-Dining" />
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Food & Dining
          </h2>

          <p className="text-[#4A5568] mt-3 max-w-2xl mx-auto">
            Enjoy fresh, hygienic and home-style meals prepared with care. Our
            dining facilities ensure a comfortable and healthy living
            experience.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <div className="relative h-[530px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src={diningImg}
              alt="Dining Area"
              fill
              className="object-cover hover:scale-110 transition duration-700"
            />
          </div>

          {/* Dining Features */}
          <div className="grid sm:grid-cols-2 gap-6">
            {diningFeatures.map((item, index) => {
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
                  <p className="text-sm text-[#4A5568]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
