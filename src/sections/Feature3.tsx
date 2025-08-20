// why macon tech? part, case studies, and button to contact us page
import { Link } from "react-router-dom";

// replace text for case studies
const caseStudies = [
  {
    title: "ERP Revitalization for a Manufacturer",
    challenge:
      "A regional manufacturer was struggling with an outdated, fragmented ERP system that led to production delays and inaccurate inventory. They needed a unified solution that could scale with their growth.",
    solution:
      "We conducted a full business process review and implemented a customized Epicor Kinetic solution. Our team handled data migration, provided extensive user training, and integrated the new system with their existing CRM.",
    result:
      "The company saw a 30% increase in order fulfillment efficiency and a 15% reduction in inventory carrying costs. The improved data accuracy now allows leadership to make data-driven decisions confidently.",
  },
  {
    title: "Automating HR Workflows with the Power Platform",
    challenge:
      "A mid-sized company's HR department was buried in manual paperwork for employee onboarding and performance reviews, slowing down the process and creating compliance risks.",
    solution:
      "We developed a custom Power Apps application that digitized the entire onboarding process. We then built Power Automate workflows to automatically route forms, send notifications, and update employee records in a central database. We also integrated a SharePoint document library for secure storage.",
    result:
      "The company reduced the time spent on new hire onboarding by 50%, minimized human error, and freed up HR staff to focus on strategic initiatives.",
  },
];

const Feature3 = () => {
  return (
    <>
      {/* replace heading */}
      <section
        id="feature-3"
        className="max-w-7xl mx-auto flex flex-col md:flex-row mb-12 pt-8 min-h-[300px] px-6 sm:px-8 gap-10"
      >
        {/* replace text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-palanquin font-bold mb-6 text-[#f1592a]">
            Why Macon Tech?
          </h2>
          <ul className="space-y-6 text-neutral-700 font-montserrat">
            {[
              "Expertise — Macon Tech employs seasoned software consultants with deep industry knowledge and a proven track record of success.",
              "Comprehensive Solutions — We offer end-to-end services spanning ERP, CRM, Microsoft technologies, AI, and data analytics to modernize your business.",
              "Microsoft Partnership — As a certified Microsoft partner, we leverage the full Microsoft ecosystem to deliver seamless, integrated solutions.",
              "Reliability & Results — We pride ourselves on quality and dependability, backed by real-world case studies demonstrating measurable impact.",
            ].map((text, idx) => {
              const [firstWord, ...rest] = text.split(" — ");
              return (
                <li key={idx} className="flex items-start">
                  <span className="flex-shrink-0 mr-3 mt-1 text-[#f1592a] text-xl">
                    ✓
                  </span>
                  <span>
                    <strong>{firstWord}</strong> — {rest.join(" — ")}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* image */}
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <img
            src="/microsoft_logo.png" // replace image
            alt="Microsoft Logo"
            className="max-w-[300px] sm:max-w-[400px] md:max-w-[600px] max-h-[250px] sm:max-h-[400px] md:max-h-[600px] object-contain"
          />
        </div>
      </section>

      {/* case studies */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#f1592a] mb-6 text-center">
          Case Studies
        </h2>

        <div className="space-y-12">
          {caseStudies.map(({ title, challenge, solution, result }, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-lg p-6 sm:p-8 border border-gray-200 max-w-4xl mx-auto"
            >
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-[#f1592a]">
                Case Study: {title}
              </h3>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">The Challenge:</h4>
                <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
                  {challenge}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Our Solution:</h4>
                <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
                  {solution}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-2">The Result:</h4>
                <p className="text-neutral-700 leading-relaxed text-sm sm:text-base">
                  {result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* button to contact us */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
          <span className="text-black">Real-World Results. </span>
          <span className="text-[#f1592a]">Measurable Impact.</span>
        </h2>

        <Link
          to="/contact"
          className="inline-block bg-[#f1592a] px-6 py-3 rounded-lg font-semibold text-white hover:bg-[#e66437] transition w-[250px] text-center"
          onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
        >
          Partner with Macon Tech
        </Link>
      </section>
    </>
  );
};

export default Feature3;
