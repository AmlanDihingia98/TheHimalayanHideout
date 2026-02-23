import Hero from "@/components/sections/Hero";
import Accommodations from "@/components/sections/Accommodations";
import Amenities from "@/components/sections/Amenities";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Hero />
      <Accommodations />
      <Amenities />
    </main>
  );
}
