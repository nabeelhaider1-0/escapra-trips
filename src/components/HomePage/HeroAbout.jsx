const HeroAbout = () => {
  return (
    <>
      <section className="w-full py-12 lg:py-24 px-4 sm:px-8 bg-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 lg:gap-y-20 items-center">
            {/* Left side with images */}
            <div className="relative h-[30rem] lg:h-full">
              <div className="absolute w-[65%] sm:w-[60%] z-10">
                <img
                  src="homeAboutImg1.png"
                  alt="Group of friends jumping"
                  className="w-full sm:h-110 h-full object-fill rounded-2xl shadow-lg"
                />
              </div>
              <div className="absolute bottom-[0%] right-0 w-[50%] sm:w-[35%] z-10">
                <img
                  src="homeAboutImg2.png"
                  alt="Woman in a boat"
                  className="w-full h-auto rounded-2xl"
                />
              </div>

              {/* Airplane and dotted path */}
              <div className=" absolute sm:top-[-5%] top-[-2%] right-[-5%] z-1 sm:right-[7%]">
                <div className="relative">
                  <img
                    className="sm:w-[95%] w-[48%] h-auto sm:ml-0 ml-42"
                    src="heroPlaneShape.png"
                    alt="heroPlaneShape"
                  />
                </div>
              </div>
            </div>

            {/* Right side with text */}
            <div className="lg:pl-2">
              <span className="inline-block bg-primary-light text-primary text-sm font-normal font-secondary py-2 px-4 rounded-full">
                About Us
              </span>
              <h2 className="text-2xl lg:text-5xl font-bold text-heading mt-4 leading-tight font-primary">
                We are Strived Only For <br />
                <span className="text-primary">The Best In The World</span>
              </h2>
              <p className="text-heading-light mt-4 font-primary text-sm sm:text-lg font-normal">
                There are many variations of passages of available, but the
                majority have suffered alteration in some form, by injected
                humour words which do not look even slightly believable.
              </p>
              <blockquote className="mt-6 border-l-4 border-primary px-4 py-4 rounded-lg shadow">
                <p className="font-quote text-heading text-sm sm:text-lg font-semibold">
                  &quot;Etiam ac tortor id purus commodo vulputate. Vestibulum
                  porttitor erat felis and sed vehicula tortor malesuada
                  gravida&quot;
                </p>
              </blockquote>
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 mt-6">
                <ul className="space-y-3 text-darki text-sm sm:text-xl">
                  <li className="flex items-center gap-2">
                    <img src="checkIcon.png" alt="checkIcon" /> Trusted, Local
                    Travel Experts
                  </li>
                  <li className="flex items-center gap-2">
                    <img src="checkIcon.png" alt="checkIcon" />
                    Real-Time Itinerary Updates
                  </li>
                  <li className="flex items-center gap-2">
                    <img src="checkIcon.png" alt="checkIcon" /> Flexible,
                    Hassle-Free Bookings
                  </li>
                </ul>
                <ul className="space-y-3 text-darki text-sm sm:text-xl">
                  <li className="flex items-center gap-2">
                    <img src="checkIcon.png" alt="checkIcon" /> Flexible,
                    Hassle-Free Bookings
                  </li>
                  <li className="flex items-center gap-2">
                    <img src="checkIcon.png" alt="checkIcon" /> Trusted, Local
                    Travel Experts
                  </li>
                  <li className="flex items-center gap-2">
                    <img src="checkIcon.png" alt="checkIcon" /> Real-Time
                    Itinerary Updates
                  </li>
                </ul>
              </div>
              <div className="mt-8 flex items-center flex-wrap gap-6">
                <button className="bg-primary text-secondary font-semibold py-2 sm:py-3 px-4 sm:px-8 rounded-lg cursor-pointer text-sm sm:text-base">
                  Learn More
                </button>
                <div className="flex -space-x-4">
                  <img
                    className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-full"
                    src="Avatar1.png"
                    alt="Avatar1"
                  />
                  <img
                    className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-full"
                    src="Avatar2.png"
                    alt="Avatar2"
                  />
                  <img
                    className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-full"
                    src="Avatar3.png"
                    alt="Avatar3"
                  />
                  <img
                    className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-full"
                    src="Avatar4.png"
                    alt="Avatar4"
                  />
                  <img
                    className="inline-block h-10 w-10 sm:h-12 sm:w-12 rounded-full"
                    src="Avatar5.png"
                    alt="Avatar5"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroAbout;
