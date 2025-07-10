const Feature1 = () => {
  return (
    <section id="feature1" className="max-container max-sm:mt-12 mb-12 pl-12">
      <div className="flex flex-col justify-start gap-5">
        <h2 className="text-4xl font-palanquin font-bold">
          First we <span style={{ color: '#f87246' }}>listen,</span> then we recommend
        </h2>
        <p className="lg:max-w-lg mt-2 font-montserrat text-neutral-600">
          At MACON TECH, we draw on our years of IT experience to effectively address your business management processes and requirements. We review your requirements, listen to your issues and goals, and only then do we recommend a solution or application. And because we have a variety of different solutions at our disposal, you get an objective assessment of which one is most appropriate for your business and situation.
        </p>
      </div>
    </section>
  );
};

export default Feature1;
