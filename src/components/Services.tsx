"use client";

import ScrollReveal from "./ScrollReveal";

const services = [
  {
    title: "Russian Manicure",
    description:
      "Our signature service. Using precision e-file techniques, we meticulously clean and shape the cuticle area for a flawless, long-lasting nail bed. The gold standard of nail care that keeps your polish perfect for weeks.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
        />
      </svg>
    ),
  },
  {
    title: "Gel & Shellac Extensions",
    description:
      "From natural-looking overlays to sculpted extensions, we create durable, beautiful nails tailored to your style. Choose from hundreds of colors and finishes, including chrome, marble, and ombré designs.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42"
        />
      </svg>
    ),
  },
  {
    title: "Nail Art & Design",
    description:
      "Express yourself with bespoke nail art created by our talented artists. From minimalist line work and geometric patterns to intricate hand-painted designs, every set is a wearable masterpiece.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p
              className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              Our Services
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold leading-tight"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              Crafted with Precision,
              <br />
              Delivered with Care
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} stagger={i + 1}>
              <div
                className="bg-white rounded-2xl p-8 lg:p-10 border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl h-full"
                style={{
                  borderColor: "#e5e5e5",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "var(--color-accent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "#e5e5e5";
                }}
              >
                <div className="mb-6">{service.icon}</div>
                <h3
                  className="text-lg font-semibold mb-3"
                  style={{ color: "var(--color-text)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-base leading-[1.8]"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-16">
            <p
              className="text-lg mb-6"
              style={{ color: "var(--color-text-muted)" }}
            >
              Ready for nails that turn heads?
            </p>
            <a
              href="#contact"
              className="inline-block px-10 py-4 rounded-full text-sm uppercase tracking-[0.15em] font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              Schedule a Visit
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
