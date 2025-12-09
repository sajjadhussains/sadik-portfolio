

import Hero from "@/components/Hero";
// import Cases from "@/components/Cases";
import PortfolioLayout from "@/components/PortfolioLayout";
// import GetInTouchMain from "@/components/GetInTouchMain";
import GetInTouch from "@/components/GetInTouch";

export default function Home() {
  return (
    <div className="pt-16">
      <Hero />
      {/* <Cases /> */}
      <PortfolioLayout />

      <GetInTouch />
    </div>
  );
}
