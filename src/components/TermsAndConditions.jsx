/* eslint-disable no-irregular-whitespace */
import React from "react";
import { Link } from "react-router-dom";
import Header from "./Header";

const TermsAndConditions = () => {
  return (
    <>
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
          <h1 className="text-5xl font-semibold ">Terms and Conditions</h1>
          <div className="flex items-center text-base font-bold mt-4 mb-8">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2 text-xl font-semibold">{">"}</span>
            <span className="text-primary font-semibold border-b-2 border-primary">
              Terms and Conditions
            </span>
          </div>
        </div>
      </section>

      <section className="flex flex-col w-[1440px] min-h-[770px] gap-[48px] p-2 mt-6">
        <h2 className=" text-5xl font-semibold font-primary leading-[60px] text-heading">
          Terms & Conditions
        </h2>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p className="w-[1360px] h-[60px] text-xl font-normal leading-7.5 space-y-2.5 tracking-normal font-primary text-heading-light ">
            The Tynan Company, LLC dba The Tynan Travel Company seeks to offer
            the highest level of bespoke travel services for our clients.  We
            understand the unique travel needs of the discerning private client
            and family office, and therefore partner with the best in global
            luxury travel.
          </p>

          <p className="w-[1360px] h-[112px] font-primary text-lg leading-7 font-normal space-y-4.5 tracking-normal text-heading-light ">
            The Tynan Company, LLC dba Tynan Travel Company, is a Texas Limited
            Liability (“Tynan Travel” “Tynan” “we” or “us”). In this
            Agreement/Terms & Conditions references to "you” “client” and "your"
            include the individual or associated entity listed on this document
            or the first named person on the booking and all persons on whose
            behalf a booking is made or any other person to whom a booking is
            added or transferred. Tynan Travel and you are sometimes referred to
            herein as a “Party” or together as the “Parties.”
          </p>

          <h2 className="w-[1360px] h-[38px] font-quote font-semibold text-[30px] leading-[38px] space-y-[30px] tracking-normal text-heading">
            1 Agreement:
          </h2>
          <p className="w-[1360px] h-[140px] font-primary font-normal text-[18px] leading-[28px] space-y-[18px] tracking-normal text-heading-light">
            As a client, any bookings you make with us are subject to the
            following Client Terms and Conditions, our privacy policy and any
            other written information we provide to you regarding your bookings
            (this “Agreement”).  This Agreement sets out important rights as
            well as legal obligations you make when booking travel with us.  As
            such we request that you read this agreement carefully. When you
            make a booking, you and all guests traveling with you are agreeing
            to the entirety of the terms below.  Should you or any of your
            guests disagree with any of the terms, you should notify us
            immediately. When you make any booking with us you are representing
            that you have legal authority for all those for whom the booking is
            made.
          </p>

          <h2 className="w-[1360px] h-[38px] font-quote font-semibold text-[30px] leading-[38px] space-y-[30px] tracking-normal text-heading">
            2 Price and Payment:
          </h2>
          <p className="w-[1360px] h-[112px] font-primary font-normal text-[18px] leading-[28px] space-y-[18px] tracking-normal text-heading-light">
            Planning travel plans ensures that most bookings. Our travel
            experiences include the piece of mind that comes with using a
            professional service. For us to perform these services, we may
            charge a professional planning and design fee or retainer. If this
            applies to your trip, the fee schedule and deposits will be
            disclosed to you prior to the trip is requested. In other
            situations, we may work on a subsidiary basis or the basis of a
            planning grant to a vendor company and may charge and additional
            service cost.
          </p>

          <p className="w-[1360px] h-[84px] font-primary font-normal text-[18px] leading-[28px] space-y-[18px] tracking-normal text-heading-light">
            We will work with you to plan a personalized itinerary that meets
            your travel needs. After any adjustments to your travel plans, you
            will receive an itinerary (or similar documentation) which will
            contain the price quote. Please note that prior to payment,
            availability and prices may change.  This can occur due to fuel
            surcharges, changes in the exchange rate, supplier increases, or
            other market conditions.  We will notify you of any such changes.
            Payment is due as indicated.
          </p>
        </div>
      </section>
    </>
  );
};

export default TermsAndConditions;
