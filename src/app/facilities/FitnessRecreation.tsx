"use client";

import Image from "next/image";
import { Dumbbell, Activity, Gamepad2, HeartPulse, Wifi } from "lucide-react";

/* Image */
import fitnessImg from "@/assests/fitness.jpg";
import SectionHeader from "@/components/SectionHeader";

const features = [
  {
    icon: Dumbbell,
    title: "Fitness Area",
    desc: "Basic workout equipment available to help residents stay active and healthy.",
  },
  {
    icon: Activity,
    title: "Morning Exercise Space",
    desc: "Open area for yoga, stretching and daily fitness routines.",
  },
  {
    icon: Gamepad2,
    title: "Recreation Activities",
    desc: "Indoor games and fun activities to relax and socialize with other residents.",
  },
  {
    icon: HeartPulse,
    title: "Healthy Lifestyle",
    desc: "Facilities that encourage an active and balanced lifestyle for residents.",
  },
];

export default function FitnessRecreation() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
 <SectionHeader icon={Wifi} title="Our-Fitness" />
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Fitness & Recreation
          </h2>

          <p className="text-[#4A5568] mt-3 max-w-2xl mx-auto">
            Stay active and refreshed with fitness facilities and recreation
            spaces designed for relaxation and healthy living.
          </p>
        </div>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-6">

            {features.map((item, index) => {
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
                  <p className="text-sm text-[#4A5568]">
                    {item.desc}
                  </p>

                </div>
              );
            })}

          </div>

          {/* Image */}
          <div className="relative h-[540px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src={fitnessImg}
              alt="Fitness and Recreation"
              fill
              className="object-cover hover:scale-110 transition duration-700"
            />
          </div>

        </div>

      </div>
    </section>
  );
}