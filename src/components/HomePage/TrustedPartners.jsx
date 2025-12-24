const partners = [
  { src: "/partner1.png", alt: "1199SEIU Funds" },
  { src: "/partner2.png", alt: "Aetna" },
  { src: "/partner3.png", alt: "Affinity Health Plan" },
  { src: "/partner4.png", alt: "Cigna" },
  { src: "/partner5.png", alt: "Empire" },
  { src: "/partner6.png", alt: "NY State" },
  { src: "/partner7.png", alt: "Fidelis Care" },
  { src: "/partner8.png", alt: "GHI" },
  { src: "/partner9.png", alt: "Healthfirst" },
  { src: "/partner10.png", alt: "HIP" },
  { src: "/partner11.png", alt: "Magnacare" },
  { src: "/partner12.png", alt: "United Healthcare" },
];

const TrustedPartners = () => {
  return (
    <section className="bg-secondary py-16 text-center font-primary">
      <div className="container mx-auto px-4">
        <span className="inline-block bg-primary-light font-secondary text-primary rounded-full px-4 py-2 text-sm">
          Our Partners
        </span>
        <h2 className="text-3xl sm:text-5xl font-semibold text-heading mt-4 font-primary leading-tight">
          Our Trusted Partners
        </h2>
        <p className="mt-6 text-heading-light text-sm sm:text-base max-w-3xl mx-auto font-primary">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book
        </p>

        <div className="mt-12 rounded-2xl border border-borderColor bg-secondary overflow-hidden relative">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 divide-x divide-y divide-borderColor">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center h-32 p-6 bg-secondary"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  className="max-h-12 object-contain"
                />
              </div>
            ))}
          </div>
          {/* Dots overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Mobile: 2 columns */}
            <div className="block sm:hidden">
              {[1].map((col) =>
                [1]
                  .concat(
                    Array.from(
                      { length: Math.ceil(partners.length / 2) - 1 },
                      (_, row) => row + 1
                    )
                  )
                  .map((row) => (
                    <span
                      key={`dot-mobile-${row}-${col}`}
                      className="absolute w-2 h-2 rounded-full bg-primary"
                      style={{
                        left: `calc(${(col / 2) * 100}% - 0.25rem)`,
                        top: `calc(${
                          (row / Math.ceil(partners.length / 2)) * 100
                        }% - 0.25rem)`,
                      }}
                    />
                  ))
              )}
            </div>
            {/* Desktop: 6 columns */}
            <div className="hidden sm:block">
              {[1, 2, 3, 4, 5].map((col) =>
                [1]
                  .concat(
                    Array.from(
                      { length: Math.ceil(partners.length / 6) - 1 },
                      (_, row) => row + 1
                    )
                  )
                  .map((row) => (
                    <span
                      key={`dot-desktop-${row}-${col}`}
                      className="absolute w-2 h-2 rounded-full bg-primary"
                      style={{
                        left: `calc(${(col / 6) * 100}% - 0.25rem)`,
                        top: `calc(${
                          (row / Math.ceil(partners.length / 6)) * 100
                        }% - 0.25rem)`,
                      }}
                    />
                  ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedPartners;
