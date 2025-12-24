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
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/30 to-transparent"></div>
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

const AllDestinations = () => {
  const destinations = {
    col1: [
      {
        name: "Saudia",
        tours: 2,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/saudia.png",
        className: "h-80",
      },
      {
        name: "Jordan",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/jordan.png",
        className: "h-80",
      },
    ],
    col2: [
      {
        name: "Bahrain",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Bahrain.png",
        className: "h-80",
      },
      {
        name: "Israel",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Israel.png",
        className: "h-80",
      },
    ],
    col3: [
      {
        name: "Egypt",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Egypt.png",
        className: "h-80",
      },
      {
        name: "Qatar",
        tours: 2,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Qatar.png",
        className: "h-80",
      },
    ],
    col4: [
      {
        name: "Finland",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Finland.png",
        className: "h-80",
      },
      {
        name: "France",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/France.png",
        className: "h-80",
      },
      {
        name: "Ireland",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Ireland.png",
        className: "h-80",
      },
    ],
    col5: [
      {
        name: "Belgium",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Belgium.png",
        className: "h-80",
      },
      {
        name: "Germany",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Germany.png",
        className: "h-80",
      },
      {
        name: "Italy",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Italy.png",
        className: "h-80",
      },
    ],
    col6: [
      {
        name: "Denmark",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Denmark.png",
        className: "h-80",
      },
      {
        name: "Iceland",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Iceland.png",
        className: "h-80",
      },
      {
        name: "Portugal",
        tours: 3,
        description:
          "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,...",
        image: "/Portugal.png",
        className: "h-80",
      },
    ],
  };

  return (
    <>
      <section className="bg-secondary py-16 text-left font-primary">
        <div className="container mx-auto px-4">
          <span className="inline-block bg-primary-light font-secondary text-primary rounded-full px-4 py-2 text-sm">
            Middle East
          </span>
          {/* Desktop Layout */}
          <div className="mt-12 hidden lg:flex gap-8">
            <div className="w-1/3 flex flex-col gap-8">
              {destinations.col1.map((dest, i) => (
                <DestinationCard key={i} destination={dest} />
              ))}
            </div>
            <div className="w-1/3 flex flex-col gap-8">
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
              .slice(0, 6)
              .map((dest, i) => (
                <DestinationCard
                  key={i}
                  destination={{ ...dest, className: "h-80" }}
                />
              ))}
          </div>
        </div>
      </section>
      <section className="bg-secondary py-16 pt-8 text-left font-primary">
        <div className="container mx-auto px-4">
          <span className="inline-block bg-primary-light font-secondary text-primary rounded-full px-4 py-2 text-sm">
            Europe
          </span>
          {/* Desktop Layout */}
          <div className="mt-12 hidden lg:flex gap-8">
            <div className="w-1/3 flex flex-col gap-8">
              {destinations.col4.map((dest, i) => (
                <DestinationCard key={i} destination={dest} />
              ))}
            </div>
            <div className="w-1/3 flex flex-col gap-8">
              {destinations.col5.map((dest, i) => (
                <DestinationCard key={i} destination={dest} />
              ))}
            </div>
            <div className="w-1/3 flex flex-col gap-8">
              {destinations.col6.map((dest, i) => (
                <DestinationCard key={i} destination={dest} />
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Layout */}
          <div className="mt-16 grid lg:hidden grid-cols-1 md:grid-cols-2 gap-8">
            {Object.values(destinations)
              .flat()
              .slice(6)
              .map((dest, i) => (
                <DestinationCard
                  key={i}
                  destination={{ ...dest, className: "h-80" }}
                />
              ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AllDestinations;
