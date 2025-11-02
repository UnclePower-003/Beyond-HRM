
import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";
import FeaturesSection from "../components/sections/FeaturesSection";
import Unique from "../components/sections/Unique";
import FeatureHeading from "../components/sections/FeatureHeading";
// import OurProjects from "../components/sections/OurProjects";
import WhyUs from "../components/sections/WhyUs";


const MainBody = () => {
  return (
    <>
   <Hero />
   <Stats />
   <FeatureHeading />
   <FeaturesSection />
   <Unique />
   <WhyUs />
   {/* <OurProjects /> */}
    </>
  )
}

export default MainBody
