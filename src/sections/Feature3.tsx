import { Link } from "react-router-dom";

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
      <section
        id="feature-3"
        className="max-w-7xl mx-auto flex mb-12 pt-8 min-h-[300px] px-8"
      >
        <div className="w-1/2 flex flex-col justify-center text-left">
          <h2 className="text-4xl font-palanquin font-bold mb-6">
            <span style={{ color: '#f87246' }}>Why Macon Tech?</span>
          </h2>
          <ul
            className="space-y-6 text-neutral-700 font-montserrat"
            style={{ listStyle: 'none', paddingLeft: 0 }}
          >
            {[
              'Expertise — Macon Tech employs seasoned software consultants with deep industry knowledge and a proven track record of success.',
              'Comprehensive Solutions — We offer end-to-end services spanning ERP, CRM, Microsoft technologies, AI, and data analytics to modernize your business.',
              'Microsoft Partnership — As a certified Microsoft partner, we leverage the full Microsoft ecosystem to deliver seamless, integrated solutions.',
              'Reliability & Results — We pride ourselves on quality and dependability, backed by real-world case studies demonstrating measurable impact.',
            ].map((text, idx) => {
              const [firstWord, ...rest] = text.split(' — ');
              return (
                <li key={idx} className="flex items-start">
                  <span
                    className="flex-shrink-0 mr-3 mt-1 text-[rgb(248,114,70)]"
                    style={{ fontSize: '1.25rem', lineHeight: 1 }}
                  >
                    ✓
                  </span>
                  <span>
                    <strong>{firstWord}</strong> — {rest.join(' — ')}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="w-1/2 flex items-center justify-center ml-16">
          <img
            src="/microsoft_logo.png"
            alt="Microsoft Logo"
            className="max-w-[600px] max-h-[600px] object-contain"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 mb-16">
        <h2 className="text-4xl font-bold text-[#f87246] mb-4 text-center">
          Case Studies
        </h2>

        <div className="space-y-12">
          {caseStudies.map(({ title, challenge, solution, result }, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-lg p-8 border border-gray-200 max-w-4xl mx-auto"
            >
              <h3 className="text-2xl font-semibold mb-4 text-[#f87246]">
                Case Study: {title}
              </h3>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">The Challenge:</h4>
                <p className="text-neutral-700 leading-relaxed">{challenge}</p>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-2">Our Solution:</h4>
                <p className="text-neutral-700 leading-relaxed">{solution}</p>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-2">The Result:</h4>
                <p className="text-neutral-700 leading-relaxed">{result}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 mb-16">
     <h2 className="text-4xl font-bold mb-4 text-center">
  <span className="text-black">Real-World Results.  </span>
  <span className="text-[#f87246]"> Measurable Impact.</span>
</h2>

<Link
  to="/contact"
  className="inline-block mt-8 bg-[#f87246] px-6 py-3 rounded font-semibold text-white mx-auto"
  style={{ display: "block", maxWidth: "fit-content" }}
  onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
>
  Partner with Macon Tech
</Link>


        </section>

    </>
  );
};

export default Feature3;
