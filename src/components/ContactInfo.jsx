import React from "react";

const ContactInfo = () => {
  return (
    <section className="w-full flex flex-col md:flex-row justify-center items-center gap-12 py-16 font-primary">
      {/* Phone */}
      <div className="flex-1 flex flex-col items-center text-center">
        <span className="mb-4 text-2xl">
          <img
            src="contactphone.png"
            alt="contactphone"
            className="w-6 h-auto"
          />
        </span>
        <h2 className="sm:text-2xl text-xl font-bold text-heading mb-2">
          Phone
        </h2>
        <p className="text-darki mb-2 font-normal sm:text-lg text-sm sm:px-8 px-4">
          A wonderful serenity has taken possession of my entire soul, like
          these sweet mornings.
        </p>
        <a
          href="tel:+123452345"
          className="text-primary sm:text-lg text-base font-medium hover:underline"
        >
          +1-2345-2345
        </a>
      </div>
      {/* Email */}
      <div className="flex-1 flex flex-col items-center text-center">
        <span className="mb-4 text-2xl">
          <img src="contactmail.png" alt="contactmail" className="w-6 h-auto" />
        </span>
        <h2 className="sm:text-2xl text-xl font-bold text-heading mb-2">
          Email
        </h2>
        <p className="text-darki mb-2 font-normal sm:text-lg text-sm sm:px-8 px-4">
          A wonderful serenity has taken possession of my entire soul, like
          these sweet mornings.
        </p>
        <a
          href="mailto:Contact@escapra.com"
          className="text-primary sm:text-lg text-base font-medium hover:underline"
        >
          Contact@escapra.com
        </a>
      </div>
      {/* Location */}
      <div className="flex-1 flex flex-col items-center text-center">
        <span className="mb-4 text-2xl">
          <img
            src="contactlocation.png"
            alt="contactlocation"
            className="w-6 h-auto"
          />
        </span>
        <h2 className="sm:text-2xl text-xl font-bold text-heading mb-2">
          Location
        </h2>
        <p className="text-darki mb-2 font-normal sm:text-lg text-sm sm:px-8 px-4">
          4 apt. Flawing Street. The Grand Avenue. Liverpool, UK 33342
        </p>
        <a
          href="https://maps.google.com/?q=4+apt.+Flawing+Street.+The+Grand+Avenue.+Liverpool,+UK+33342"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary sm:text-lg text-base font-medium hover:underline"
        >
          View on Google Map
        </a>
      </div>
    </section>
  );
};

export default ContactInfo;
