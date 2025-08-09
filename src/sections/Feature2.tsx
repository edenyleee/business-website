const Feature2 = () => {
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
    <section id="feature2" className="w-full bg-white py-12 px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <h2
          className="font-palanquin font-bold mb-4"
          style={{ fontSize: "1.75rem", color: "rgb(248,114,70)" }}
        >
          Transforming your Business with:
        </h2>
        <p className="text-neutral-600 font-montserrat max-w-3xl mb-16 text-lg">
          From a seamless Epicor implementation to a powerful{" "}
          <span style={{ color: "rgb(248,114,70)" }}>Microsoft Power Platform</span>{" "}
          solution, we build the systems that drive your success and future-proof your business.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0 w-full">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col justify-center items-center text-center px-8 py-12 min-h-[220px] ${
                index < features.length - 1
                  ? "md:border-r md:border-[rgb(248,114,70)]"
                  : ""
              }`}
            >
              <span className="text-xl font-bold text-[rgb(248,114,70)]">
                {feature.title}
              </span>
              <p className="mt-4 text-base font-medium text-gray-700">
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
