"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, MapPin } from "lucide-react";

import contactImg from "@/assests/user2.jpg";

export default function HomeContact() {
  return (
    <section className="py-16 bg-[#E6DED6]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 bg-[#ECE4DC] rounded-2xl overflow-hidden">

          {/* LEFT IMAGE */}
          <div className="relative h-[520px]">
            <Image
              src={contactImg}
              alt="Contact"
              fill
              className="object-cover"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="p-10 md:p-14">

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-semibold text-black mb-10">
              Contact Us
            </h2>

            <div className="grid md:grid-cols-2 gap-10">

              {/* FORM */}
              <form className="space-y-8">

                <div>
                  <label className="text-sm text-gray-600">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-black outline-none py-2"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">E-mail</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-black outline-none py-2"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Message</label>
                  <textarea
                    rows={2}
                    className="w-full bg-transparent border-b border-black outline-none py-2 resize-none"
                  />
                </div>

                {/* CTA BUTTON */}
                <button
                  type="submit"
                  className="relative overflow-hidden px-8 py-3 rounded-full border border-[#C25E3A] text-[#C25E3A] font-medium group"
                >
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                    Send Message
                  </span>

                  {/* Hover BG */}
                  <span className="absolute inset-0 bg-[#C25E3A] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></span>
                </button>

              </form>

              {/* CONTACT INFO */}
              <div className="space-y-8">

                {/* Email */}
                <div>
                  <p className="text-gray-500 text-sm">Contact</p>

                  <Link
                    href="mailto:info@sanskritihostel.com"
                    className="flex items-center gap-2 text-black font-medium hover:text-[#C25E3A] transition"
                  >
                    <Mail size={16} />
                    info@sanskritihostel.com
                  </Link>
                </div>

                {/* Location */}
                <div>
                  <p className="text-gray-500 text-sm">Based in</p>

                  <Link
                    href="https://maps.google.com"
                    target="_blank"
                    className="flex items-start gap-2 text-black hover:text-[#C25E3A] transition"
                  >
                    <MapPin size={16} />
                    Satna,<br />Madhya Pradesh
                  </Link>
                </div>

                {/* CTA BUTTON */}
                <Link
                  href="/booking"
                  className="inline-block relative overflow-hidden px-7 py-3 rounded-lg border border-[#C25E3A] text-[#C25E3A] font-medium group"
                >
                  <span className="relative z-10 group-hover:text-white transition">
                    Book a Room
                  </span>

                  <span className="absolute inset-0 bg-[#C25E3A] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></span>
                </Link>

                {/* SOCIAL */}
                <div className="flex gap-4 pt-6">

                  <Link href="#">
                    <Facebook
                      size={20}
                      className="hover:text-[#C25E3A] transition"
                    />
                  </Link>

                  <Link href="#">
                    <Instagram
                      size={20}
                      className="hover:text-[#C25E3A] transition"
                    />
                  </Link>

                  <Link href="#">
                    <Twitter
                      size={20}
                      className="hover:text-[#C25E3A] transition"
                    />
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}