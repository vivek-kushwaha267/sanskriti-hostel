"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/* Team Images */
import team1 from "@/assests/user1.jpg";
import team2 from "@/assests/user2.jpg";
import team3 from "@/assests/user1.jpg";
import team4 from "@/assests/user2.jpg";
import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";

const team = [
  {
    name: "Rahul Sharma",
    role: "Founder",
    image: team1,
  },
  {
    name: "Priya Singh",
    role: "Operations Manager",
    image: team2,
  },
  {
    name: "Amit Verma",
    role: "Resident Coordinator",
    image: team3,
  },
  {
    name: "Neha Gupta",
    role: "Support Manager",
    image: team4,
  },
];

export default function TeamSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  /* Auto Scroll */
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      container.scrollBy({
        left: 250,
        behavior: "smooth",
      });

      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth
      ) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Meet-Our-Team" />
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Meet Our Team
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            The people behind our PG who work hard every day to provide a safe
            and comfortable living environment.
          </p>
        </div>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide pb-4"
        >
          {team.map((member, index) => (
            <div
              key={index}
              className="min-w-[280px] bg-[#F9F3E8] border border-[#E5D9CC] rounded-xl shadow-md hover:shadow-xl transition group"
            >
              {/* Image */}
              <div className="relative w-full h-[260px] overflow-hidden rounded-t-xl">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold text-[#2D2A26]">
                  {member.name}
                </h3>

                <p className="text-sm text-[#C25E3A]">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
