import { Link } from "react-router-dom";
import Pic1 from "../../public/Image404.png";
import Pic2 from "../../public/Image4041.png";

const NotFoundPage = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background 404 Image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src={Pic1}
          alt="404"
          className="select-none pointer-events-none backdrop-opacity-80 mb-60"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-md">
        {/* Character Illustration */}
        <div className="mb-8">
          <img
            src={Pic2}
            alt="Character with telescope on island"
            className="drop-shadow-lg select-none pointer-events-none object-cover"
          />
        </div>

        {/* Page Not Found Text */}
        <h1
          className="text-heading font-medium mb-4 font-quote text-2xl"
          style={{
            lineHeight: "100%",
            letterSpacing: "0%",
          }}
        >
          Page Not Found.
        </h1>

        {/* Description Text */}
        <p
          className="text-darki mb-8 max-w-sm font-inter font-[400] text-sm"
          style={{
            lineHeight: "20px",
            letterSpacing: "0%",
            paragraph: "14px",
          }}
        >
          We're sorry, the page you requested could not be found.
        </p>

        {/* Take me home Button */}
        <Link to="/">
          <button
            className="bg-primary hover:bg-orange-600 font-inter font-[600] text-white rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl cursor-pointer"
            style={{
              fontSize: "16px",
              lineHeight: "24px",
              letterSpacing: "0%",
              padding: "12px 24px",
            }}
          >
            Take me home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
