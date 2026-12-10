import { HeroAtelier } from "@/components/HeroAtelier";
import { CollectionMatrix } from "@/components/CollectionMatrix";
import { HomeShowcase } from "@/components/HomeShowcase";
import { LookbookSetBuilder } from "@/components/LookbookSetBuilder";
import { StylistQuiz } from "@/components/StylistQuiz";
import { PriveClubSection } from "@/components/PriveClubSection";
import { MaterialSpecs } from "@/components/MaterialSpecs";

export default function HomePage() {
  return (
    <>
      <HeroAtelier />
      <CollectionMatrix />
      <HomeShowcase />
      <LookbookSetBuilder />
      <StylistQuiz />
      <PriveClubSection />
      <MaterialSpecs />
    </>
  );
}
