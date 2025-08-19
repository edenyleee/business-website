{/* grid layout on home page*/}
const Feature2 = () => {
  {/* replace text in grid */}
  const features = [
    {
      title: "ERP Integration Expertise",
      description: "Full-cycle implementation tailored to your workflows",
    },
    {
      title: "Dynamics 365 Migration",
      description: "Upgrade legacy systems with minimal disruption",
    },
    {
      title: "Business Intelligence & Automation",
      description: "Leverage data and workflows to drive insight and efficiency",
    },
    {
      title: "Cloud-Based Solutions",
      description: "Secure, scalable platforms for modern business operations",
    },
  ];

  return (
    <section id="feature2" className="w-full bg-white py-12 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* replace heading */}
        <h2
          className="font-palanquin font-bold mb-4 text-2xl sm:text-3xl"
          style={{ color: "rgb(248,114,70)" }}
        >
          Transforming your Business with:
        </h2>

        {/* replace subheading*/}
        <p className="text-neutral-600 font-montserrat max-w-3xl mb-12 sm:mb-16 text-base sm:text-lg">
          From a seamless Epicor implementation to a powerful{" "}
          <span style={{ color: "rgb(248,114,70)" }}>Microsoft Power Platform</span>{" "}
          solution, we build the systems that drive your success and future-proof your business.
        </p>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[rgb(248,114,70)] w-full">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col justify-center items-center text-center px-6 py-10 min-h-[200px]"
            >
              <span className="text-lg sm:text-xl font-bold text-[rgb(248,114,70)]">
                {feature.title}
              </span>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base font-medium text-gray-700">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feature2;
