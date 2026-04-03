"use client";

import ScrollReveal from "./ScrollReveal";

const reviews = [
  {
    text: "I've been to dozens of nail salons in Manhattan, but nothing compares to LAV. The Russian manicure technique they use is on another level — my cuticles have never looked this clean and my gel lasted a full three weeks without a single chip.",
    name: "Maria K.",
    source: "Google Review",
  },
  {
    text: "Finally found my forever nail studio! The attention to detail here is incredible. They take their time with each nail, and you can really tell the difference. The studio itself is beautiful and calming — a true escape from the Midtown hustle.",
    name: "Svetlana P.",
    source: "Google Review",
  },
  {
    text: "My friend recommended LAV for my wedding nails and I'm so glad she did. The nail art was exactly what I envisioned — elegant, intricate, and absolutely flawless. The whole experience felt luxurious from start to finish.",
    name: "Anna R.",
    source: "Google Review",
  },
];

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4"
          fill="var(--color-accent)"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p
              className="text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              Reviews
            </p>
            <h2
              className="font-[family-name:var(--font-playfair)] font-semibold leading-tight mb-8"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              What Our Clients Say
            </h2>

            {/* Big rating display */}
            <div className="flex items-center justify-center gap-4">
              <span
                className="font-[family-name:var(--font-playfair)] font-bold"
                style={{
                  fontSize: "6rem",
                  lineHeight: 1,
                  color: "var(--color-text)",
                }}
              >
                4
              </span>
              <div className="text-left">
                <Stars />
                <p
                  className="text-sm mt-1"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  Rating on Google
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.name} stagger={i + 1}>
              <div className="bg-white rounded-2xl shadow-sm p-8 relative h-full flex flex-col">
                {/* Decorative quote */}
                <svg
                  className="absolute top-6 right-6 w-10 h-10 opacity-15"
                  fill="var(--color-accent)"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                </svg>

                <p
                  className="italic text-base leading-[1.8] mb-6 flex-grow"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  &ldquo;{review.text}&rdquo;
                </p>

                <div>
                  <Stars />
                  <p
                    className="font-semibold text-sm mt-3"
                    style={{ color: "var(--color-text)" }}
                  >
                    {review.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {review.source}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
