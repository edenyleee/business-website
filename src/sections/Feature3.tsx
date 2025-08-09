const Feature3 = () => {
  return (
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
  );
};

export default Feature3;
