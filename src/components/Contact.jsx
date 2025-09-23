import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: "error", msg: "All fields are required" });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("https://email-service-for-portfolio.onrender.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus({ type: "success", msg: data.msg });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: "error", msg: data.msg });
      }
    } catch (err) {
      setStatus({ type: "error", msg: "Server error. Try again later." });
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 py-20 bg-gradient-to-br from-emerald-100 via-blue-100 to-purple-100 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute w-72 h-72 bg-emerald-200 rounded-full -top-20 -left-20 opacity-40 animate-spin-slow"></div>
        <div className="absolute w-60 h-60 bg-blue-200 rounded-full -bottom-16 -right-16 opacity-40 animate-spin-slow"></div>
        <div className="absolute w-40 h-40 bg-purple-200 rounded-full top-1/3 right-10 opacity-30 animate-spin-slow"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-500 mb-10">
          Contact Me
        </h2>

        <form
          onSubmit={handleSubmit}
          className="max-w-lg mx-auto bg-white p-6 shadow-md border border-gray-200 rounded-lg"
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold transition-transform transform hover:scale-105"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p
              className={`mt-4 font-medium ${
                status.type === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {status.msg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
