"use client";

import { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  description?: string;
}

export default function SectionHeader({
  icon: Icon,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="text-center ">

      {/* Chip */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C25E3A]/10 text-[#C25E3A] font-medium mb-4">
        <Icon size={18} />
        {title}
      </div>

     

    </div>
  );
}