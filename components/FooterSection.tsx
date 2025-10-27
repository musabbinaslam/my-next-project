"use client";

import Link from "next/link";
import { X, Instagram, Facebook, Youtube } from "lucide-react";

function SocialIconLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-purple-400 transition-colors duration-200"
      aria-label={href.split(".")[1] || "social link"}
    >
      {icon}
    </Link>
  );
}

export default function FooterSection() {
  return (
    <footer className="px-6 py-12 bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f] text-white">
      <div className="max-w-7xl mx-auto flex flex-col">
        {/* === TOP SECTION === */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-8 border-b border-purple-800/40">
          {/* Brand Logo / Name */}
          <div className="text-3xl font-extrabold mb-6 md:mb-0 bg-gradient-to-r from-purple-400 to-fuchsia-600 bg-clip-text text-transparent tracking-wide">
            PentAi.
          </div>

          {/* Social Icons */}
          <div className="flex space-x-6 mb-6 md:mb-0">
            <SocialIconLink href="https://facebook.com" icon={<Facebook size={22} />} />
            <SocialIconLink href="https://instagram.com" icon={<Instagram size={22} />} />
            <SocialIconLink href="https://twitter.com" icon={<X size={22} />} />
            <SocialIconLink href="https://youtube.com" icon={<Youtube size={22} />} />
          </div>
        </div>

        {/* === BOTTOM SECTION === */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-8 text-sm text-gray-400">
          {/* Left Side - Copyright */}
          <p className="mb-4 md:mb-0">
            © 2024 <span className="text-purple-400 font-medium">PentAi</span>. All rights reserved.
          </p>

          {/* Center - Attribution */}
          <div className="text-gray-500 mb-4 md:mb-0">
            Realised by{" "}
            <span className="font-medium text-purple-300 hover:text-purple-400 transition-colors">
              △ NEW WEB ORDER_
            </span>
          </div>

          {/* Right Side - Legal Links */}
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="hover:text-purple-400 transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-purple-400 transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
