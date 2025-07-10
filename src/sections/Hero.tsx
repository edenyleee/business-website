const Hero = () => {
  return (
    <section
      id="home"
      className="w-full flex flex-col items-center justify-center min-h-screen max-container text-center px-4"
    >
      <h1
        className="text-4xl md:text-6xl font-bold font-palanquin mb-4"
        style={{ color: '#f87246' }}
      >
        Empowering Your Digital Transformation Through ERP and Business
        Solutions
      </h1>

      <h2 className="text-xl md:text-2xl font-medium text-gray-700 mb-6 max-w-4xl">
        Unlock operational agility and enterprise-wide efficiency with expert
        ERP integration and tailored business solutions.
      </h2>

      <p className="text-base md:text-lg text-gray-600 max-w-3xl mb-10">
        At <span className="font-semibold">Macon Tech</span>, we help
        organizations modernize and align their operations through comprehensive
        ERP services and business technology consulting. With deep expertise in
        Microsoft Dynamics 365 and cross-platform integrations, we deliver
        solutions that unify data, streamline processes, and position your
        business for scalable growth. From cloud migration to supply chain
        modernization, our team provides the strategic insight and technical
        precision needed to navigate today's complex enterprise landscape.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl">
        {[1, 2, 3, 4].map((number, index) => (
          <div className="flex flex-col items-center" key={index}>
            <span className="text-2xl" style={{ color: '#f87246' }}>
              {number}
            </span>
            <p className="mt-2 text-sm font-medium text-gray-700 text-center">
              {[
                <>
                  ERP Integration Expertise
                  <br />
                  Full-cycle implementation tailored to your workflows.
                </>,
                <>
                  Dynamics 365 Migration
                  <br />
                  Upgrade legacy systems with minimal disruption.
                </>,
                <>
                  Business Intelligence & Automation
                  <br />
                  Leverage data and workflows to drive insight and efficiency.
                </>,
                <>
                  Cloud-Based Solutions
                  <br />
                  Secure, scalable platforms for modern business operations.
                </>,
              ][index]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
