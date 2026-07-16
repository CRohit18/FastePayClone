import About from "../components/landingPage/About";
import BuiltSection from "../components/landingPage/BuiltSection";
import CTA from "../components/landingPage/CTA";
import DemoSection from "../components/landingPage/DemoSection";
import Hero from "../components/landingPage/Hero";
import InterfaceFeatures from "../components/landingPage/InterfaceFeatures";
import PowerfulFeature from "../components/landingPage/PowerfulFeature";
import Pricing from "../components/landingPage/Pricing";
import StepControl from "../components/landingPage/StepControl";

const Landing = () => {
  return (
    <>
      <Hero />
      <BuiltSection />
      <PowerfulFeature />
      <StepControl />
      <DemoSection />
      <InterfaceFeatures />
      <About />
      <Pricing />
      <CTA />
    </>
  );
};

export default Landing;
