import { Link } from "react-router-dom";

// Placeholder icons - replace with actual icon components or SVGs
const FeatureIcon = ({ name }) => (
  <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mb-6">
    <span className="text-3xl text-primary">{name}</span>
  </div>
);

const FeatureCard = ({ feature }) => {
  return (
    <div className="bg-secondary p-4 rounded-2xl border-borderColor border-2 flex flex-col items-center text-center">
      <div className="w-16 h-16 mb-6">
        <img src={feature.icon} alt={feature.title} />
      </div>
      <h3 className="text-2xl font-bold text-heading mb-4">{feature.title}</h3>
      <p className="text-heading-light text-sm sm:text-base mb-6 flex-grow">
        {feature.description}
      </p>
      <Link
        to="/learn-more"
        className="text-primary font-bold text-base border-b-2 border-transparent hover:border-primary transition-colors duration-300"
      >
        Learn More
      </Link>
    </div>
  );
};

const KeyFeatures = () => {
  const features = [
    {
      icon: "/feature1.png",
      title: "All-In-One Dashboard",
      description:
        "Single Dashboard For Managing All Services (Hotels, Restaurants, Transportation, And Activities).",
    },
    {
      icon: "/feature2.png",
      title: "Real-Time Updates",
      description:
        "Get Instant Updates On Bookings, Availability, And Pricing Across All Locations And Services.",
    },
    {
      icon: "/feature3.png",
      title: "Customizable Solutions",
      description:
        "Tailored For Chain Hotels, Large Restaurants, And Complex Transportation Systems.",
    },
    {
      icon: "/feature4.png",
      title: "User-Friendly Interface",
      description:
        "Designed For Ease Of Use, Requiring Minimal Training For On-Ground Staff. You Like It.",
    },
  ];

  return (
    <>
      <section className="bg-secondary py-16 text-center font-primary">
        <div className="container mx-auto px-4">
          <span className="inline-block bg-primary-light font-secondary text-primary rounded-full px-4 py-2 text-sm">
            Key Features
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold text-heading mt-4 font-primary leading-tight">
            The service we offer is specifically <br />
            <span className="text-primary">designed to meet your needs.</span>
          </h2>
          <p className="mt-6 text-heading-light text-sm sm:text-base max-w-3xl mx-auto font-primary">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default KeyFeatures;
