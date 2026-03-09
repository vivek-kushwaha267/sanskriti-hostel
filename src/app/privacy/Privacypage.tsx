"use client";

import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";
import Link from "next/link";

const sections = [
  {
    id: "information",
    title: "Information We Collect",
    content:
      "We may collect personal information such as your name, phone number, email address, and enquiry details when you contact us or submit forms on our website.",
  },
  {
    id: "usage",
    title: "How We Use Your Information",
    content:
      "The information collected helps us respond to enquiries, manage hostel bookings, improve our website services, and communicate important updates to residents.",
  },
  {
    id: "security",
    title: "Data Security",
    content:
      "We take appropriate technical and organizational measures to protect your personal information against unauthorized access, loss, or misuse.",
  },
  {
    id: "cookies",
    title: "Cookies & Website Data",
    content:
      "Our website may use cookies or analytics tools to understand visitor behavior and improve the browsing experience.",
  },
  {
    id: "thirdparty",
    title: "Third Party Services",
    content:
      "We may use trusted third-party services such as Google Maps or WhatsApp for communication and location services.",
  },
  {
    id: "contact",
    title: "Contact Regarding Privacy",
    content:
      "If you have questions about this policy, please contact us through our website contact form or email.",
  },
];

export default function PrivacyPage() {
  return (
    <section className="bg-[#F9F3E8] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Privacy & Policy" />

        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-semibold text-[#2D2A26] mb-3">
            Privacy Policy
          </h1>
          <p className="text-[#4A5568] max-w-2xl mx-auto">
            This privacy policy explains how Sanskriti Girls Hostel collects,
            uses, and protects your personal information when you use our website.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-10">

          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 bg-[#FFF9F0] border border-[#E5D9CC] rounded-xl p-6">
              <h3 className="font-semibold text-[#2D2A26] mb-4">
                Policy Sections
              </h3>

              <ul className="space-y-3 text-sm">
                {sections.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`#${item.id}`}
                      className="text-[#4A5568] hover:text-[#C25E3A] transition"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Policy Content */}
          <div className="lg:col-span-3 space-y-8">

            {sections.map((item) => (
              <div
                key={item.id}
                id={item.id}
                className="bg-[#FFF9F0] border border-[#E5D9CC] rounded-xl p-8 shadow-sm"
              >
                <h2 className="text-2xl font-semibold text-[#2D2A26] mb-4">
                  {item.title}
                </h2>

                <p className="text-[#4A5568] leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}

            {/* Last Updated */}
            <div className="text-sm text-[#4A5568] pt-6 border-t border-[#E5D9CC]">
              Last Updated: {new Date().getFullYear()}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}