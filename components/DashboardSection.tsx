"use client";
import Image from "next/image";

export default function DashboardSection() {
  return (
    <section className="flex flex-col items-center text-center py-24 px-6 bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f]">
      {/* Section Title */}
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
        <span className="text-gray-400">Lorem</span> ipsum dolor sit amet{" "}
        <span className="text-white">consectetur.</span>
      </h2>

      <p className="text-gray-400 max-w-2xl mb-16">
        Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla
      </p>

      {/* Dashboard Image */}
      <div className="w-full max-w-5xl shadow-2xl rounded-3xl overflow-hidden border border-gray-700/30">
        <Image
          src="/assets/dashboard.png"
          alt="Financial Dashboard"
          width={1200}
          height={800}
          className="rounded-3xl"
        />
      </div>
    </section>
  );
}
