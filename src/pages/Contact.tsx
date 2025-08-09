import { useState, useRef, useEffect } from "react";
import Widget from "../components/Widget";

import FacebookIcon from "../assets/facebook.svg";
import TwitterIcon from "../assets/twitter.svg";
import InstagramIcon from "../assets/instagram.svg";
import LinkedinIcon from "../assets/linkedin.svg";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const [orangeStyle, setOrangeStyle] = useState<{ top: number; height: number; left: number; width: number }>({
    top: 0,
    height: 0,
    left: 0,
    width: 0,
  });

  useEffect(() => {
    if (containerRef.current && formRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const formRect = formRef.current.getBoundingClientRect();

      const top = formRect.top - containerRect.top;
      const height = formRect.height;
      const formLeft = formRect.left - containerRect.left;
      const formWidth = formRect.width;
      const left = formLeft - formWidth;
      const width = formWidth;
      setOrangeStyle({ top, height, left, width });
    }
  }, [statusMessage]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaToken) {
      setStatusMessage("Please complete the CAPTCHA before submitting.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5174/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatusMessage("Thank you! Your message has been sent.");
        setFormData({
          fullName: "",
          company: "",
          email: "",
          phone: "",
          message: "",
        });
        setCaptchaToken(null);
      } else {
        setStatusMessage("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatusMessage("Failed to send message. Please try later.");
    }
  };

  return (
    <main className="relative min-h-screen px-8 py-20">

      <div
        className="max-container text-center mb-16 max-w-3xl mx-auto relative z-10"
        style={{ paddingTop: "40px" }}
      >
        <h1 className="text-4xl font-bold mb-8" style={{ color: "#f87246" }}>
          Let&apos;s Build the Right Solution Together
        </h1>
        <p className="font-montserrat text-lg text-neutral-600">
          Contact us today to discuss your goals and learn how Macon Tech can
          support your success!
        </p>
      </div>

      <div
        ref={containerRef}
        className="max-container relative flex justify-end z-10"
        style={{ minHeight: "600px" }}
      >

        <div
          className="bg-[#f87246] absolute flex flex-col justify-start p-8 text-white"
          style={{
            top: orangeStyle.top,
            left: orangeStyle.left,
            height: orangeStyle.height,
            width: orangeStyle.width,
            boxShadow: "4px 0 15px rgba(248, 114, 70, 0.6)",
            zIndex: -10,
            borderRadius: "0",
            paddingLeft: "32px",
          }}
        >
          <h2 className="text-3xl font-bold mb-10">Connect with Us</h2>

          <div className="text-lg mb-8">
            <div className="flex items-center gap-3 mb-1">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 22s8-4.5 8-10a8 8 0 10-16 0c0 5.5 8 10 8 10z"
                />
              </svg>
              <span className="font-semibold">Headquarters:</span>
            </div>
            <div className="pl-9">
              123 Main St,<br />City, State
            </div>
          </div>

          <div className="text-lg mb-8">
            <div className="flex items-center gap-3 mb-1">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h2.28a2 2 0 011.664.89l1.045 1.568a2 2 0 01-.45 2.777l-1.293 1.03a11.042 11.042 0 005.516 5.516l1.03-1.293a2 2 0 012.777-.45l1.568 1.045A2 2 0 0119 16.72V19a2 2 0 01-2 2h-1C8.268 21 3 15.732 3 9V8a2 2 0 01.002-.147L3 8v-3z"
                />
              </svg>
              <div className="pl-1">(404) 123-4567</div>
            </div>
          </div>

          <div className="text-lg mb-6">
            <div className="flex items-center gap-3 mb-1">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={2} />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
              </svg>
              <span className="font-semibold">Working Hours:</span>
            </div>
            <div className="pl-9">
              Monday - Friday<br />
              8am - 5pm EST
            </div>
          </div>

          <div className="flex gap-6 pl-9">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <img src={FacebookIcon} alt="Facebook" className="h-8 w-8" />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
              <img src={TwitterIcon} alt="Twitter" className="h-8 w-8" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <img src={InstagramIcon} alt="Instagram" className="h-8 w-8" />
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
              <img src={LinkedinIcon} alt="LinkedIn" className="h-8 w-8" />
            </a>
          </div>
        </div>

        <div className="w-1/2" />

        <div className="w-1/2 flex flex-col items-start relative">
          <form
            ref={formRef}
            onSubmit={submitForm}
            className="bg-white shadow-lg p-8 max-w-lg w-full flex flex-col gap-6"
          >
            <label className="flex flex-col font-semibold">
              Full Name
              <input
                type="text"
                name="fullName"
                required
                className="mt-2 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246]"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </label>

            <label className="flex flex-col font-semibold">
              Company
              <input
                type="text"
                name="company"
                className="mt-2 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246]"
                placeholder="Your company"
                value={formData.company}
                onChange={handleChange}
              />
            </label>

            <label className="flex flex-col font-semibold">
              Email Address
              <input
                type="email"
                name="email"
                required
                className="mt-2 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246]"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </label>

            <label className="flex flex-col font-semibold">
              Phone (Optional)
              <input
                type="tel"
                name="phone"
                className="mt-2 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246]"
                placeholder="(123) 456-7890"
                value={formData.phone}
                onChange={handleChange}
              />
            </label>

            <label className="flex flex-col font-semibold">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className="mt-2 p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246] resize-none"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
              />
            </label>

            <Widget onVerify={setCaptchaToken} />

            <button
              type="submit"
              disabled={!captchaToken}
              className={`bg-[#f87246] text-white font-semibold py-3 rounded transition-colors ${
                captchaToken ? "hover:bg-[#e05f3f]" : "opacity-50 cursor-not-allowed"
              }`}
            >
              Send Message
            </button>
          </form>

          {statusMessage && (
            <p
              className="mt-4 font-semibold text-neutral-700"
              style={{ marginLeft: "6rem" }}
            >
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default Contact;
