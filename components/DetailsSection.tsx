"use client";

import Image from "next/image";
import { Check } from "lucide-react";

// --- REUSABLE DETAIL COLUMN COMPONENT ---
function DetailColumn({
  imageSrc,
  titlePrefix,
  features,
}: {
  imageSrc: string;
  titlePrefix: string;
  features: string[];
}) {
  return (
    <div className="flex flex-col items-center md:items-start text-center md:text-left p-4">
      {/* Image / Dashboard Mockup */}
      <div className="relative w-full max-w-sm lg:max-w-md xl:max-w-lg h-64 sm:h-72 md:h-80 lg:h-96 mb-10 mx-auto">
        <Image
          src={imageSrc}
          alt={titlePrefix}
          layout="fill"
          objectFit="contain" // Ensures the whole mockup is visible within its bounds
          className="rounded-xl shadow-2xl"
        />
      </div>

      {/* Title */}
      <h3 className="text-3xl font-extrabold mb-6 leading-snug">
        <span className="text-gray-400">{titlePrefix}</span> Dolar Sed congue
      </h3>

      {/* Feature List */}
      <ul className="space-y-5 w-full">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start text-gray-300">
            {/* Checkmark Icon */}
            <Check
              size={20}
              className="text-white shrink-0 mt-0.5 mr-3 bg-white/10 p-0.5 rounded-full"
            />
            {/* Feature Text */}
            <p className="text-base leading-relaxed">{feature}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- MAIN DETAILS SECTION COMPONENT ---
export default function DetailsSection() {
  // Common feature text as per the image
  const commonFeatures = [
    "Pellentesque odio sit sem nulla fringilla cum diam morbi at. Consectetur enim nulla risus elementum mattis.",
    "Pellentesque odio sit sem nulla fringilla cum diam morbi at. Consectetur enim nulla risus elementum mattis.",
    "Pellentesque odio sit sem nulla fringilla cum diam morbi at. Consectetur enim nulla risus elementum mattis.",
    "Pellentesque odio sit sem nulla fringilla cum diam morbi at. Consectetur enim nulla risus elementum mattis.",
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f] text-white overflow-hidden relative">
      {/* Optional: Add a subtle background pattern if desired, similar to the image's faint texture */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      ></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
        {/* Left Column */}
        <DetailColumn
          imageSrc="/assets/Dashboard.png" // Using the provided asset name
          titlePrefix="Lorem Ipsum"
          features={commonFeatures}
        />

        {/* Right Column (uses the same image and features for now, as per the example) */}
        <DetailColumn
          imageSrc="/assets/Dashboard.png" // Reusing the same image for demonstration as the second image isn't provided
          titlePrefix="Lorem Ipsum"
          features={commonFeatures}
        />
      </div>
    </section>
  );
}