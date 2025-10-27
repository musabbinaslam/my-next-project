export default function Hero() {
  return (
    <section className="flex flex-col justify-center items-center text-center py-32 bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f] px-6">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-gray-100 leading-tight">
        <span className="text-gray-500 block">Lorem ipsum dolor sit amet</span>
        consectetur
      </h1>

      <p className="text-gray-400 max-w-xl mb-8">
        Arcu phasellus enim leo nulla tortor faucibus. Sed odio ultrices est
        vivamus mauris fames et. Sed lacus purus in tellus.
      </p>

      <button className="bg-gradient-to-r from-purple-500 to-purple-700 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:from-purple-400 hover:to-purple-600 transition-all duration-300">
        Book a demo
      </button>
    </section>
  );
}
