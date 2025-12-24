const ReadyTravel = () => {
  return (
    <>
      <section className="w-full py-12 lg:py-24 px-4 sm:px-8 bg-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 lg:gap-y-20">
            {/* Left side with images */}
            <div>
              <span className="inline-block bg-primary-light text-primary text-sm font-normal font-secondary py-2 px-4 rounded-full">
                Are you ready to travel?
              </span>
              <h2 className="text-2xl lg:text-5xl font-bold text-heading mt-4 leading-tight font-primary">
                World Leading Online
                <br />
                <span className="text-primary">Tour Booking Platform</span>
              </h2>
              <p className="text-heading-light mt-4 font-primary text-sm sm:text-lg font-normal">
                There are many variations of passages of available, but the
                majority have suffered alteration in some form, by injected
                humour words which do not look even slightly believable injected
                humour words which
              </p>
              <div className="mt-6 border-l-4 font-primary border-primary px-4 py-4 rounded-lg shadow bg-white flex items-start gap-4">
                <img
                  src="/travelplane.png"
                  alt="Travel Plane"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h1 className="font-semibold text-xl mb-1">
                    Book With Confident
                  </h1>
                  <p className="text-heading-light text-sm font-normal">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text .
                  </p>
                </div>
              </div>
              <div className="mt-6 border-l-4 font-primary border-primary px-4 py-4 rounded-lg shadow bg-white flex items-start gap-4">
                <img
                  src="/freedom.png"
                  alt="Travel Plane"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h1 className="font-semibold text-xl mb-1">
                    Freedom to discover, confidence to explore
                  </h1>
                  <p className="text-heading-light text-sm font-normal">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text .
                  </p>
                </div>
              </div>
              <div className="mt-6 border-l-4 font-primary border-primary px-4 py-4 rounded-lg shadow bg-white flex items-start gap-4">
                <img
                  src="/dive.png"
                  alt="Travel Plane"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h1 className="font-semibold text-xl mb-1">
                    Dive into Culture
                  </h1>
                  <p className="text-heading-light text-sm font-normal">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text .
                  </p>
                </div>
              </div>
              <div className="mt-8 flex items-center flex-wrap gap-6">
                <button className="bg-primary text-secondary font-semibold py-2 sm:py-3 px-4 sm:px-8 rounded-lg cursor-pointer text-sm sm:text-base">
                  Book Now
                </button>
              </div>
            </div>
            {/* Right side with text */}
            <div className="sm:w-full z-10">
              <img
                src="/travelStyle.png"
                alt="Group of friends jumping"
                className="w-full sm:h-auto h-full object-fill"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ReadyTravel;
