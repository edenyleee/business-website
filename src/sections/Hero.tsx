import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <>
      <section
        id="home"
        className="w-full min-h-[600px] flex bg-[rgb(248,114,70)] text-white px-16"
        style={{
          borderTopRightRadius: "50% 100%",
          borderBottomRightRadius: "50% 100%",
        }}
      >
        <div className="w-1/2 flex items-center justify-start">
          <div className="max-w-4xl ml-auto text-left">
            <h1 className="text-3xl md:text-4xl font-bold font-palanquin leading-tight">
              Unlock Your Business Potential with Transformative Software Solutions
            </h1>
            <p className="mt-6 text-base  md:text-lg font-medium">
              We are your strategic partner in digital transformation.
            </p>

            <Link
              to="/contact"
              className="inline-block mt-8 bg-white px-6 py-3 rounded font-semibold"
              style={{ color: "rgb(248,114,70)" }}
            >
              Schedule a Free Consultation
            </Link>
          </div>
        </div>

        <div className="w-1/2 flex items-center justify-center mt-8">
          <img
            src="/main-qimg-ce2d86b114128b4b99ef694f4457efd5-removebg-preview.png"
            alt="Home Illustration"
            className="w-[85%] max-h-[750px] object-contain"
            style={{ filter: "drop-shadow(0 0 5px rgba(0,0,0,0.5))" }}
          />
        </div>
      </section>
    </>
  );
};

export default Hero;
