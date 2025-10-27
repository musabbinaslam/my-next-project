"use client";

import Image from "next/image";
import { Lock, Fingerprint, Shield, AlertTriangle, Check, Layout } from "lucide-react"; // Note: Added 'Check' and 'Layout'

// --- REUSABLE FEATURE CARD Component to match the Image's style ---
function ImageFeatureCard({ icon, text, className = "" }: { icon: React.ReactNode; text: string; className?: string }) {
  return (
    <div
      className={`
        flex flex-col items-center justify-center p-6 sm:p-8 
        bg-white/5 backdrop-blur-sm 
        border border-white/5 rounded-2xl 
        shadow-2xl 
        hover:scale-[1.03] transition-all duration-300
        ${className} 
      `}
      style={{
        // Add a subtle inner shadow to mimic the soft-dark glass look
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
      }}
    >
      <div className="mb-3 text-white">{icon}</div>
      <p className="text-sm font-semibold text-center text-white/90">
        {text}
      </p>
    </div>
  );
}
// ------------------------------------------------------------------

export default function StatsSection() {
  // Array of features to render in the grid
  const features = [
    { icon: <Lock size={28} />, text: "Lorem Ipsum Dollar", key: "lock" },
    { icon: <AlertTriangle size={28} />, text: "Lorem Ipsum Dollar", key: "alert" },
    { icon: <Fingerprint size={28} />, text: "Lorem Ipsum Dollar", key: "fingerprint" },
    { icon: <Check size={28} />, text: "Lorem Ipsum Dollar", key: "check" }, // Assuming the checkmark icon for one of the smaller boxes
    { icon: <Layout size={28} />, text: "Lorem Ipsum Dollar", key: "layout" }, // Placeholder for the brick/layout icon
    { icon: <Shield size={28} />, text: "Lorem Ipsum Dollar", key: "shield" },
  ];

  // Adjusting the display order and span to match the image exactly
  // The 'AlertTriangle' and 'Shield' cards appear to span two rows/columns implicitly in the layout.
  // We'll use CSS grid lines or explicit class names for the irregular layout.
  
  return (
    <section className="flex flex-col items-center text-center py-24 px-6 bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f] text-white">
      {/* === SECTION HEADING (Keeping this section as-is) === */}
      <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight max-w-3xl">
        <span className="text-gray-400">Lorem</span> ipsum dolor sit amet consectetur.
      </h2>
      <p className="text-gray-400 text-lg max-w-2xl">
        Consequat netus consequat tortor vitae cursus nullam tincidunt urna. Tristique leo consequat.
      </p>

      {/* === STATS CARDS (Keeping this section as-is) === */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 w-full max-w-6xl">
        {[
          { value: "23%", desc: "Consequat netus consequat tortor vitae cursus nullam tincidunt urna." },
          { value: "89%", desc: "Tristique leo consequat tortor vitae cursus nullam tincidunt urna." },
          { value: "56%", desc: "Netus consequat tortor vitae cursus nullam tincidunt urna tristique leo." },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-gradient-to-b from-[#1A1A1A] to-[#0E0E0E] border border-gray-800/60 rounded-2xl p-10 shadow-xl hover:scale-[1.03] transition-transform duration-300"
          >
            <h3 className="text-5xl font-extrabold mb-3">{stat.value}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {stat.desc.split(" ").slice(0, 7).join(" ")}{" "}
              <span className="font-semibold text-white">
                {stat.desc.split(" ").slice(7).join(" ")}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* --- FEATURE GRID SECTION (REVISED) --- */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-20 mt-32 w-full max-w-6xl">
        {/* LEFT CONTENT */}
        <div className="text-left max-w-sm md:max-w-md">
          <h3 className="text-4xl font-extrabold leading-snug mb-6">
            <span className="text-gray-400">Lorem</span> Ipsum Dollar
          </h3>
          <p className="text-gray-400 mb-10 text-lg leading-relaxed">
            Consequat netus consequat tortor vitae cursus nullam tincidunt urna. Tristique leo consequat
          </p>

          <div className="flex justify-center md:justify-start">
            <Image
              src="/assets/locknew.png"
              alt="Lock Illustration"
              width={160}
              height={160}
              className="drop-shadow-lg"
            />
          </div>
        </div>

        {/* RIGHT GRID (Custom layout to match the image's irregular grid) */}
        <div className="grid grid-cols-2 gap-4 flex-1 max-w-lg">
          {/* Row 1 */}
          <ImageFeatureCard icon={<Lock size={28} />} text="Lorem Ipsum Dollar" className="col-span-1" />
          <ImageFeatureCard icon={<AlertTriangle size={28} />} text="Lorem Ipsum Dollar" className="col-span-1" />

          {/* Row 2 - Fingerprint is on the left, Shield is on the right and spans rows */}
          <ImageFeatureCard icon={<Fingerprint size={28} />} text="Lorem Ipsum Dollar" className="col-span-1" />
          <ImageFeatureCard icon={<Shield size={28} />} text="Lorem Ipsum Dollar" className="row-span-2 col-span-1 h-full" />

          {/* Row 3 - Check and Layout are on the left, Shield continues on the right */}
          <div className="grid grid-cols-2 gap-4 col-span-1">
            <ImageFeatureCard icon={<Check size={28} />} text="Lorem Ipsum Dollar" className="col-span-1" />
            <ImageFeatureCard icon={<Layout size={28} />} text="Lorem Ipsum Dollar" className="col-span-1" />
          </div>

          {/* The AlertTriangle card in the image is a regular size, but the layout is irregular.
              The arrangement above most closely matches the visual presentation of the image.
          */}
        </div>
      </div>
    </section>
  );
}