import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      id="home"
      className="w-full flex flex-col md:flex-row bg-[rgb(248,114,70)] text-white px-6 md:px-16 pt-16 md:pt-0 min-h-[70vh] md:min-h-screen"
      style={{
        // adjusting curve whether desktop or mobile
        borderTopRightRadius: "30% 60%",
        borderBottomRightRadius: "30% 60%",
      }}
    >
      {/* Left Text */}
      <div className="w-full md:w-1/2 flex items-center justify-start py-6 md:py-0">
        <div className="max-w-2xl md:max-w-4xl mx-auto md:ml-auto text-center md:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold font-palanquin leading-snug sm:leading-tight">
            Unlock Your Business Potential with Transformative Software Solutions
          </h1>
          <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg font-medium">
            We are your strategic partner in digital transformation.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-6 sm:mt-8 bg-white px-5 sm:px-6 py-2 sm:py-3 rounded font-semibold transition hover:scale-105"
            style={{ color: "rgb(248,114,70)" }}
          >
            Schedule a Free Consultation
          </Link>
        </div>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/2 flex items-center justify-center mt-6 md:mt-8">
        <img
          src="/hero.png" // replace image
          alt="Home Image"
          className="w-[80%] sm:w-[70%] md:w-[85%] max-h-[300px] sm:max-h-[450px] md:max-h-[700px] object-contain"
          style={{ filter: "drop-shadow(0 0 5px rgba(0,0,0,0.5))" }}
        />
      </div>
    </section>
  );
};

export default Hero;
