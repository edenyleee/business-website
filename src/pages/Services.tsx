import { useState, type JSX } from "react";

const NAV_HEIGHT = 64;

interface DiagramItem {
  title: string;
  content: JSX.Element;
}

// replace text for diagram
const diagramData: DiagramItem[] = [
  {
    title: "CRM & ERP Integration",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4">
          Your ERP and CRM systems are the backbone of your business. We help you
          get the most out of them by providing expert services that connect your
          front-end sales data with your back-end operations. By integrating
          these platforms, we enable seamless communication and data flow across
          your organization.
        </p>
      </div>
    ),
  },
  {
    title: "Microsoft-Focused Solutions",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4 font-bold text-[#f87246] text-xl md:text-2xl">
          Transform Your Business with Microsoft Technology
        </p>
        <p className="mb-4">
          Harness the full potential of Microsoft’s powerful business solutions.
          From <span className="font-bold">Dynamics 365</span> to{" "}
          <span className="font-bold">Power Platform</span>, we specialize in
          deploying and customizing tools that fit your organization’s unique
          needs.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <span className="font-semibold">Dynamics 365:</span> Streamline your
            customer relationship management.
          </li>
          <li>
            <span className="font-semibold">Power BI:</span> Gain actionable
            insights from your data.
          </li>
          <li>
            <span className="font-semibold">Power Automate:</span> Automate
            repetitive tasks to increase efficiency.
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: "AI-Driven Enhancements",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4">
          Artificial Intelligence is not just a buzzword—it’s a business
          advantage. We integrate{" "}
          <span className="font-bold">AI-powered Copilots</span> into your
          Microsoft applications to provide predictive analytics, automate
          workflows, and enhance decision-making.
        </p>
        <p>
          From sales forecasting to intelligent customer service, our AI
          solutions ensure that your business stays ahead of the competition.
        </p>
      </div>
    ),
  },
  {
    title: "Custom Development & Integration",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4">
          Every business is unique. That’s why we offer{" "}
          <span className="font-bold">custom software development</span> and
          system integration services. Whether you need a tailored application
          or want to connect existing systems, we deliver scalable and secure
          solutions.
        </p>
        <p>
          Our team ensures smooth implementation, minimal disruption, and
          long-term maintainability.
        </p>
      </div>
    ),
  },
  {
    title: "Ongoing Support & Optimization",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4">
          Technology evolves quickly, and so do your business needs. We provide
          continuous support, training, and optimization to ensure your systems
          remain aligned with your goals.
        </p>
        <p>
          With our proactive monitoring and improvement strategies, you’ll never
          fall behind.
        </p>
      </div>
    ),
  },
];

const Services: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <>
      {/* Hero Section */}
      <main
        className="relative w-full overflow-x-hidden"
        style={{ marginTop: NAV_HEIGHT }}
      >
        <div className="flex flex-col md:flex-row w-full">
          {/* Orange text left */}
          <div className="w-full md:w-3/5 bg-[#f87246] flex items-center rounded-tr-[80px] rounded-br-[80px] md:rounded-tr-[150px] md:rounded-br-[150px] p-6 md:p-12">
            <div className="mx-auto md:ml-8 flex flex-col justify-center text-center md:text-left max-w-xl">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-white leading-snug">
                Comprehensive Solutions
                <br className="hidden md:block" /> for a Connected Business
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-white leading-relaxed">
                We offer a full suite of services designed to modernize your
                business and maximize your technology investments.
                <span className="hidden md:inline">
                  <br />
                </span>
                Our expertise spans ERP, CRM, and the full Microsoft ecosystem.
              </p>
            </div>
          </div>

          {/* Image on right */}
          <div className="w-full md:w-1/2 flex-shrink-0">
            <img
              src="/service_top.webp" // replace image
              alt="Service Illustration"
              className="w-full h-full object-cover rounded-tl-[80px] rounded-bl-[80px] md:rounded-tl-[150px] md:rounded-bl-[150px]"
            />
          </div>
        </div>
      </main>

      {/* Diagram  */}
      <section className="max-container flex flex-col md:flex-row gap-6 md:gap-12 py-16 px-4 md:px-8">
        {/* dropdown menu for mobile version */}
        <div className="md:hidden mb-4">
          <select
            value={selectedIndex}
            onChange={(e) => setSelectedIndex(Number(e.target.value))}
            className="w-full p-3 rounded border border-gray-300"
          >
            {diagramData.map((item, idx) => (
              <option key={idx} value={idx}>
                {item.title}
              </option>
            ))}
          </select>
        </div>

        {/* sidebar for desktop version */}
        <nav className="hidden md:flex flex-col w-full md:w-1/3 space-y-4">
          {diagramData.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`text-left p-4 rounded transition-colors ${
                idx === selectedIndex
                  ? "bg-[#f87246] text-white font-semibold shadow-lg"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {item.title}
            </button>
          ))}
        </nav>

        <article className="w-full md:w-2/3 bg-white p-6 md:p-8 shadow-lg rounded text-neutral-800 font-montserrat leading-relaxed">
          {diagramData[selectedIndex].content}
        </article>
      </section>

      {/* Text + Image Microsoft */}
      <section className="max-container max-sm:mt-6 mb-12 pl-4 md:pl-12 pt-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="/mc-365.webp" // replace image
              alt="Microsoft Icons"
              className="max-w-full max-h-[600px] object-contain"
            />
          </div>

          <div className="w-full md:w-[45%] flex flex-col justify-center text-center md:text-left px-2">
            <h2 className="text-2xl md:text-3xl font-palanquin font-bold text-[#f87246] mb-4">
              Microsoft 365, Dynamics 365, & AI Integration
            </h2>
            <div className="text-neutral-700 font-montserrat space-y-4 leading-relaxed">
              <p>
                The real power of your data is unlocked when it is seamlessly
                integrated across all your systems.
              </p>
              <p>
                <span className="font-bold text-[#f87246] block mb-2">
                  Unified Data Platform:
                </span>
                We build a unified data platform using{" "}
                <span className="font-bold">Microsoft Fabric</span>.
              </p>
              <p>
                <span className="font-bold text-[#f87246] block mb-2">
                  AI-Powered Insights in your Workflow:
                </span>
                Imagine an AI-powered system that analyzes customer behavior and
                provides recommendations directly in{" "}
                <span className="font-bold">Dynamics 365</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
