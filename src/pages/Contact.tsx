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
    <main className="max-container px-8 py-20">
      <h1 className="text-4xl font-bold mb-8" style={{ color: "#f87246" }}>
        Let&apos;s Build the Right Solution Together
      </h1>

      <p className="mb-12 font-montserrat text-lg text-neutral-600">
        Whether you&apos;re exploring a new ERP solution or need a trusted partner to guide your digital transformation, we&apos;re here to help. Contact us today to discuss your goals and learn how Macon Tech can support your success.
      </p>

      <form className="max-w-lg mx-auto flex flex-col gap-6" onSubmit={submitForm}>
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
        <p className="mt-6 text-center font-semibold text-neutral-700">{statusMessage}</p>
      )}
    </main>
  );
};

export default Contact;
