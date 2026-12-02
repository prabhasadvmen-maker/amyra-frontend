import { FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import { GiDiamondRing } from "react-icons/gi";
import { MdCelebration } from "react-icons/md";
import { BsBuildingsFill } from "react-icons/bs";

const Hero = () => {
  return (
    <section id="home" className="relative flex min-h-[85vh] flex-col overflow-hidden">

      {/* BACKGROUND VIDEO */}
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline className="h-full w-full object-cover object-center">
          <source src="/Hero section vedio.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#3B1F0A]/80 via-[#5C3010]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F0A]/70 via-transparent to-transparent" />
      <div className="pointer-events-none absolute -left-20 top-1/3 h-[300px] w-[300px] rounded-full bg-[#C9A84C]/10 blur-[120px] sm:h-[500px] sm:w-[500px]" />

      {/* CORNER ACCENTS */}
      <div className="pointer-events-none absolute left-4 top-20 hidden h-12 w-12 border-l-2 border-t-2 border-[#C9A84C]/40 sm:block sm:left-8 sm:top-24 sm:h-16 sm:w-16" />
      <div className="pointer-events-none absolute right-4 top-20 hidden h-12 w-12 border-r-2 border-t-2 border-[#C9A84C]/40 sm:block sm:right-8 sm:top-24 sm:h-16 sm:w-16" />
      <div className="pointer-events-none absolute bottom-16 left-4 hidden h-12 w-12 border-b-2 border-l-2 border-[#C9A84C]/40 sm:block sm:left-8 sm:h-16 sm:w-16" />
      <div className="pointer-events-none absolute bottom-16 right-4 hidden h-12 w-12 border-b-2 border-r-2 border-[#C9A84C]/40 sm:block sm:right-8 sm:h-16 sm:w-16" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex flex-1 flex-col justify-center px-5 pb-6 pt-20 sm:px-10 sm:pt-24 lg:px-20">
        <div className="w-full max-w-3xl">

          {/* Eyebrow */}
          <div className="opacity-0 animate-fade-up delay-100 mb-5 inline-flex items-center gap-3 border border-[#C9A84C]/40 bg-[#C9A84C]/10 px-4 py-2.5 backdrop-blur-sm sm:mb-6">
            <span className="h-1 w-1 rounded-full bg-[#C9A84C]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.38em] text-[#E2C97E] sm:text-[11px]">
              Where Every Detail Matters
            </span>
            <span className="h-1 w-1 rounded-full bg-[#C9A84C]" />
          </div>

          {/* Heading */}
          <h1 className="opacity-0 animate-fade-up delay-200 font-serif leading-[1.06]">
            <span className="block text-[36px] font-light text-white sm:text-5xl md:text-6xl lg:text-[78px]">
              We Turn Your Dreams
            </span>
            <span className="block text-[36px] font-light text-white sm:text-5xl md:text-6xl lg:text-[78px]">
              Into{" "}
              <em className="hero-shimmer not-italic font-semibold">Unforgettable Moments.</em>
            </span>
          </h1>

          {/* Divider */}
          <div className="opacity-0 animate-fade-in delay-300 mt-5 flex items-center gap-3 sm:mt-6">
            <span className="h-px w-12 bg-gradient-to-r from-[#C9A84C] to-transparent sm:w-16" />
            <GiDiamondRing className="text-[#C9A84C] text-base sm:text-lg" />
            <span className="h-px w-12 bg-gradient-to-l from-[#C9A84C] to-transparent sm:w-16" />
          </div>

          {/* Subtext */}
          <p style={{color: "#E2C97E"}} className="opacity-0 animate-fade-up delay-400 mt-5 max-w-xl text-[13px] leading-[1.85] sm:text-[15px] sm:leading-[1.9] lg:text-[16px]">
            From breathtaking weddings to sophisticated corporate gatherings, Amyra Concepts brings your vision to life through thoughtful planning, creative concepts and exceptional event experiences.
          </p>
          <p style={{color: "#C9A84C"}} className="opacity-0 animate-fade-up delay-500 mt-3 max-w-xl text-[12px] leading-[1.8] sm:text-[13.5px] lg:text-[14px]">
            Every celebration deserves to be extraordinary. Let us create something truly memorable.
          </p>

          {/* CTA Buttons */}
          <div className="opacity-0 animate-fade-up delay-600 mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <a href="#contact" className="group inline-flex w-full items-center justify-center gap-2.5 bg-[#C9A84C] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FAF7F2] shadow-[0_8px_32px_rgba(201,168,76,0.35)] transition-all duration-300 hover:bg-[#8B6914] hover:-translate-y-0.5 sm:w-auto sm:px-9 sm:py-4">
              <FaCalendarAlt className="transition-transform duration-300 group-hover:rotate-12" />
              Plan Your Event
            </a>
            <a href="#gallery" className="group inline-flex w-full items-center justify-center gap-2.5 border border-[#FAF7F2]/40 bg-[#FAF7F2]/10 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FAF7F2] backdrop-blur-sm transition-all duration-300 hover:border-[#C9A84C] hover:bg-[#C9A84C]/15 hover:-translate-y-0.5 sm:w-auto sm:px-9 sm:py-4">
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              Explore Our Work
            </a>
          </div>

          {/* Tags */}
          <div className="opacity-0 animate-fade-in delay-700 mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-8">
            {[
              { icon: GiDiamondRing, label: "Weddings" },
              { icon: BsBuildingsFill, label: "Corporate" },
              { icon: MdCelebration, label: "Celebrations" },
            ].map(({ icon: Icon, label }, i) => (
              <span key={label} className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-white/70 sm:text-[11px]">
                {i > 0 && <span className="mr-1 text-[#C9A84C]/50">✦</span>}
                <Icon className="text-[#C9A84C] text-sm" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="relative z-10 opacity-0 animate-fade-up delay-700 border-t border-[#C9A84C]/20 bg-[#1C0E05]/65 backdrop-blur-md">
        <div className="mx-auto grid max-w-5xl grid-cols-2 divide-x divide-[#C9A84C]/15 sm:grid-cols-4">
          {[
            { number: "500+", label: "Events Delivered" },
            { number: "450+", label: "Happy Clients" },
            { number: "6+", label: "Event Categories" },
            { number: "20+", label: "Locations Served" },
          ].map((s) => (
            <div key={s.label} className="group flex flex-col items-center justify-center px-2 py-4 transition-colors duration-300 hover:bg-[#C9A84C]/10 sm:px-4 sm:py-5">
              <span className="font-serif text-xl font-semibold text-[#C9A84C] sm:text-2xl lg:text-3xl">{s.number}</span>
              <span className="mt-0.5 text-[8px] font-medium uppercase tracking-[0.22em] text-[#EDE4D8]/50 sm:mt-1 sm:text-[9px] sm:tracking-[0.3em]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Hero;
