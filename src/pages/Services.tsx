// services page
import { useRef, useState, useEffect } from "react";

const NAV_HEIGHT = 64;

// replace text for diagram
const diagramData = [
  {
    title: "CRM & ERP Integration",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4">
          Your ERP and CRM systems are the backbone of your business. We help you get the most out of them by providing expert services that connect your front-end sales data with your back-end operations.
        </p>
        <p className="mb-2 font-bold text-[#f87246]">Epicor ERP Specialization:</p>
        <p className="mb-6">
          We are specialists in Epicor ERP, offering end-to-end services from initial implementation and upgrades to ongoing support and deep customization. Our expertise in Epicor Kinetic allows us to optimize your manufacturing, distribution, and financial processes. We'll help you leverage Epicor's powerful features to improve efficiency, gain real-time visibility, and make data-driven decisions.
        </p>
        <p className="mb-2 font-bold text-[#f87246]">Microsoft Dynamics 365 & Business Central:</p>
        <p>
          We provide comprehensive consulting for Microsoft’s robust ERP and CRM platforms. Our services include implementation, migration, and custom development. By integrating these systems, we create a single source of truth for your business, eliminating data silos and improving collaboration between your sales, marketing, and service teams.
        </p>
      </div>
    ),
  },
  {
    title: "Microsoft-Focused Solutions",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4 font-bold text-[#f87246] text-xl md:text-2xl">Transform Your Business with Microsoft Technology</p>
        <p className="mb-6">
          We help businesses leverage the full power of the Microsoft cloud to enhance productivity, automate processes, and gain a competitive edge.
        </p>
        <p className="mb-2 font-bold text-[#f87246]">Microsoft 365 Optimization:</p>
        <p className="mb-6">
          Go beyond the standard suite of tools. We help you maximize your Microsoft 365 investment by focusing on advanced security and compliance with tools like Microsoft Purview, and creating custom SharePoint intranets and collaboration spaces.
        </p>
        <p className="mb-2 font-bold text-[#f87246]">Power Platform:</p>
        <p className="mb-4">Empower your teams with the low-code capabilities of the Microsoft Power Platform.</p>
        <p className="mb-2 font-bold text-[#f87246]">Power Apps:</p>
        <p className="mb-4">We build custom applications to solve specific business needs, such as field service report apps or employee self-service portals.</p>
        <p className="mb-2 font-bold text-[#f87246]">Power Automate & Document Automation:</p>
        <p className="mb-4">Automate repetitive tasks and workflows, including contract generation, approvals, and e-signatures.</p>
        <p className="mb-2 font-bold text-[#f87246]">Power BI:</p>
        <p className="mb-6">Create custom dashboards and reports for real-time insights and unified organizational data views.</p>
        <p className="mb-2 font-bold text-[#f87246]">Microsoft Azure Cloud Services:</p>
        <p>As a certified Azure partner, we help you harness the power of the cloud. Services include migration, infrastructure management, scalable cloud-native apps, and hybrid cloud solutions.</p>
      </div>
    ),
  },
  {
    title: "Business Solutions",
    content: (
      <div className="font-montserrat max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-2 font-bold text-[#f87246] text-xl md:text-2xl">Strategic Solutions Architecture</p>
        <p className="mb-4">
          Our solutions architects are the bridge between your business goals and the technical reality. We design and blueprint complex software ecosystems, ensuring every component works together seamlessly.
        </p>
        <p>We provide a clear, comprehensive roadmap for your digital transformation journey, guiding you from concept to successful implementation.</p>
      </div>
    ),
  },
  {
    title: "AI & Intelligent Automation Solutions",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4">
          In today's fast-paced world, gaining a competitive edge means more than just automating tasks—it means building intelligent systems that can learn, predict, and adapt.
        </p>
        <p className="mb-2 font-bold text-[#f87246]">Business Process Automation with AI:</p>
        <p className="mb-6">
          Using machine learning and NLP, we build solutions that interpret unstructured data, make intelligent decisions, and handle exceptions autonomously.
        </p>
        <p className="mb-2 font-bold text-[#f87246]">AI within Microsoft 365 and Dynamics 365:</p>
        <p>
          We harness AI tools like Microsoft Copilot and Azure AI to enrich your Microsoft ecosystem.
        </p>
      </div>
    ),
  },
  {
    title: "Data Services & Business Intelligence",
    content: (
      <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-4 md:px-8">
        <p className="mb-4">
          Your data is your most valuable asset. We provide database and systems knowledge to ensure your data is clean, organized, and powerful.
        </p>
        <p className="mb-2 font-bold text-[#f87246]">Data Modeling & Architecture:</p>
        <p className="mb-6">We design robust, scalable database architectures that serve as the foundation for business intelligence and AI initiatives.</p>
        <p className="mb-2 font-bold text-[#f87246]">Data Integration & Transformation:</p>
        <p className="mb-6">We solve data fragmentation with expert integration and transformation services.</p>
        <p className="mb-2 font-bold text-[#f87246]">Advanced Analytics & AI:</p>
        <p className="mb-6">We leverage advanced analytics and AI to help you gain a competitive edge.</p>
      </div>
    ),
  },
];

const Services = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [imageHeight, setImageHeight] = useState(400);

  useEffect(() => {
    const updateHeight = () => {
      if (imageRef.current) setImageHeight(imageRef.current.offsetHeight);
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <>
      {/*  Hero Section */}
      <main className="relative w-full overflow-x-hidden" style={{ marginTop: NAV_HEIGHT }}>
       <div className="flex flex-col md:flex-row w-full">
      {/* Orange on left */}
      <div
        className="relative w-full md:w-3/5 bg-[#f87246] rounded-tr-[150px] rounded-br-[150px] z-0 flex items-center"
        style={{ height: imageHeight }}
      >
      <div className="relative z-10 mx-auto md:ml-8 p-4 sm:p-6 md:p-10 lg:p-12 flex flex-col justify-center h-full max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 md:mb-4 leading-snug sm:leading-snug md:leading-snug lg:leading-snug text-white">
        Comprehensive Solutions<br className="hidden md:block" /> for a Connected Business
      </h1>
      <p className="text-sm sm:text-base md:text-base lg:text-lg leading-relaxed sm:leading-relaxed md:leading-relaxed lg:leading-relaxed text-white">
        We offer a full suite of services designed to modernize your business and maximize your technology investments.
        <span className="hidden md:inline"><br /></span>
        Our expertise spans ERP, CRM, and the full Microsoft ecosystem.
      </p>
    </div>
  </div>

  {/* Image on right */}
  <div className="w-full md:w-1/2 flex-shrink-0">
    <img
      ref={imageRef}
      src="/service_top.webp" // replace image on hero of services page
      alt="Service Illustration"
      className="w-full h-auto block rounded-tl-[150px] rounded-bl-[150px]"
    />
  </div>
</div>

      </main>

      {/* Diagram */}
<section className="max-container flex flex-col md:flex-row gap-6 md:gap-12 py-16 px-4 md:px-8">
  {/* dropdown menu on mobile version*/}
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

  {/* sidebar on desktop version */}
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

  {/* Content */}
  <article className="w-full md:w-2/3 bg-white p-6 md:p-8 shadow-lg rounded text-neutral-800 font-montserrat leading-relaxed">
    {diagramData[selectedIndex].content}
  </article>
</section>


      {/* text and image below */}
      <section className="max-container max-sm:mt-6 mb-12 pl-4 md:pl-12 pt-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2 flex justify-center">
            <img src="/mc-365.webp"   alt="Microsoft Icons" className="max-w-full max-h-[600px] object-contain" />
          </div>
          {/* replace image */}

          <div className="w-full md:w-[45%] flex flex-col justify-center text-center md:text-left px-2">
            <h2 className="text-2xl md:text-3xl font-palanquin font-bold text-[#f87246] mb-2">
              Microsoft 365, Dynamics 365, & AI Integration
            </h2>
            <div className="mt-4 text-neutral-700 font-montserrat space-y-4 leading-relaxed">
              <p>
                The real power of your data is unlocked when it is seamlessly integrated across all your systems. We specialize in connecting your databases with <span className="font-bold">Microsoft 365</span> and <span className="font-bold">Dynamics 365</span>.
              </p>
              <p>
                <span className="font-bold text-[#f87246] block mb-2">Unified Data Platform:</span>
                We build a unified data platform using <span className="font-bold">Microsoft Fabric</span> that brings together your data from <span className="font-bold">Dynamics 365</span>, <span className="font-bold">Epicor</span>, and other sources.
              </p>
              <p>
                <span className="font-bold text-[#f87246] block mb-2">AI-Powered Insights in your Workflow:</span>
                Imagine an AI-powered system that analyzes customer behavior and provides personalized recommendations directly within <span className="font-bold">Dynamics 365</span> or <span className="font-bold">Power BI</span> dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
