import { Hero } from "@/components/sections/hero";
import { ServicesPreview } from "@/components/sections/services-preview";
import { TeamPreview } from "@/components/sections/team-preview";
import { Location } from "@/components/sections/location";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <TeamPreview />
      <Location />
      <CTA />
    </>
  );
}
