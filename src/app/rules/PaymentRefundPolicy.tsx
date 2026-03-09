"use client";

import SectionHeader from "@/components/SectionHeader";
import {
  CreditCard,
  RefreshCcw,
  FileText,
  AlertCircle,
  Wifi,
} from "lucide-react";

const policies = [
  {
    icon: CreditCard,
    title: "Payment Policy",
    desc: "Monthly rent must be paid before the 5th of every month. Late payments may incur additional charges.",
  },
  {
    icon: RefreshCcw,
    title: "Refund Policy",
    desc: "Security deposit will be refunded after checkout within 7-10 working days after room inspection.",
  },
  {
    icon: FileText,
    title: "Advance Payment",
    desc: "Residents must pay one month advance rent and security deposit during room booking.",
  },
  {
    icon: AlertCircle,
    title: "Cancellation Policy",
    desc: "Room cancellations must be informed at least 15 days in advance to avoid penalty charges.",
  },
];

export default function PaymentRefundPolicy() {
  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our-Payment" />
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Payment & Refund Policy
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Please review our payment and refund policies carefully to ensure a
            smooth and transparent stay experience.
          </p>
        </div>

        {/* Policy Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {policies.map((policy, index) => {
            const Icon = policy.icon;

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
                  {policy.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {policy.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
