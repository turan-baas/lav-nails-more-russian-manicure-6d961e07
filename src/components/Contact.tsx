"use client";

import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p
            className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Contact
          </p>
          <h2
            className="font-[family-name:var(--font-playfair)] font-semibold leading-tight mb-16"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
              color: "var(--color-text)",
            }}
          >
            Get in Touch
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — Contact Info + Form */}
          <div>
            <ScrollReveal>
              <div className="space-y-6 mb-12">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <svg
                    className="w-5 h-5 mt-0.5 shrink-0"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  <div>
                    <p
                      className="text-sm font-medium mb-1"
                      style={{ color: "var(--color-text)" }}
                    >
                      Phone
                    </p>
                    <a
                      href="tel:+19297144883"
                      className="text-lg transition-colors duration-200"
                      style={{ color: "var(--color-accent)" }}
                    >
                      (929) 714-4883
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <svg
                    className="w-5 h-5 mt-0.5 shrink-0"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                  <div>
                    <p
                      className="text-sm font-medium mb-1"
                      style={{ color: "var(--color-text)" }}
                    >
                      Address
                    </p>
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      141 W 35th St, Floor 1
                      <br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>

                {/* Google Maps Button */}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=141+W+35th+St+Floor+1+New+York+NY+10001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-2 px-6 py-3 rounded-full text-sm font-medium border transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
                  style={{
                    borderColor: "var(--color-accent)",
                    color: "var(--color-accent)",
                  }}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                  </svg>
                  Open in Google Maps
                </a>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="contact-input w-full px-5 py-3.5 rounded-xl border bg-white text-base outline-none transition-all duration-200"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="contact-input w-full px-5 py-3.5 rounded-xl border bg-white text-base outline-none transition-all duration-200"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Your Message"
                    className="contact-input w-full px-5 py-3.5 rounded-xl border bg-white text-base outline-none transition-all duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 rounded-full text-sm uppercase tracking-[0.15em] font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                  style={{ backgroundColor: "var(--color-accent)" }}
                >
                  Send Message
                </button>
              </form>
            </ScrollReveal>
          </div>

          {/* Right — Map Placeholder */}
          <ScrollReveal>
            <div
              className="rounded-2xl overflow-hidden relative h-full min-h-[400px] border-2"
              style={{
                backgroundColor: "#1a1a1a",
                borderColor: "var(--color-accent)",
              }}
            >
              {/* Stylized map background */}
              <div className="absolute inset-0">
                {/* Grid pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(201,168,124,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,124,0.3) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                {/* Faux streets */}
                <div
                  className="absolute top-1/3 left-0 right-0 h-[2px] opacity-20"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute top-2/3 left-0 right-0 h-[1px] opacity-15"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute left-1/4 top-0 bottom-0 w-[1px] opacity-15"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute left-2/3 top-0 bottom-0 w-[2px] opacity-20"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
              </div>

              {/* Map pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
                <div className="relative">
                  <svg
                    className="w-12 h-12"
                    fill="var(--color-accent)"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0C7.31 0 3.5 3.81 3.5 8.5c0 7.94 8.5 15.5 8.5 15.5s8.5-7.56 8.5-15.5C20.5 3.81 16.69 0 12 0zm0 12a3.5 3.5 0 110-7 3.5 3.5 0 010 7z" />
                  </svg>
                  <div
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full opacity-30"
                    style={{ backgroundColor: "var(--color-accent)" }}
                  />
                </div>
              </div>

              {/* Info overlay at bottom */}
              <div
                className="absolute bottom-0 left-0 right-0 p-6"
                style={{
                  background:
                    "linear-gradient(to top, rgba(26,26,26,0.95), transparent)",
                }}
              >
                <p
                  className="font-[family-name:var(--font-playfair)] font-semibold text-lg text-white"
                >
                  LAV Nails & More
                </p>
                <p className="text-sm text-white/60 mt-1">
                  141 W 35th St, Floor 1, New York, NY 10001
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
