"use client";

import Image from "next/image";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Floyd Miles",
      text: "Magnis lacus laoreet pharetra commodo ac semper nam. Malesuada viverra mattis pellentesque consectetur nunc dignissim gravida duis. Ornare at turpis purus leo metus arcu arcu sed faucibus.",
      image: "/assets/people/floyd.png",
    },
    {
      name: "Esther Howard",
      text: "Arcu augue egestas nec facilisis volutpat tortor tempus vitae sit.",
      image: "/assets/people/floyd.png",
    },
    {
      name: "Erat consectetur",
      text: "Diam tellus risus venenatis arcu sed pretium enim. Gravida odio tincidunt sem risus sit. Ac enim odio id accumsan pretium quisque venenatis suscipit lobortis.",
      image: "/assets/people/floyd.png",
    },
    {
      name: "Mauris pulvinar",
      text: "Quis ultricies molestie massa convallis lectus orci. Accumsan vulputate tempor dapibus nibh.",
      image: "/assets/people/floyd.png",
    },
    {
      name: "Egestas mauris",
      text: "Magna id ut eu amet blandit sit auctor gravida. Massa praesent eget elementum.",
      image: "/assets/people/floyd.png",
    },
    {
      name: "Aliquet rhoncus",
      text: "Urna pellentesque in elementum lacus amet tristique. Nec elementum lacus urna quis odio.",
      image: "/assets/people/floyd.png",
    },
    {
      name: "Placerat nisl",
      text: "Tristique nulla proin augue sit aliquam donec ornare. Aliquam diam egestas feugiat lacinia.",
      image: "/assets/people/floyd.png",
    },
    {
      name: "Magna tellus",
      text: "Leo praesent quisque placerat adipiscing eget sed rutrum pharetra. Tellus id vitae arcu lobortis.",
      image: "/assets/people/floyd.png",
    },
  ];

  return (
    <section className="py-24 px-8 bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f] text-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-12">
          Tons of others love using <span className="text-white/90">PentAi.</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-[#1F1F1F] border border-[#2A2A2A] rounded-xl p-6 text-left hover:border-[#9F67FF]/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
                <h3 className="font-semibold text-white text-sm">{t.name}</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
