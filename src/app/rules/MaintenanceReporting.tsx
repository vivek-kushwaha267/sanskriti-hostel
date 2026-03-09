"use client";

import Image from "next/image";
import { Wrench, Phone, ClipboardCheck, Wifi } from "lucide-react";

/* Image */
import maintenanceImg from "@/assests/post3.jpg";
import SectionHeader from "@/components/SectionHeader";

const steps = [
  {
    icon: Wrench,
    title: "Report the Issue",
    desc: "Residents can report any maintenance issue such as electricity, plumbing or furniture problems.",
  },
  {
    icon: Phone,
    title: "Contact Management",
    desc: "Inform the hostel management through the reception desk or contact number.",
  },
  {
    icon: ClipboardCheck,
    title: "Quick Resolution",
    desc: "Our maintenance team will inspect the issue and resolve it as quickly as possible.",
  },
];

export default function MaintenanceReporting() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our-Reporting" />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26] mb-6">
              Maintenance Reporting
            </h2>

            <p className="text-[#4A5568] mb-8">
              We ensure that all facilities are well maintained. If residents
              face any issue, they can easily report it and our team will
              resolve it promptly.
            </p>

            <div className="space-y-5">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={index}
                    className="flex gap-4 bg-[#FFF9F0] border border-[#E5D9CC] p-5 rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <div className="text-[#C25E3A] mt-1">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#2D2A26]">
                        {step.title}
                      </h4>

                      <p className="text-sm text-[#4A5568] mt-1">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative mt-20 overflow-hidden rounded-xl shadow-lg group">
            <Image
              src={maintenanceImg}
              alt="Maintenance Service"
              className="w-full h-[470px]   object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
