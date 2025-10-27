"use client";

import Image from "next/image";

export default function CtaSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-12 py-24 px-8 bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f] text-white">
      {/* === LEFT SIDE (FEATURES) === */}
      <div className="flex flex-col gap-6 w-full md:w-1/2 max-w-md">
        {/* Feature 1 */}
        <div className="border border-[#9F67FF] bg-[#232323] p-5 rounded-lg shadow-md transition hover:shadow-lg">
          <h3 className="text-lg font-semibold mb-2">Feature 1</h3>
          <p className="text-gray-400 text-sm">
            Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla netus
            sollicitudin. In enim tortor sed libero velit lectus.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="border border-[#2A2A2A] bg-[#1F1F1F] p-5 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-2 text-gray-300">Feature 2</h3>
          <p className="text-gray-500 text-sm">
            Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla netus
            sollicitudin. In enim tortor sed libero velit lectus.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="border border-[#2A2A2A] bg-[#1F1F1F] p-5 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold mb-2 text-gray-300">Feature 3</h3>
          <p className="text-gray-500 text-sm">
            Lorem ipsum dolor sit amet consectetur. Lacus aliquet vitae nulla netus
            sollicitudin. In enim tortor sed libero velit lectus.
          </p>
        </div>
      </div>

      {/* === RIGHT SIDE (IMAGE) === */}
      <div className="w-full md:w-1/2 flex justify-center">
        <Image
          src="/assets/Dashboard.png"
          alt="Dashboard preview"
          width={600}
          height={400}
          className="rounded-xl shadow-2xl"
          priority
        />
      </div>
    </section>
  );
}
