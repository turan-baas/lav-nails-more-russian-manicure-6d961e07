"use client";

import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text Column */}
          <div className="lg:col-span-3">
            <ScrollReveal>
              <p
                className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
                style={{ color: "var(--color-accent)" }}
              >
                About Us
              </p>
              <h2
                className="font-[family-name:var(--font-playfair)] font-semibold leading-tight"
                style={{
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                  letterSpacing: "-0.02em",
                  color: "var(--color-text)",
                }}
              >
                The Art of Russian Manicure,
                <br />
                Perfected in New York
              </h2>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mt-8 space-y-6">
                <p
                  className="text-lg leading-[1.8]"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Nestled on West 35th Street in the vibrant heart of Midtown
                  Manhattan, LAV Nails & More brings an exacting European
                  tradition to New York&apos;s beauty scene. Our studio was
                  founded on one simple belief: every set of nails deserves the
                  kind of meticulous, detail-driven care that only the Russian
                  manicure technique can deliver.
                </p>
                <p
                  className="text-lg leading-[1.8]"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  With years of specialized training and an unwavering passion
                  for the craft, our technicians use precision e-file work and
                  cuticle care methods that go far beyond a standard salon visit.
                  The result? A cleaner nail bed, longer-lasting polish, and a
                  finish so flawless it speaks for itself.
                </p>
                <p
                  className="text-lg leading-[1.8]"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Step into LAV and you&apos;ll feel the difference — a calm,
                  welcoming space where quality is never rushed and every client
                  leaves with nails they can&apos;t stop admiring. This isn&apos;t
                  just a manicure. It&apos;s an experience.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Decorative Column */}
          <div className="lg:col-span-2 flex justify-center">
            <ScrollReveal>
              <div className="relative w-72 h-80">
                {/* Abstract shapes */}
                <div
                  className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-15"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute bottom-8 left-0 w-56 h-56 rounded-3xl border-2"
                  style={{ borderColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  <div className="text-center">
                    <p
                      className="font-[family-name:var(--font-playfair)] font-bold leading-none"
                      style={{
                        fontSize: "3.5rem",
                        color: "var(--color-accent)",
                      }}
                    >
                      4.0
                    </p>
                    <div className="flex justify-center mt-2 gap-1">
                      {[1, 2, 3, 4].map((i) => (
                        <svg
                          key={i}
                          className="w-4 h-4"
                          fill="var(--color-accent)"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <svg
                        className="w-4 h-4"
                        fill="var(--color-text-muted)"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <p
                      className="mt-2 text-xs uppercase tracking-wider font-medium"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      Google Rating
                    </p>
                  </div>
                </div>
                {/* Small accent dot */}
                <div
                  className="absolute -bottom-2 right-12 w-6 h-6 rounded-full"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
