export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 bg-[#0f0f0f] text-white">
      <div className="flex items-center space-x-2">
        <span className="text-2xl font-bold">
          Pent<span className="text-purple-400">AI</span>
        </span>
      </div>

      <ul className="hidden md:flex space-x-10 text-gray-300">
        <li className="hover:text-white cursor-pointer">Home</li>
        <li className="hover:text-white cursor-pointer">SecrtChat</li>
        <li className="hover:text-white cursor-pointer">GenPen</li>
        <li className="hover:text-white cursor-pointer">Contact</li>
      </ul>

      <button className="bg-purple-800 hover:bg-purple-700 text-white px-5 py-2 rounded-full">
        Dashboard
      </button>
    </nav>
  );
}
