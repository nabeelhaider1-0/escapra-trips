const Stats = () => {
  const stats = [
    { value: "25+", label: "Experience Year" },
    { value: "4.5+", label: "Yearly Customers" },
    { value: "100+", label: "Visitors Daily" },
    { value: "25+", label: "Awards & honors" },
  ];

  return (
    <section className="bg-secondary py-0">
      <div className="container mx-auto">
        <div className="border-t border-borderColor" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 py-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center relative after:absolute after:content-[''] after:w-[1px] after:h-2/3 after:bg-borderColor after:right-0 after:top-1/2 after:-translate-y-1/2 last:after:hidden md:last:after:hidden sm:last:after:hidden"
            >
              <h3 className="text-3xl sm:text-5xl font-bold text-heading">
                {stat.value}
              </h3>
              <p className="mt-2 text-darki text-sm sm:text-xl font-normal ">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <div className="border-b border-borderColor" />
      </div>
    </section>
  );
};

export default Stats;
