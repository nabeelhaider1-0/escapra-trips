import { useState } from "react";
import { Link } from "react-router-dom";

const DestinationCard = ({ destination }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Detect if it's a touch device (simple check)
  const isTouchDevice =
    typeof window !== "undefined" && "ontouchstart" in window;

  const handleCardClick = () => {
    if (isTouchDevice) setIsExpanded((prev) => !prev);
  };
  return (
    <div
      className={`group relative rounded-2xl overflow-hidden text-secondary font-primary ${destination.className}`}
      onClick={handleCardClick}
      style={{ cursor: isTouchDevice ? "pointer" : "default" }}
    >
      <img
        src={destination.image}
        alt={destination.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
      <div className="absolute inset-0 p-6 flex flex-col justify-between">
        <div className="flex justify-end">
          <span className="bg-primary text-secondary text-xs font-medium px-3 py-1 rounded">
            {destination.tours} Tours
          </span>
        </div>
        <div
          className={`
            mt-auto text-center max-h-10 overflow-hidden transition-all duration-1000 ease-in-out
            ${isTouchDevice && isExpanded ? "max-h-96" : ""}
            ${!isTouchDevice ? "group-hover:max-h-96" : ""}
          `}
        >
          <h3 className="text-2xl font-semibold text-secondary">
            {destination.name}
          </h3>
          {destination.description && (
            <div className="mt-2">
              <p className="text-base mt-2 text-secondary">
                {destination.description}
              </p>
              <Link
                to="/tours"
                className="text-base font-bold text-primary mt-4 inline-block border-b-2 border-primary pb-0"
              >
                View all tours
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DestinationsH = () => {
  const destinations = {
    col1: [
      {
        name: "South Africa",
        tours: 2,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Destinations1.png",
        className: "h-80",
      },
      {
        name: "Egypt",
        tours: 2,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Destinations2.png",
        className: "h-80",
      },
    ],
    col2: [
      {
        name: "Middle East",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Destinations3.png",
        className: "h-[42rem]",
      },
    ],
    col3: [
      {
        name: "Scandinavia",
        tours: 2,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Destinations4.png",
        className: "h-80",
      },
      {
        name: "Asia",
        tours: 2,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Destinations5.png",
        className: "h-80",
      },
    ],
  };

  return (
    <section className="bg-secondary py-16 text-center font-primary">
      <div className="container mx-auto px-4">
        <span className="inline-block bg-primary-light font-secondary text-primary rounded-full px-4 py-2 text-sm">
          Our Destinations
        </span>
        <h2 className="text-3xl sm:text-5xl font-semibold text-heading mt-4 font-primary leading-tight">
          Plan the Trip of a <br />
          <span className="text-primary">Lifetime with Escapra</span>
        </h2>
        <p className="mt-6 text-heading-light text-sm sm:text-base max-w-3xl mx-auto font-primary">
          Lorem ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry&apos;s standard dummy text
          ever since the 1500s, when an unknown printer took a galley of type
          and scrambled it to make a type specimen book
        </p>
        <div className="mt-8">
          <Link
            to="/destinations"
            className="text-primary text-sm sm:text-base font-bold pb-0.5 border-b-2 border-primary"
          >
            View All Destinations
          </Link>
        </div>

        {/* Desktop Layout */}
        <div className="mt-16 hidden lg:flex gap-8">
          <div className="w-1/3 flex flex-col gap-8">
            {destinations.col1.map((dest, i) => (
              <DestinationCard key={i} destination={dest} />
            ))}
          </div>
          <div className="w-1/3">
            {destinations.col2.map((dest, i) => (
              <DestinationCard key={i} destination={dest} />
            ))}
          </div>
          <div className="w-1/3 flex flex-col gap-8">
            {destinations.col3.map((dest, i) => (
              <DestinationCard key={i} destination={dest} />
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="mt-16 grid lg:hidden grid-cols-1 md:grid-cols-2 gap-8">
          {Object.values(destinations)
            .flat()
            .map((dest, i) => (
              <DestinationCard
                key={i}
                destination={{ ...dest, className: "h-80" }}
              />
            ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsH;
