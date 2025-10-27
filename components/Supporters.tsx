"use client";

export default function Supporters() {
  const supporters = [
    "/assets/logo1.svg",
    "/assets/logo2.svg",
    "/assets/logo3.svg",
    "/assets/logo4.svg",
    "/assets/logo5.svg",
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f] text-center">
      <h2 className="text-xl md:text-2xl font-semibold mb-12 text-gray-200 tracking-wide">
        Our Supporters
      </h2>

      {/* Supporter logos container */}
      <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 px-6">
        {supporters.map((logo, index) => (
          <div
            key={index}
            className="opacity-70 hover:opacity-100 transition-opacity duration-300"
          >
            {/* Replace with actual images */}
            <img
              src={logo}
              alt={`Supporter ${index + 1}`}
              className="w-28 md:w-36 object-contain grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        ))}
      </div>

      {/* Optional subtle gradient divider below */}
      <div className="mt-20 h-[2px] w-3/4 mx-auto bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
    </section>
  );
}
