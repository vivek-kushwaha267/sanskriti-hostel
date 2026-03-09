"use client";

import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";

const terms = [
  {
    title: "Acceptance of Terms",
    desc: "By accessing the Sanskriti Girls Hostel website or staying at our hostel, you agree to comply with the terms and conditions outlined on this page.",
  },
  {
    title: "Room Booking & Admission",
    desc: "Room allocation is subject to availability. Residents must provide valid identification and complete required registration formalities before moving in.",
  },
  {
    title: "Payment Policy",
    desc: "All hostel fees must be paid in advance as per the agreed payment schedule. Failure to make timely payments may result in penalties or cancellation of the stay.",
  },
  {
    title: "Resident Responsibilities",
    desc: "Residents are expected to maintain discipline, respect hostel property, and follow all house rules related to hygiene, safety, and behavior.",
  },
  {
    title: "Safety & Security",
    desc: "The hostel provides CCTV monitoring and security measures; however, residents are responsible for safeguarding their personal belongings.",
  },
  {
    title: "Termination of Stay",
    desc: "Management reserves the right to terminate a resident's stay if hostel rules are violated or misconduct is reported.",
  },
  {
    title: "Changes to Terms",
    desc: "Sanskriti Girls Hostel may update these terms from time to time. Continued use of our services indicates acceptance of the updated terms.",
  },
  {
    title: "Contact Information",
    desc: "For any questions regarding these Terms & Conditions, please contact us through our website contact page or hostel management.",
  },
];

export default function TermsPage() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Terms & Condition" />

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Terms & Conditions
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            Please read these terms carefully before using the services
            of Sanskriti Girls Hostel. These conditions ensure a safe
            and comfortable environment for all residents.
          </p>
        </div>

        {/* Terms Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {terms.map((item, index) => (
            <div
              key={index}
              className="bg-[#FFF9F0] border border-[#E5D9CC] p-7 rounded-xl shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold text-[#2D2A26] mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-[#4A5568] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

        {/* Last Updated */}
        <div className="text-center mt-16 text-sm text-[#4A5568]">
          Last Updated: {new Date().getFullYear()}
        </div>

      </div>
    </section>
  );
}