"use client";

import Image from "next/image";
import { Instagram, Wifi } from "lucide-react";

/* Import Images */
import post1 from "@/assests/post1.jpg";
import post2 from "@/assests/post2.jpg";
import post3 from "@/assests/post3.jpg";
import post4 from "@/assests/post4.jpg";
import post5 from "@/assests/post5.jpg";
import post6 from "@/assests/post6.jpg";
import SectionHeader from "../SectionHeader";

const posts = [
  { image: post1 },
  { image: post2 },
  { image: post3 },
  { image: post4 },
  { image: post5 },
  { image: post6 },
];

export default function SocialWall() {
  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-7xl mx-auto px-6">
  <SectionHeader
          icon={Wifi}
          title="Social-insta"
        />
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Our Social Wall
          </h2>

          <p className="mt-4 text-[#4A5568] max-w-2xl mx-auto">
            See what life at our PG looks like. Follow us on Instagram
            for daily moments, events and resident life.
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

          {posts.map((post, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-xl"
            >
              
              {/* Image */}
              <Image
                src={post.image}
                alt="Instagram post"
                className="object-cover w-full h-[220px] transition duration-500 group-hover:scale-110"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#2D2A26]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">

                <div className="text-center text-white">
                  <Instagram size={28} className="mx-auto mb-2" />
                  <p className="text-sm">View Post</p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}