"use client";

import Image from "next/image";
import { ShieldCheck, Users, Heart, Wifi } from "lucide-react";

/* Owner Image */
import ownerImg from "@/assests/user1.jpg";
import SectionHeader from "@/components/SectionHeader";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Safety & Security",
    desc: "24/7 safety measures to ensure a secure environment for all residents.",
  },
  {
    icon: Users,
    title: "Supportive Community",
    desc: "A welcoming space where girls can live, learn and grow together.",
  },
  {
    icon: Heart,
    title: "Home-Like Comfort",
    desc: "Our goal is to create a second home for students and working women.",
  },
];

export default function SanskritiOwnerSection() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our Owner" />

        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* Owner Image */}
          <div className="relative h-[600px] mt-20 rounded-xl overflow-hidden shadow-lg">
            <Image
              src={ownerImg}
              alt="Owner of Sanskriti Girls Hostel"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26] mb-2">
              Founder of Sanskriti Girls Hostel
            </h2>

            <p className="text-[#4A5568] mb-4">
              Sanskriti Girls Hostel was established with a vision to provide
              a safe, comfortable, and supportive living environment for
              girls who come to Satna for education and career opportunities.
              Our mission is to ensure every resident feels secure, respected,
              and at home.
            </p>

            <p className="text-[#4A5568] mb-4">
              The hostel focuses on safety, hygiene, and community living.
              With modern facilities and a friendly atmosphere, Sanskriti
              Girls Hostel aims to support young women in their academic and
              professional journeys.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-1 gap-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group flex gap-4 bg-[#F9F3E8] p-5 rounded-lg border border-[#E5D9CC] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#C25E3A]/40"
                  >
                    {/* Icon */}
                    <div className="text-[#C25E3A] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={22} />
                    </div>

                    {/* Content */}
                    <div>
                      <h4 className="font-semibold text-[#2D2A26] mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-[#4A5568] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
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