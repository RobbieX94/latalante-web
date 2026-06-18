import { Hero } from "../components/sections/Hero";
import { Manifesto } from "../components/sections/Manifesto";
import { ThePiece } from "../components/sections/ThePiece";
import { Craft } from "../components/sections/Craft";
import { Lookbook } from "../components/sections/Lookbook";
import { WaitlistSection } from "../components/sections/WaitlistSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <ThePiece />
      <Craft />
      <Lookbook />
      <WaitlistSection />
    </>
  );
}
