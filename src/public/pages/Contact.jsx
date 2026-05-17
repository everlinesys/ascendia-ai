import { useBranding } from "../../shared/hooks/useBranding";

export default function Contact() {
  const branding = useBranding();

  const primary = branding?.primaryColor || "#1e3a8a";
  const accent = branding?.colors?.accent || "#111827";

  const whatsappLink = `https://wa.me/${branding.contact.whatsapp?.replace(
    "+",
    ""
  )}`;

  return (
    <div
      className="mx-auto px-6 py-16 space-y-10 md:px-16 max-w-7xl"
      style={{ background: "#f9fafb", color: accent }}
    >
      {/* HEADER */}
      <div>
        <h1
          className="text-3xl font-bold mb-2"
          style={{ color: primary }}
        >
          Contact {branding.siteName}
        </h1>

        <p className="text-gray-600">
          We’d love to hear from you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 text-black">

        {/* CONTACT INFO */}
        <div className="space-y-6 bg-white border rounded-2xl p-6 shadow-sm">

          <div>
            <h2
              className="text-lg font-semibold mb-4"
              style={{ color: primary }}
            >
              Contact Info
            </h2>

            <div className="space-y-3 text-sm md:text-base">
              <p>
                <span className="font-semibold">Email:</span>{" "}
                {branding.contact.email}
              </p>

              <p>
                <span className="font-semibold">Phone 1:</span>{" "}
                {branding.contact.phone}
              </p>

              <p>
                <span className="font-semibold">Phone 2:</span>{" "}
                {branding.contact.secondaryPhone}
              </p>
            </div>
          </div>

          {/* INDIA ADDRESS */}
          <div>
            <h3
              className="font-semibold mb-2"
              style={{ color: primary }}
            >
              India Office
            </h3>

            <div className="space-y-1 text-gray-700">
              {branding.contact.address.india.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </div>

          {/* SLOVAKIA ADDRESS */}
          <div>
            <h3
              className="font-semibold mb-2"
              style={{ color: primary }}
            >
              Slovakia Office
            </h3>

            <div className="space-y-1 text-gray-700">
              {branding.contact.address.slovakia.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-2 px-5 py-3 rounded-xl text-sm font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: "#25D366",
              color: "white",
            }}
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* CONTACT FORM */}
        <div className="bg-white border rounded-2xl p-6 space-y-4 shadow-sm">
          <h2
            className="text-lg font-semibold"
            style={{ color: primary }}
          >
            Send Message
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2"
          />

          <button
            className="w-full py-3 rounded-xl font-semibold transition hover:opacity-90"
            style={{
              backgroundColor: primary,
              color: "white",
            }}
          >
            Send Message
          </button>
        </div>

      </div>
    </div>
  );
}