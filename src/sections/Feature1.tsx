const Feature1 = () => {
  return (
    <section
      id="feature1"
      className="max-container max-sm:mt-12 mb-12 pl-12 pt-20"
    >
      <div className="flex justify-between items-center">

        <div className="w-1/2 flex justify-center">
          <img
            src="/home.webp"
            alt="Feature Illustration"
            className="max-w-full max-h-[400px] object-contain rounded-lg shadow-lg"
          />
        </div>

        <div className="w-1/2 flex flex-col gap-5 text-left ml-auto pl-8">
          <h2 className="text-3xl font-palanquin font-bold">
            Your Partner in{" "}
            <span style={{ color: "#f87246" }}>Innovation and Growth</span>
          </h2>
          <p className="lg:max-w-lg mt-2 font-montserrat text-neutral-600">
            At <span style={{ color: "rgb(248,114,70)" }}>Macon Tech</span>, we
            believe{" "}
            <span style={{ color: "rgb(248,114,70)" }}>technology</span> should
            be a catalyst for growth, not a source of frustration. Our team of
            expert consultants and solutions architects partners with you to
            understand your unique business challenges and craft tailored
            software solutions.
          </p>
          <p className="lg:max-w-lg mt-2 font-montserrat text-neutral-600">
            We’re not just implementing technology; we’re building a{" "}
            <span style={{ color: "rgb(248,114,70)" }}>foundation </span>
            for your future, ensuring your systems are integrated, scalable, and
            secure. Our commitment to excellence is reflected in every project
            we undertake, from optimizing a complex{" "}
            <span style={{ color: "rgb(248,114,70)" }}>ERP system</span> to
            developing a custom application that streamlines your daily
            operations.
          </p>

          <a
            href="/contact"
            className="mt-4 inline-block bg-[rgb(248,114,70)] text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-[rgb(230,100,55)] transition duration-300 w-fit"
          >
            Talk to our experts today!
          </a>
        </div>
      </div>
    </section>
  );
};

export default Feature1;
