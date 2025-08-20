import { useState } from "react";
import Widget from "../components/Widget";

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatusMessage("Thank you! Your message has been sent.");
        setFormData({ fullName: "", company: "", email: "", phone: "", message: "" });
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
    <main className="relative min-h-screen px-4 sm:px-8 py-20 bg-gray-50 overflow-x-hidden">
      {/* replace heading and subheading */}
      <div className="max-container text-center mb-12 max-w-3xl mx-auto pt-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-[#f1592a]">
          Let's Build the Right Solution Together
        </h1>
        <p className="font-montserrat text-base sm:text-lg text-neutral-600">
          Contact us today to discuss your goals and learn how Macon Tech can support your success!
        </p>
      </div>

      {/* Orange Sidebar + Contact Form */}
      <div className="max-container flex flex-col md:flex-row items-stretch gap-8">
        {/* Orange Sidebar */}
        <div className="bg-[#f1592a] flex flex-col justify-start p-6 sm:p-8 md:p-10 text-white w-full md:w-1/2 rounded-lg shadow-lg">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8">Connect with Us</h2>
          <div className="space-y-6 text-base sm:text-lg">
            <div>
              {/* replace icon and text for headquarters address*/}
              <div className="flex items-center gap-2 mb-1 font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4.5 8-10a8 8 0 10-16 0c0 5.5 8 10 8 10z" />
                </svg>
                Headquarters:
              </div>
              <div className="pl-7">123 Main St,<br />City, State</div>
            </div>

            {/* replace icon and text for phone number*/}
            <div>
              <div className="flex items-center gap-2 mb-1 font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.664.89l1.045 1.568a2 2 0 01-.45 2.777l-1.293 1.03a11.042 11.042 0 005.516 5.516l1.03-1.293a2 2 0 012.777-.45l1.568 1.045A2 2 0 0119 16.72V19a2 2 0 01-2 2h-1C8.268 21 3 15.732 3 9V8a2 2 0 01.002-.147L3 8v-3z" />
                </svg>
                (404) 123-4567
              </div>
            </div>

            {/* replace icon and text for working hours*/}
            <div>
              <div className="flex items-center gap-2 mb-1 font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                </svg>
                Working Hours:
              </div>
              <div className="pl-7">
                Monday - Friday<br />
                8am - 5pm EST
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="w-full md:w-1/2 flex flex-col items-start">
          <form
            onSubmit={submitForm}
            className="bg-white shadow-lg p-6 sm:p-8 md:p-8 lg:p-10 max-w-full w-full flex flex-col gap-4 sm:gap-6 rounded-lg"
          >
            <label className="flex flex-col font-semibold text-sm sm:text-base">
              Full Name
              <input
                type="text"
                name="fullName"
                required
                className="mt-2 p-2 sm:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246]"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={handleChange}
              />
            </label>

            <label className="flex flex-col font-semibold text-sm sm:text-base">
              Company
              <input
                type="text"
                name="company"
                className="mt-2 p-2 sm:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246]"
                placeholder="Your company"
                value={formData.company}
                onChange={handleChange}
              />
            </label>

            <label className="flex flex-col font-semibold text-sm sm:text-base">
              Email Address
              <input
                type="email"
                name="email"
                required
                className="mt-2 p-2 sm:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246]"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </label>

            <label className="flex flex-col font-semibold text-sm sm:text-base">
              Phone (Optional)
              <input
                type="tel"
                name="phone"
                className="mt-2 p-2 sm:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246]"
                placeholder="(123) 456-7890"
                value={formData.phone}
                onChange={handleChange}
              />
            </label>

            <label className="flex flex-col font-semibold text-sm sm:text-base">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className="mt-2 p-2 sm:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#f87246] resize-none"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
              />
            </label>

            <Widget onVerify={setCaptchaToken} />

            <button
              type="submit"
              disabled={!captchaToken}
              className={`bg-[#f1592a] text-white font-semibold py-2 sm:py-3 rounded transition-colors ${
                captchaToken ? "hover:bg-[#e05f3f]" : "opacity-50 cursor-not-allowed"
              }`}
            >
              Send Message
            </button>
          </form>

          {/* edit for text when contact form submitted successfully */}
          {statusMessage && (
            <p className="mt-4 font-semibold text-neutral-700 w-full text-center">
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default Contact;
