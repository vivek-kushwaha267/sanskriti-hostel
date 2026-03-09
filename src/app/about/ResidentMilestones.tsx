"use client";

import { useEffect, useRef, useState } from "react";
import { Users, Home, Star, Calendar, Wifi } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const milestones = [
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Happy Residents",
  },
  {
    icon: Home,
    value: 50,
    suffix: "+",
    label: "Comfortable Rooms",
  },
  {
    icon: Star,
    value: 4.8,
    suffix: "",
    label: "Average Rating",
  },
  {
    icon: Calendar,
    value: 5,
    suffix: "+",
    label: "Years of Service",
  },
];

export default function ResidentMilestones() {
  const [start, setStart] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
<SectionHeader
          icon={Wifi}
          title="Our-MileStone"
        />
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Our Milestones
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Over the years we have created a trusted living space
            for students and professionals in Satna.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {milestones.map((item, index) => {
            const Icon = item.icon;

            return (
              <MilestoneCard
                key={index}
                icon={<Icon size={32} />}
                value={item.value}
                suffix={item.suffix}
                label={item.label}
                start={start}
              />
            );
          })}

        </div>

      </div>
    </section>
  );
}

/* Counter Component */

function MilestoneCard({
  icon,
  value,
  suffix,
  label,
  start,
}: {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startValue = 0;
    const duration = 2000;
    const increment = value / (duration / 30);

    const counter = setInterval(() => {
      startValue += increment;

      if (startValue >= value) {
        setCount(value);
        clearInterval(counter);
      } else {
        setCount(parseFloat(startValue.toFixed(1)));
      }
    }, 30);

    return () => clearInterval(counter);
  }, [start, value]);

  return (
    <div className="bg-[#F9F3E8] border border-[#E5D9CC] p-8 rounded-xl text-center shadow-md hover:shadow-xl transition hover:-translate-y-2">

      <div className="flex justify-center mb-4 text-[#C25E3A]">
        {icon}
      </div>

      <h3 className="text-3xl font-bold text-[#2D2A26]">
        {count}
        {suffix}
      </h3>

      <p className="text-[#4A5568] mt-2 text-sm">
        {label}
      </p>

    </div>
  );
}