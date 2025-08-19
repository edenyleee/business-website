{/* First section after orange semicircle */}
const Feature1 = () => {
  return (
    <section
      id="feature1"
      className="max-container px-6 md:px-12 pt-16 md:pt-20 mb-12"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-10">
        {/* Left Image Section */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/home_image.webp" // replace image
            alt="Feature Image"
            className="max-w-full max-h-[300px] sm:max-h-[350px] md:max-h-[400px] object-contain rounded-lg shadow-lg"
          />
        </div>

        {/* Right Text Section */}
        <div className="w-full md:w-1/2 flex flex-col gap-5 text-center md:text-left md:pl-8">
        {/* replace heading */}
          <h2 className="text-2xl sm:text-3xl font-palanquin font-bold leading-snug">
            <span style={{ color: "#f87246" }}>
              Your Partner in Innovation and Growth
            </span>
          </h2>

          {/* replace 1st paragraph of text */}
          <p className="mt-2 font-montserrat text-sm sm:text-base text-neutral-600 lg:max-w-lg">
            At{" "}
            <span style={{ color: "rgb(248,114,70)" }}>Macon Tech</span>, we
            believe{" "}
            <span style={{ color: "rgb(248,114,70)" }}>technology</span> should
            be a catalyst for growth, not a source of frustration. Our team of
            expert consultants and solutions architects partners with you to
            understand your unique business challenges and craft tailored
            software solutions.
          </p>

          {/* replace 2nd paragraph of text */}
          <p className="mt-2 font-montserrat text-sm sm:text-base text-neutral-600 lg:max-w-lg">
            We’re not just implementing technology; we’re building a{" "}
            <span style={{ color: "rgb(248,114,70)" }}>foundation </span>
            for your future, ensuring your systems are integrated, scalable, and
            secure. Our commitment to excellence is reflected in every project
            we undertake, from optimizing a complex{" "}
            <span style={{ color: "rgb(248,114,70)" }}>ERP system</span> to
            developing a custom application that streamlines your daily
            operations.
          </p>

          {/* button to contact us page */}
          <a
            href="/contact"
            className="mt-4 inline-block bg-[rgb(248,114,70)] text-white font-semibold py-2.5 sm:py-3 px-5 sm:px-6 rounded-lg shadow-lg hover:bg-[rgb(230,100,55)] transition duration-300 w-[250px] mx-auto md:mx-0"
          >
            Talk to our experts today!
          </a>
        </div>
      </div>
    </section>
  );
};

export default Feature1;
