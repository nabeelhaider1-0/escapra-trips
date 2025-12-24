import { Link } from "react-router-dom";
import Header from "./Header";
import HeroAbout from "./HomePage/HeroAbout";
import Stats from "./HomePage/Stats";
import OurTeam from "./HomePage/OurTeam";
import Testimonials from "./HomePage/Testimonials";
import ReadyTravel from "./ReadyTravel";

const AboutUs = () => {
  return (
    <>
      {" "}
      <section
        className="w-full h-auto p-4 sm:p-8 rounded-2xl"
        style={{
          backgroundImage: "url('/otherPagesBG.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Header />
        <div className="my-40 font-primary text-secondary">
          <h1 className="text-5xl font-semibold ">About Us</h1>
          <div className="flex items-center text-base font-bold mt-4 mb-8">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2 text-xl font-semibold">{">"}</span>
            <span className="text-primary font-semibold border-b-2 border-primary">
              About Us
            </span>
          </div>
        </div>
      </section>
      <HeroAbout />
      <ReadyTravel />
      <Stats />
      <OurTeam />
      <Testimonials />
    </>
  );
};

export default AboutUs;
