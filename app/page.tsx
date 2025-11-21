import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Hero />
      <Features />
      <Pricing />
    </div>
  );
}
