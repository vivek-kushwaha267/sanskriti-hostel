"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

/* Logo */
import logo from "@/assests/tfplogo.png";

export default function Footer() {
  return (
    <footer className="bg-[#2D2A26] text-[#FFF9F0] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo + About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Sanskriti</h3>

            <p className="text-sm text-[#E5D9CC] leading-relaxed">
              Comfortable and safe PG living in Satna with modern amenities,
              hygienic food and friendly community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold ml-16 mb-4">Quick Links</h4>

            <ul className="space-y-3 ml-16 text-sm">
              <li>
                <Link
                  href="/"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/rooms"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  Rooms
                </Link>
              </li>

              <li>
                <Link
                  href="/facilities"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  Facilities
                </Link>
              </li>

              <li>
                <Link
                  href="/rules"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  Rules
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info with CTA */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>

            <ul className="space-y-4 text-sm text-[#E5D9CC]">
              {/* Phone CTA */}
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-2 hover:text-[#C25E3A] transition"
                >
                  <Phone size={16} />
                  +91 9955515415
                </a>
              </li>

              {/* Email CTA */}
              <li>
                <a
                  href="mailto:info@satnapg.com"
                  className="flex items-center gap-2 hover:text-[#C25E3A] transition"
                >
                  <Mail size={16} />
                  info@sanskritipg.com
                </a>
              </li>

              {/* Location CTA */}
              <li>
                <a
                  href="https://maps.google.com/?q=Satna+Madhya+Pradesh"
                  target="_blank"
                  className="flex items-center gap-2 hover:text-[#C25E3A] transition"
                >
                  <MapPin size={16} />
                  Satna, Madhya Pradesh
                </a>
              </li>
            </ul>
          </div>

          {/* Guide Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Guide</h4>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/rules"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  Faq's
                </Link>
              </li>
              <li>
                 <Link
                  href="/privacy"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  Privacy & Policy
                </Link>
              </li>
              <li>
                 <Link
                  href="/terms"
                  className="relative inline-block after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#C25E3A] after:transition-all after:duration-300 hover:after:w-full"
                >
                  Terms & Condition
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Enquiry → WhatsApp */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Enquiry</h4>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const name = (e.target as any).name.value;
                const email = (e.target as any).email.value;

                const message = `Hello, I want to enquire about PG rooms.

Name: ${name}
Email: ${email}`;

                window.open(
                  `https://wa.me/919876543210?text=${encodeURIComponent(message)}`,
                );
              }}
              className="space-y-3"
            >
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                className="w-full px-3 py-2 rounded-md bg-[#FFF9F0] text-[#2D2A26] text-sm outline-none"
              />

              <input
                name="email"
                type="email"
                placeholder="Your Email"
                className="w-full px-3 py-2 rounded-md bg-[#FFF9F0] text-[#2D2A26] text-sm outline-none"
              />

              <button
                type="submit"
                className="w-full py-2 cursor-pointer bg-[#C25E3A] rounded-md hover:bg-[#A7583C] transition"
              >
                Send on WhatsApp
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#4A5568] mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-[#E5D9CC]">
          <p>
            © {new Date().getFullYear()} Sanskriti PG Hostel. All rights
            reserved.
          </p>

          <div className="flex items-center gap-2 mt-3 md:mt-0">
            <span>Developed by</span>

            <Image
              src={logo}
              alt="TFP Logo"
              width={30}
              height={30}
              className="object-contain"
            />

            <Link
              href="https://tfptechnologies.in"
              target="_blank"
              className="text-[#C25E3A] hover:underline"
            >
              TFP Technologies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
