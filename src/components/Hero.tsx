export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Background gradient mesh */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(201,168,124,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(201,168,124,0.1) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(201,168,124,0.08) 0%, transparent 50%)",
          backgroundSize: "200% 200%",
        }}
      />

      {/* Geometric shapes */}
      <div
        className="absolute top-[15%] right-[10%] w-72 h-72 rounded-full border opacity-20 animate-float"
        style={{ borderColor: "var(--color-accent)" }}
      />
      <div
        className="absolute bottom-[20%] left-[8%] w-48 h-48 rounded-full opacity-10 animate-float-reverse"
        style={{ backgroundColor: "var(--color-accent)" }}
      />
      <div
        className="absolute top-[60%] right-[25%] w-24 h-24 rotate-45 border opacity-15 animate-float"
        style={{ borderColor: "var(--color-accent)", animationDelay: "2s" }}
      />
      <div
        className="absolute top-[25%] left-[20%] w-16 h-16 rounded-full opacity-8 animate-float-reverse"
        style={{ backgroundColor: "var(--color-accent)", animationDelay: "1s" }}
      />

      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A87C 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Diagonal accent line */}
      <div
        className="absolute top-0 right-0 w-[1px] h-[140%] origin-top-right opacity-10 -rotate-[25deg]"
        style={{ backgroundColor: "var(--color-accent)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1
          className="font-[family-name:var(--font-playfair)] font-bold text-white leading-[0.95] animate-fade-in-up"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
          }}
        >
          LAV Nails
          <span className="block" style={{ color: "var(--color-accent)" }}>
            & More
          </span>
        </h1>

        <p
          className="mt-8 text-lg md:text-xl max-w-xl mx-auto leading-relaxed animate-fade-in-up-delay-1"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          Precision Russian manicure artistry in the heart of Midtown Manhattan.
          Where flawless technique meets timeless elegance.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 animate-fade-in-up-delay-2">
          <a
            href="#contact"
            className="px-10 py-4 rounded-full text-sm uppercase tracking-[0.15em] font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Book Your Appointment
          </a>
          <a
            href="#services"
            className="px-10 py-4 rounded-full text-sm uppercase tracking-[0.15em] font-medium text-white/80 border border-white/20 transition-all duration-300 hover:bg-white/10 hover:border-white/40"
          >
            Explore Services
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: "linear-gradient(to top, var(--color-bg), transparent)",
        }}
      />
    </section>
  );
}
