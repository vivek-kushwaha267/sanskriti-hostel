"use client";

import SectionHeader from "@/components/SectionHeader";
import { Wifi } from "lucide-react";
import { useState } from "react";

export default function BookNowForm() {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmOpen(true);
  };

  const confirmBooking = () => {
    setConfirmOpen(false);
    setSuccessOpen(true);
  };

  return (
    <section className="py-16 bg-[#F9F3E8]">
      <div className="max-w-6xl mx-auto px-6">
 <SectionHeader icon={Wifi} title="Booking-Form" />

        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#2D2A26]">
            Book Your Room
          </h2>
          <p className="text-[#4A5568] mt-2">
            Fill the form below to reserve your stay at Sanskriti Girls Hostel.
          </p>
        </div>

        {/* Form */}
        <div className="bg-[#FFF9F0] border border-[#E5D9CC] p-8 rounded-xl shadow-sm">

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full border border-[#E5D9CC] rounded-lg px-4 py-3 outline-none focus:border-[#C25E3A]"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              required
              className="w-full border border-[#E5D9CC] rounded-lg px-4 py-3 outline-none focus:border-[#C25E3A]"
            />

            {/* Address */}
            <textarea
              rows={3}
              placeholder="Address"
              required
              className="w-full border border-[#E5D9CC] rounded-lg px-4 py-3 outline-none focus:border-[#C25E3A]"
            />

            {/* Room Type */}
            <select
              required
              className="w-full border border-[#E5D9CC] rounded-lg px-4 py-3 outline-none focus:border-[#C25E3A]"
            >
              <option value="">Select Room Type</option>
              <option>Single Room – ₹7000 / Month</option>
              <option>Double Sharing – ₹5000 / Month</option>
              <option>Triple Sharing – ₹4000 / Month</option>
            </select>

            {/* Submit */}
            <button
              type="submit"
              className="w-full cursor-pointer bg-[#C25E3A] text-white py-3 rounded-lg font-medium hover:bg-[#A7583C] transition"
            >
              Book Now
            </button>

          </form>

        </div>

      </div>

      {/* Confirm Dialog */}
      {confirmOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-xl text-center max-w-sm w-full shadow-xl">

            <h3 className="text-xl font-semibold text-[#2D2A26] mb-3">
              Confirm Booking
            </h3>

            <p className="text-[#4A5568] mb-6">
              Are you sure you want to submit your booking request?
            </p>

            <div className="flex justify-center gap-4">

              <button
                onClick={() => setConfirmOpen(false)}
                className="px-5 py-2 border border-[#E5D9CC] rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={confirmBooking}
                className="px-5 py-2 bg-[#C25E3A] text-white rounded-lg"
              >
                Confirm
              </button>

            </div>

          </div>

        </div>
      )}

      {/* Success Popup */}
      {successOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-xl text-center max-w-sm w-full shadow-xl">

            <h3 className="text-xl font-semibold text-[#2D2A26] mb-3">
              Booking Submitted 🎉
            </h3>

            <p className="text-[#4A5568] mb-6">
              Your booking request has been received. We will contact you soon.
            </p>

            <button
              onClick={() => setSuccessOpen(false)}
              className="px-6 py-2 bg-[#C25E3A] text-white rounded-lg"
            >
              Close
            </button>

          </div>

        </div>
      )}
    </section>
  );
}