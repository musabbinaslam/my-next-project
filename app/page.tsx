import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Supporters from "../components/Supporters";
import DashboardSection from "@/components/DashboardSection";
import { Stats } from "fs";
import StatsSection from "@/components/StatsSection";
import DetailsSection from "@/components/DetailsSection";
import CtaSection from "@/components/CtaSection";
import FooterSection from "@/components/FooterSection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0f0f0f] via-[#1a0f1d] to-[#0f0f0f] text-white">
      <Navbar />
      <Hero />
      <Supporters />
      <DashboardSection />
      <StatsSection />
      <DetailsSection />
      <CtaSection />
      <TestimonialsSection />
      <FooterSection />
    </main>
  );
}
