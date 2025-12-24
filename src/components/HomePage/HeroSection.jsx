import { Link } from "react-router-dom";
import Header from "../Header";
import HeroAbout from "./HeroAbout";
import Stats from "./Stats";
import KeyFeatures from "./KeyFeatures";
import OurTeam from "./OurTeam";
import Testimonials from "./Testimonials";
import TrustedPartners from "./TrustedPartners";
import DestinationsH from "./DestinationsH";

const HeroSection = () => {
  return (
    <>
      <section
        className="w-full h-auto p-4 sm:p-8 rounded-2xl"
        style={{
          backgroundImage: "url('/homePageBG.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Header />

        <div className="text-left mt-16 sm:mt-22 font-primary w-full lg:w-[45%]">
          <h5 className="py-2 px-4 bg-primary text-secondary font-secondary text-sm inline-block mb-4 rounded-3xl">
            Get unforgettable pleasure with us
          </h5>
          <h2 className="text-3xl md:text-5xl lg:text-6xl mb-3 font-semibold text-secondary">
            Discover Your Next
          </h2>
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-primary mb-6">
            Handpicked Journey
          </h3>
          <p className="mb-6 text-secondary font-normal text-sm sm:text-base">
            There are many variations of passages of available, but the majority
            have suffered alteration in some form, by injected humour words
            which do not look even slightly believable.
          </p>
          <Link to="/contact">
            <button className="bg-primary text-white py-2 px-3 rounded-lg cursor-pointer mb-8 sm:mb-14 text-sm sm:text-base">
              Contact Us
            </button>
          </Link>
        </div>
      </section>
      <HeroAbout />
      <Stats />
      <DestinationsH />
      <KeyFeatures />
      <OurTeam />
      <Testimonials />
      <TrustedPartners />
    </>
  );
};

export default HeroSection;
