import { useRef, useState, useEffect } from "react";

const NAV_HEIGHT = 64;

const diagramData = [
  {
    title: "CRM & ERP Integration",
    content: (
      <>
       <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-8">
  <p className="mb-4">
    Your ERP and CRM systems are the backbone of your business. We help you get the most out of them by providing expert services that connect your front-end sales data with your back-end operations.
  </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Epicor ERP Specialization:
  </p>
  <p className="mb-6">
    We are specialists in Epicor ERP, offering end-to-end services from initial implementation and upgrades to ongoing support and deep customization. Our expertise in Epicor Kinetic allows us to optimize your manufacturing, distribution, and financial processes. We'll help you leverage Epicor's powerful features to improve efficiency, gain real-time visibility, and make data-driven decisions.
  </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Microsoft Dynamics 365 & Business Central:
  </p>
  <p>
    We provide comprehensive consulting for Microsoft’s robust ERP and CRM platforms. Our services include implementation, migration, and custom development. By integrating these systems, we create a single source of truth for your business, eliminating data silos and improving collaboration between your sales, marketing, and service teams.
  </p>
</div>

      </>
    ),
  },
  {
    title: "Microsoft-Focused Solutions",
    content: (
      <>
       <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-8">
  <p className="mb-4 font-bold text-[#f87246] text-2xl">
    Transform Your Business with Microsoft Technology
  </p>
  <p className="mb-6">
    We help businesses leverage the full power of the Microsoft cloud to enhance productivity, automate processes, and gain a competitive edge.
  </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Microsoft 365 Optimization:
  </p>
  <p className="mb-6">
    Go beyond the standard suite of tools. We help you maximize your Microsoft 365 investment by focusing on advanced security and compliance with tools like Microsoft Purview, and creating custom SharePoint intranets and collaboration spaces. Our goal is to ensure your teams use Microsoft 365 as a fully integrated digital workspace.
  </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Power Platform:
  </p>
  <p className="mb-4">
    Empower your teams with the low-code capabilities of the Microsoft Power Platform.
  </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Power Apps:
  </p>
  <p className="mb-4">
    We build custom applications to solve specific business needs, such as field service report apps or employee self-service portals.
  </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Power Automate & Document Automation:
  </p>
  <p className="mb-4">
    Automate repetitive tasks and workflows, including contract generation, approvals, and e-signatures.
  </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Power BI:
  </p>
  <p className="mb-6">
    Create custom dashboards and reports for real-time insights and unified organizational data views.
  </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Microsoft Azure Cloud Services:
  </p>
  <p>
    As a certified Azure partner, we help you harness the power of the cloud. Services include migration, infrastructure management, scalable cloud-native apps, and hybrid cloud solutions.
  </p>
</div>

      </>
    ),
  },
  {
  title: "Business Solutions",
  content: (
    <>
      <div className="font-montserrat max-w-3xl mx-auto px-8">
        <p className="mb-2 font-bold text-[#f87246] text-2xl">
          Strategic Solutions Architecture
        </p>
        <p className="mb-4">
          Our solutions architects are the bridge between your business goals and the technical reality. We design and blueprint complex software ecosystems, ensuring every component—from cloud infrastructure to custom applications—works together seamlessly.
        </p>
        <p>
          We provide a clear, comprehensive roadmap for your digital transformation journey, guiding you from concept to successful implementation.
        </p>
      </div>
    </>
  ),
},
  {
    title: "AI & Intelligent Automation Solutions",
    content: (
      <>
       <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-8">
  <p className="mb-4">
In today's fast-paced world, gaining a competitive edge means more than just automating tasks—it means building intelligent systems that can learn, predict, and adapt. We help you go beyond traditional automation by embedding AI into your core business processes, creating solutions that are not only efficient but also insightful.   </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Business Process Automation with AI: 
  </p>
  <p className="mb-6">
 We leverage AI to identify opportunities for automation that go far beyond simple rule-based workflows. Using machine learning and natural language processing, we build solutions that can interpret unstructured data, make intelligent decisions, and handle exceptions autonomously. This means you can automate complex tasks like processing invoices, reconciling accounts, or even responding to customer inquiries, all with a higher degree of accuracy and efficiency.    </p>

  <p className="mb-2 font-bold text-[#f87246]">
   AI within Microsoft 365 and Dynamics 365: 
  </p>
  <p>
We harness the power of AI tools like Microsoft Copilot and Azure AI to enrich your Microsoft ecosystem. These solutions are not a separate technology layer but are seamlessly integrated into your daily workflow.    </p>
</div>

      </>
    ),
  },
  {
    title: "Data Services & Business Intelligence",
    content: (
      <>
       <div className="font-montserrat text-neutral-800 max-w-3xl mx-auto px-8">
  <p className="mb-4">
In the digital age, your data is your most valuable asset. We provide extensive database and systems knowledge to ensure your data is not only clean and organized, but also a powerful tool for driving growth and intelligence. Our expertise spans the entire data lifecycle, from modeling and transformation to advanced analytics and AI.   </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Data Modeling & Architecture:
  </p>
  <p className="mb-6">
We design and build robust, scalable database architectures that serve as the foundation for your business intelligence and AI initiatives.   </p>

  <p className="mb-2 font-bold text-[#f87246]">
    Data Integration & Transformation:
  </p>
  <p className="mb-6">
Your data often resides in multiple systems—CRM, ERP, spreadsheets, and external sources. We solve this fragmentation with our expert integration and transformation services.   </p>

 <p className="mb-2 font-bold text-[#f87246]">
    Advanced Analytics & AI:
  </p>
  <p className="mb-6">
Unlocking the true potential of your data requires more than just basic reporting. We leverage our expertise in advanced analytics and AI to help you gain a competitive edge. </p>

</div>

      </>
    ),
  }
];

const Services = () => {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [imageHeight, setImageHeight] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (imageRef.current) {
        setImageHeight(imageRef.current.offsetHeight);
      }
    };

    updateHeight();

    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <>
      <main
        className="relative flex w-full overflow-x-hidden"
        style={{ marginTop: NAV_HEIGHT }}
      >
        <div
          className="bg-[#f87246] absolute left-0 top-0 text-white p-16 flex items-center"
          style={{
            width: "60vw",
            height: imageHeight,
            minHeight: imageHeight || `calc(100vh - ${NAV_HEIGHT}px)`,
            zIndex: 1,
          }}
        >
          <div style={{ maxWidth: "30vw", marginLeft: "5vw" }}>
            <h1 className="text-4xl font-bold mb-6">
              Comprehensive Solutions for a Connected Business
            </h1>
            <p className="text-lg leading-relaxed">
              We offer a full suite of services designed to modernize your business and maximize your technology investments. Our expertise spans ERP, CRM, and the full Microsoft ecosystem.
            </p>
          </div>
        </div>

        <div
          style={{
            width: "50vw",
            height: imageHeight || "auto",
            overflow: "hidden",
            position: "relative",
            zIndex: 2,
            marginLeft: "auto",
          }}
        >
          <img
            ref={imageRef}
            src="/service top.webp"
            alt="Service Illustration"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderTopLeftRadius: "150px",
              borderBottomLeftRadius: "150px",
            }}
            onLoad={() => {
              if (imageRef.current) setImageHeight(imageRef.current.offsetHeight);
            }}
          />
        </div>
      </main>

      <section className="max-container flex gap-12 py-16 px-8">

        <nav className="flex flex-col w-1/3 space-y-6">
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

        <article className="w-2/3 bg-white p-8 shadow-lg rounded text-neutral-800 font-montserrat leading-relaxed">
          {diagramData[selectedIndex].content}
        </article>
      </section>

      {/* New Think Microsoft 365 Section */}
 <section
  id="think-microsoft-365"
  className="max-container max-sm:mt-6 mb-12 pl-12 pt-8"
>
  <div className="flex flex-col items-center text-center gap-8">

    {/* Text on top */}
    <div className="max-w-xl">
      <h2 className="text-3xl font-palanquin font-bold text-[#f87246] mb-4">
        Think Microsoft 365, Think Macon Tech
      </h2>
      <p className="font-montserrat text-neutral-600">
        Going Beyond Productivity into Enterprise Mobility and Security (EMS) and Intelligent Automation (Machine Learning) with Microsoft 365
      </p>
    </div>

    {/* Image below text */}
    <div className="w-full flex justify-center">
      <img
        src="/microsoft_icons.png"
        alt="Microsoft Icons"
        className="max-w-full max-h-[600px] object-contain rounded-lg shadow-lg"
      />
    </div>

  </div>
</section>

<section
  id="think-microsoft-365"
  className="max-container max-sm:mt-12 mb-12 pl-12 pt-20"
>
  <div className="flex items-center gap-1">

    {/* Image on left */}
    <div className="w-1/2 flex justify-center">
      <img
        src="/mc-365.webp"
        alt="Microsoft Icons"
        className="max-w-full max-h-[600px] object-contain"
      />
    </div>

    {/* Text on right - centered vertically and horizontally */}
    <div className="w-[45%] flex flex-col justify-center items-center text-center ml-2 px-2">
      <h2 className="text-2xl font-palanquin font-bold text-[#f87246] mb-2">
        Microsoft 365, Dynamics 365, & AI Integration 
      </h2>

      <div className="mt-4 text-left max-w-3xl font-montserrat text-neutral-700 leading-relaxed space-y-4">
        <p>
          The real power of your data is unlocked when it is seamlessly integrated across all your systems. We specialize in connecting your databases with{" "}
          <span className="font-bold">Microsoft 365</span> and{" "}
          <span className="font-bold">Dynamics 365</span>, making data a cohesive part of your everyday workflow.
        </p>

        <p>
          <span className="font-bold text-[#f87246] block mb-2">
            Unified Data Platform:
          </span>
          We build a unified data platform using{" "}
          <span className="font-bold">Microsoft Fabric</span> that brings together your data from{" "}
          <span className="font-bold">Dynamics 365</span>,{" "}
          <span className="font-bold">Epicor</span>, and other sources. This allows your teams to access a single source of truth for reporting and analytics.
        </p>

        <p>
          <span className="font-bold text-[#f87246] block mb-2">
            AI-Powered Insights in your Workflow:
          </span>
          Imagine an AI-powered system that analyzes customer behavior from your database and provides a personalized sales recommendation directly within{" "}
          <span className="font-bold">Dynamics 365</span>. Or a{" "}
          <span className="font-bold">Power BI</span> dashboard embedded in <span className="font-bold">Microsoft Teams </span>that updates in real-time as new sales data is entered. Our solutions make this a reality, putting powerful insights at the fingertips of your employees.
        </p>
      </div>
    </div>
  </div>
</section>




    </>
  );
};

export default Services;
