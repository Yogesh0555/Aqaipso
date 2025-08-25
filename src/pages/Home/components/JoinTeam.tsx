const companies = [
  "/logos/vadilal.svg",
  "/logos/vrl.svg",
  "/logos/coromandel.svg",
  "/logos/orient.svg",
  "/logos/jsw.svg",
  "/logos/batman.svg",
];

const Clients = () => {
  return (
    <section className="py-12 bg-white font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Title */}
        <p className="text-gray-700 text-lg font-subheading mb-6">
          Over <span className="font-heading">2+ million</span> teams rely on{" "}
          <span className="font-heading">ClickUp</span> to collaborate and get work
          done.{" "}
          <button className="ml-2 px-3 py-1 text-sm rounded-md bg-gray-100 hover:bg-gray-200 transition-colors font-medium">
            Join them
          </button>
        </p>

        {/* Logos Marquee */}
        <div className="overflow-hidden relative">
          <div className="flex animate-marquee space-x-8 sm:space-x-12">
            {companies.map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt="company logo"
                className="h-10 sm:h-12 md:h-14 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
              />
            ))}
            {/* Duplicate for infinite loop */}
            {companies.map((logo, index) => (
              <img
                key={index + companies.length}
                src={logo}
                alt="company logo"
                className="h-14 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
