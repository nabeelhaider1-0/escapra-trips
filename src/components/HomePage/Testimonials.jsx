import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";

const testimonials = [
  {
    logo: "/logoipsum.png", // Replace with actual logo path
    text: "The tours in this website are great. I had been really enjoy with my family! The team is very professional and taking care of the customers.",
    avatar: "/customer2.png",
    name: "Rene Wells",
    role: "Content Writer",
  },
  {
    logo: "/logoipsum2.png",
    text: "The tours in this website are great. I had been really enjoy with my family! The team is very professional and taking care of the customers.",
    avatar: "/customer1.png",
    name: "Rene Wells",
    role: "Content Writer",
  },
  {
    logo: "/logoipsum.png",
    text: "The tours in this website are great. I had been really enjoy with my family! The team is very professional and taking care of the customers.",
    avatar: "/customer3.png",
    name: "Rene Wells",
    role: "Content Writer",
  },
];

const Testimonials = () => {
  const swiperRef = useRef(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handlePrev = () => {
    if (swiperRef.current) swiperRef.current.slidePrev();
  };
  const handleNext = () => {
    if (swiperRef.current) swiperRef.current.slideNext();
  };

  const handleSwiper = (swiper) => {
    swiperRef.current = swiper;
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
    setIsEnd(swiper.isEnd);
    swiper.on("slideChange", () => {
      setIsBeginning(swiper.isBeginning);
      setIsEnd(swiper.isEnd);
    });
  };

  return (
    <section className="w-full py-12 px-4">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="inline-block bg-primary-light font-secondary text-primary rounded-full px-4 py-2 text-sm">
            Testimonials
          </span>
          <h2 className="text-2xl sm:text-5xl font-semibold font-primary text-heading mt-4 mb-2">
            Happy Customers
          </h2>
        </div>
        <div className="flex gap-2 mt-8">
          <button
            onClick={handlePrev}
            className={`w-9 h-9 rounded-lg border border-primary-light flex items-center justify-center transition disabled:opacity-50 ${
              isBeginning
                ? "text-darki bg-secondary"
                : "text-primary hover:bg-primary-light"
            }`}
            aria-label="Previous"
            disabled={isBeginning}
          >
            <svg
              width="32"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 32 20"
              className="-scale-x-100"
            >
              <path d="M2 10h26" />
              <path d="M22 5l6 5-6 5" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className={`w-9 h-9 rounded-lg border border-primary-light flex items-center justify-center transition disabled:opacity-50 ${
              isEnd
                ? "text-darki bg-secondary"
                : "text-primary hover:bg-primary-light"
            }`}
            aria-label="Next"
            disabled={isEnd}
          >
            <svg
              width="32"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 32 20"
              className="scale-x-100"
            >
              <path d="M2 10h26" />
              <path d="M22 5l6 5-6 5" />
            </svg>
          </button>
        </div>
      </div>
      <Swiper
        modules={[Navigation]}
        onSwiper={handleSwiper}
        navigation={false}
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 2 },
        }}
        className="!pb-8"
      >
        {testimonials.map((t, idx) => (
          <SwiperSlide key={idx}>
            <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row h-full min-h-[320px] items-stretch">
              {/* Left: Text Content */}
              <div className="flex-1 flex flex-col justify-between pr-0 md:pr-6 font-primary">
                <div>
                  <div className="flex items-center mb-4">
                    <img
                      src={t.logo}
                      alt="logo"
                      className="h-7 mr-2 opacity-60"
                    />
                  </div>
                  <p className="text-darki text-sm sm:text-lg mb-6">{t.text}</p>
                </div>
                <div className="mt-auto">
                  <div className="font-semibold text-darki text-sm sm:text-xl">
                    {t.name}
                  </div>
                  <div className="text-sm sm:text-base font-normal text-heading-light">
                    {t.role}
                  </div>
                </div>
              </div>
              {/* Right: Customer Image */}
              <div className="flex-shrink-0 flex justify-center items-center mt-6 md:mt-0 md:ml-6">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-full h-full rounded-2xl object-cover border border-gray-100 shadow-sm"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
