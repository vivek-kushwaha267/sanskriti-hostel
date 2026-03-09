"use client";

import { useState } from "react";
import Image from "next/image";

/* Image */
import faqImg from "@/assests/post3.jpg";
import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";

const faqs = [
  {
    question: "What documents are required for admission?",
    answer:
      "Residents need a valid ID proof, passport size photos and basic personal information for registration.",
  },
  {
    question: "Is WiFi available in the hostel?",
    answer:
      "Yes, high speed WiFi is available throughout the hostel including rooms and common areas.",
  },
  {
    question: "Are visitors allowed?",
    answer:
      "Visitors are allowed during designated hours and must register at the entrance for security purposes.",
  },
  {
    question: "Is laundry service available?",
    answer:
      "Yes, laundry facilities are available for residents with weekly service options.",
  },
  {
    question: "Is parking available?",
    answer:
      "Limited parking space is available for residents with two wheelers.",
  },
];

export default function FAQSection() {
  const [active, setActive] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="py-16 bg-[#FFF9F0]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Our-Faq's" />
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT IMAGE */}
          <div className="relative mt-20 overflow-hidden rounded-xl shadow-lg group">
            <Image
              src={faqImg}
              alt="FAQ"
              className="w-full h-[420px] object-cover transition duration-500 group-hover:scale-105"
            />
          </div>

          {/* RIGHT FAQ */}
          <div>
            {/* Heading */}
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
                Frequently Asked Questions
              </h2>

              <p className="mt-3 text-[#4A5568]">
                Here are some common questions residents usually ask.
              </p>
            </div>

            {/* Accordion */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-[#E5D9CC] rounded-lg overflow-hidden"
                >
                  {/* Question */}
                  <button
                    onClick={() => toggle(index)}
                    className="w-full cursor-pointer text-left px-5 py-4 bg-[#F9F3E8] flex justify-between items-center"
                  >
                    <span className="font-medium text-[#2D2A26]">
                      {faq.question}
                    </span>

                    <span className="text-[#C25E3A] text-xl">
                      {active === index ? "-" : "+"}
                    </span>
                  </button>

                  {/* Answer */}
                  {active === index && (
                    <div className="px-5 py-4 text-sm text-[#4A5568] bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
