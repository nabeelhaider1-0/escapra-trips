/* eslint-disable no-useless-escape */
import React, { useState } from "react";
import Loader from "../assets/loaderanim.json";
import Lottie from "lottie-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    acceptedPrivacy: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "firstName":
      case "lastName":
        if (!value.trim()) {
          error = `${name === "firstName" ? "First" : "Last"} name is required`;
        } else if (value.trim().length < 3) {
          error = `${
            name === "firstName" ? "First" : "Last"
          } name must be at least 3 characters`;
        } else if (value.trim().length > 16) {
          error = `${
            name === "firstName" ? "First" : "Last"
          } name must not exceed 16 characters`;
        } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
          error = `${
            name === "firstName" ? "First" : "Last"
          } name should only contain letters`;
        }
        break;

      case "email":
        if (!value.trim()) {
          error = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          error = "Please enter a valid email address";
        }
        break;

      case "phone":
        if (!value.trim()) {
          error = "Phone number is required";
        } else if (
          !/^[\+]?[1-9][\d]{0,15}$/.test(
            value.trim().replace(/[\s\-\(\)]/g, "")
          )
        ) {
          error = "Please enter a valid phone number";
        }
        break;

      case "message":
        if (!value.trim()) {
          error = "Message is required";
        } else if (value.trim().length < 10) {
          error = "Message must be at least 10 characters";
        } else if (value.trim().length > 500) {
          error = "Message must not exceed 500 characters";
        }
        break;
      case "acceptedPrivacy":
        if (!value) {
          error = "You must accept the privacy policy";
        }
        break;

      default:
        break;
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    // Special validation for acceptedPrivacy checkbox
    return newErrors;
  };

  const handleCheckBox = (e) => {
    const { checked } = e.target;
    setFormData({ ...formData, acceptedPrivacy: checked });
    if (checked) {
      setErrors({ ...errors, acceptedPrivacy: "" });
    } else {
      setErrors({
        ...errors,
        acceptedPrivacy: "You must accept the privacy policy",
      });
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      setIsLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 3000));

      console.log("Form submitted successfully:", formData);

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        acceptedPrivacy: false,
      });
      setErrors({});

      // You could show a success message here
    } catch (error) {
      console.error("Error submitting form:", error);
      setIsLoading(false);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
      setIsLoading(false);
      toast.success("Message sent successfully!");
    }
  };

  return (
    <>
      <section className="w-full flex flex-col lg:flex-row gap-8 justify-center items-stretch py-16 font-quote relative">
        {/* Blur overlay */}
        {isLoading && (
          <div className="absolute inset-0 z-10 backdrop-blur-xs pointer-events-none"></div>
        )}

        {/* Main content */}
        <div className="relative z-0 w-full flex flex-col lg:flex-row gap-8 justify-center items-stretch">
          {/* Map Section */}
          <div className="w-full lg:w-1/2 sm:h-auto h-60 rounded-2xl overflow-hidden shadow-md mb-8 lg:mb-0">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=Albany,NY,USA&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Form Section */}
          <div className="w-full lg:w-1/2 max-w-xl">
            <h2 className="text-4xl font-semibold text-heading mb-2">
              Get in touch
            </h2>
            <p className="text-darki font-normal mb-6">
              Our friendly team would love to hear from you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="flex-1">
                <label className="block text-heading text-sm font-medium mb-1">
                  First name
                </label>
                <input
                  type="text"
                  placeholder="First name"
                  className={`w-full border text-base rounded-md px-3 py-2 focus:outline-none transition-colors ${
                    errors.firstName
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <label className="block text-heading text-sm font-medium mb-1">
                  Last name
                </label>
                <input
                  type="text"
                  placeholder="Last name"
                  className={`w-full border text-base rounded-md px-3 py-2 focus:outline-none transition-colors ${
                    errors.lastName
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-heading text-sm font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="you@company.com"
                className={`w-full border text-base rounded-md px-3 py-2 focus:outline-none transition-colors ${
                  errors.email
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }`}
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-heading text-sm font-medium mb-1">
                Phone number
              </label>
              <div className="flex">
                <select className="border border-gray-300 text-base rounded-l-md px-2 py-2 bg-gray-50 focus:outline-none">
                  <option value="US">US</option>
                  <option value="UK">UK</option>
                  <option value="IN">IN</option>
                </select>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className={`w-full border-t border-b text-base border-r rounded-r-md px-3 py-2 focus:outline-none transition-colors ${
                    errors.phone
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-heading text-sm font-medium mb-1">
                Message
              </label>
              <textarea
                placeholder="Tell us about your project..."
                rows={6}
                maxLength={500}
                className={`w-full border text-base rounded-md px-3 py-2 focus:outline-none resize-none transition-colors ${
                  errors.message
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }`}
                name="message"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <div className="flex justify-between items-center mt-1">
                {errors.message && (
                  <p className="text-red-500 text-xs">{errors.message}</p>
                )}
                <p className="text-gray-400 text-xs ml-auto">
                  {formData.message.length}/500
                </p>
              </div>
            </div>
            {/* Add Loader and Also accept check box */}
            <div className="flex items-center mb-4">
              <input
                type="checkbox"
                onChange={handleCheckBox}
                checked={formData.acceptedPrivacy}
                id="privacy"
                className="mr-2 cursor-pointer w-4 h-4 accent-primary"
              />
              {errors.acceptedPrivacy && (
                <p className="mt-14 mr-4 absolute text-red-500 text-xs">
                  {errors.acceptedPrivacy}
                </p>
              )}

              <label htmlFor="privacy" className="text-base text-heading-light">
                You agree to our friendly{" "}
                <Link
                  to="/privacy-policy"
                  className="text-heading border-b-2 border-heading"
                  onClick={() => {
                    window.scrollTo(0, 0);
                  }}
                >
                  privacy policy.
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              onClick={handleSubmit}
              className={`w-full font-semibold py-3 rounded-md text-base transition-colors mt-5 ${
                isSubmitting
                  ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : "bg-primary text-secondary cursor-pointer hover:bg-primary/90"
              }`}
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
          </div>
        </div>
        {/* Lottie animation above blur */}
        {isLoading && (
          <div className="absolute inset-0 flex justify-center items-center z-20 sm:mt-0 mt-100">
            <Lottie
              animationData={Loader}
              loop
              autoplay
              style={{
                stroke: "#ff5015",
                filter:
                  "invert(34%) sepia(38%) saturate(619%) hue-rotate(330deg)",
              }}
            />
          </div>
        )}
      </section>
    </>
  );
};

export default ContactForm;
