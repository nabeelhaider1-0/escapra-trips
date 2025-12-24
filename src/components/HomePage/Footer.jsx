import React, { useState } from "react";
import { Link } from "react-router-dom";
const Footer = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFooterLinkClick = () => {
    window.scrollTo(0, 0);
  };

  const validateEmail = (email) => {
    if (!email.trim()) {
      return "Email is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return "Please enter a valid email address";
    }

    return "";
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // Clear error when user starts typing
    if (error) {
      setError("");
    }

    // Clear success message when user starts typing again
    if (isSuccess) {
      setIsSuccess(false);
    }
  };

  const handleBlur = () => {
    const validationError = validateEmail(email);
    setError(validationError);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Newsletter subscription:", email);

      // Success state
      setIsSuccess(true);
      setEmail("");

      // Reset success message after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Error subscribing to newsletter:", error);
      setError("Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <footer className="bg-heading text-secondary pt-8 px-6 ">
        {/* Newsletter */}
        <div className="container mx-auto pb-8 border-b border-[#EAECF0] font-quote">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h4 className="font-medium text-xl mb-2">Join our newsletter</h4>
              <p className="text-base font-normal">
                We'll send you a nice letter once per week. No spam.
              </p>
            </div>

            <div className="w-full md:w-auto">
              <div className="flex gap-2 w-full md:w-auto">
                <div className="relative w-full md:w-64">
                  <img
                    src="/mailicon.png"
                    alt="Mail Icon"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-70"
                  />
                  <input
                    type="email"
                    placeholder="olivia@escapra.com"
                    value={email}
                    onChange={handleEmailChange}
                    onBlur={handleBlur}
                    className={`rounded pl-10 pr-3 py-2 bg-secondary text-sm text-heading-light w-full focus:outline-none transition-all duration-200 ${
                      error
                        ? "border-2 border-red-500 focus:border-red-500"
                        : isSuccess
                        ? "border-2 border-green-500"
                        : "border-2 border-transparent focus:border-blue-500"
                    }`}
                    disabled={isSubmitting}
                  />
                  {/* Error Message */}
                  {error && (
                    <p className="absolute text-red-500 text-xs mt-2 md:text-right">
                      {error}
                    </p>
                  )}
                  {isSuccess && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg
                        className="w-5 h-5 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  onClick={handleSubmit}
                  disabled={isSubmitting || isSuccess}
                  className={`px-4 py-2 rounded text-sm whitespace-nowrap transition-all duration-200 ${
                    isSubmitting
                      ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                      : isSuccess
                      ? "bg-green-500 text-white cursor-default"
                      : "bg-primary cursor-pointer text-white hover:bg-primary/90"
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Subscribing...</span>
                    </div>
                  ) : isSuccess ? (
                    "Subscribed!"
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </div>
              {/* Success Message */}
              {isSuccess && (
                <p className="text-green-600 text-xs mt-2 md:text-left">
                  Successfully subscribed! Welcome to our newsletter 🎉
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="container mx-auto py-8 font-primary">
          <div className="flex flex-col md:flex-row md:justify-between gap-8">
            {/* Logo and description */}
            <div className="sm:w-xl w-full">
              <img src="/logo.png" alt="Escapra Logo" className="h-auto mb-3" />
              <p className="text-base">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.
              </p>
            </div>
            {/* Links */}
            <div className="flex flex-1 flex-col sm:flex-row sm:gap-26 gap-8">
              <div>
                <h5 className="font-semibold text-base mb-3">Quick Links</h5>
                <ul className="space-y-2 text-base font-medium">
                  <li>
                    <Link
                      to="/"
                      onClick={handleFooterLinkClick}
                      className="transition-colors duration-300 hover:text-primary "
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      onClick={handleFooterLinkClick}
                      className="transition-colors duration-300 hover:text-primary "
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/destinations"
                      onClick={handleFooterLinkClick}
                      className="transition-colors duration-300 hover:text-primary "
                    >
                      Destinations
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services"
                      onClick={handleFooterLinkClick}
                      className="transition-colors duration-300 hover:text-primary "
                    >
                      Our Services
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-base mb-3">Services</h5>
                <ul className="space-y-2 text-base font-medium">
                  <li>Wanderlust Adventures</li>
                  <li>Travel Packages</li>
                  <li>Travel Services</li>
                  <li>Dream Destinations</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-base mb-3">Office</h5>
                <ul className="space-y-2 text-base font-medium">
                  <li className="flex items-center gap-2">
                    <img
                      src="/phoneicon.png"
                      alt="phoneicon"
                      className="w-5 h-5"
                    />
                    <a
                      href="tel:+923074917568"
                      className="transition-colors duration-300 hover:text-primary "
                    >
                      +92 307 491 7568
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <img
                      src="/mailfootericon.png"
                      alt="mailicon"
                      className="w-5 h-5"
                    />
                    <a
                      href="mailto:info@escapra.com"
                      className="transition-colors duration-300 hover:text-primary "
                    >
                      info@escapra.com
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <img
                      src="/locationicon.png"
                      alt="locationicon"
                      className="w-5 h-5"
                    />
                    <a
                      href="https://www.google.com/maps/place/F/12+House+24,+Street+11,+Islamabad,+Pakistan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-300 hover:text-primary "
                    >
                      F/12 House 24, Street 11, Islamabad, Pakistan
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <img src="/webicon.png" alt="webicon" className="w-5 h-5" />
                    <a
                      href="https://www.escapra.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-300 hover:text-primary "
                    >
                      www.escapra.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="container mx-auto pb-4">
          <div className="flex flex-col md:flex-row md:justify-between items-center border-t border-[#EAECF0] pt-4 gap-2 text-base font-normal">
            <div>© 2023 Escapra. All rights reserved.</div>
            <div className="flex sm:gap-4 gap-2 items-center">
              <Link
                to="/terms-and-conditions"
                onClick={handleFooterLinkClick}
                className="transition-colors duration-300 hover:text-primary "
              >
                Terms & Conditions
              </Link>
              <Link
                to="/privacy-policy"
                onClick={handleFooterLinkClick}
                className="transition-colors duration-300 hover:text-primary "
              >
                Privacy Policy
              </Link>
              <span className="hidden sm:inline">|</span>
              <span className="text-[10px] sm:text-base">Find us on:</span>
              <a
                href="https://www.instagram.com/escapra.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:text-primary transition-all duration-500"
                aria-label="Follow us on Twitter"
              >
                <i className="fab fa-instagram fa-lg"></i>
              </a>
              <a
                href="https://linkedin.com/company/escapra"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:text-primary transition-all duration-500"
                aria-label="Connect with us on LinkedIn"
              >
                <i className="fab fa-linkedin fa-lg"></i>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61567644103522"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:text-primary transition-all duration-500"
                aria-label="Like us on Facebook"
              >
                <i className="fab fa-facebook fa-lg"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
