"use client";

import SectionHeader from "@/components/SectionHeader";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Navigation,
  Wifi,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader icon={Wifi} title="Contact-US" />
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Contact & Location
          </h2>

          <p className="text-[#4A5568] mt-3 max-w-2xl mx-auto">
            Get in touch with us to check room availability or visit our PG in
            Satna.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {/* Address Card */}
          <div className="bg-white p-6 rounded-xl border border-[#E5D9CC] shadow-sm hover:shadow-lg transition">
            <MapPin className="text-[#C25E3A] mb-4" size={26} />

            <h3 className="font-semibold text-[#2D2A26] mb-2">Address</h3>

            <p className="text-[#4A5568] text-sm mb-4">
              Near XYZ College, Main Road Satna, Madhya Pradesh
            </p>

            <a
              href="https://maps.google.com"
              target="_blank"
              className="inline-flex items-center gap-2 text-[#C25E3A] font-medium hover:underline"
            >
              <Navigation size={16} />
              View on Map
            </a>
          </div>

          {/* Phone Card */}
          <div className="bg-white p-6 rounded-xl border border-[#E5D9CC] shadow-sm hover:shadow-lg transition">
            <Phone className="text-[#C25E3A] mb-4" size={26} />

            <h3 className="font-semibold text-[#2D2A26] mb-2">Phone</h3>

            <p className="text-[#4A5568] text-sm mb-4">+91 98765 43210</p>

            <a
              href="tel:+919876543210"
              className="text-[#C25E3A] font-medium hover:underline"
            >
              Call Now
            </a>
          </div>

          {/* Email Card */}
          <div className="bg-white p-6 rounded-xl border border-[#E5D9CC] shadow-sm hover:shadow-lg transition">
            <Mail className="text-[#C25E3A] mb-4" size={26} />

            <h3 className="font-semibold text-[#2D2A26] mb-2">Email</h3>

            <p className="text-[#4A5568] text-sm mb-4">info@pgsatna.com</p>

            <a
              href="mailto:info@pgsatna.com"
              className="text-[#C25E3A] font-medium hover:underline"
            >
              Send Email
            </a>
          </div>
        </div>

        {/* Contact + Form Layout */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white  p-8 rounded-xl border border-[#E5D9CC] shadow-md">
            <h3 className="text-xl cursor-pointer font-semibold text-[#2D2A26] mb-6">
              Send a Message
            </h3>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-[#E5D9CC] rounded-lg px-4 py-3 outline-none focus:border-[#C25E3A]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-[#E5D9CC] rounded-lg px-4 py-3 outline-none focus:border-[#C25E3A]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border border-[#E5D9CC] rounded-lg px-4 py-3 outline-none focus:border-[#C25E3A]"
              />

              <textarea
                rows={4}
                placeholder="Message"
                className="w-full border border-[#E5D9CC] rounded-lg px-4 py-3 outline-none focus:border-[#C25E3A]"
              />

              <button className="w-full bg-[#C25E3A] text-white py-3 rounded-lg font-medium hover:bg-[#A7583C] transition">
                Send Message
              </button>
            </form>
          </div>

          {/* Map + WhatsApp */}
          <div className="space-y-6">
            {/* Map */}
            <div className="rounded-xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps?q=Satna%20Madhya%20Pradesh&output=embed"
                width="100%"
                height="420"
                loading="lazy"
              ></iframe>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              className="flex items-center justify-center gap-3 bg-[#6B8E4C] text-white py-4 rounded-xl font-medium shadow hover:scale-105 transition"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
