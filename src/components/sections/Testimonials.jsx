import { useEffect, useState } from "react";
import { FaStar, FaChevronLeft, FaChevronRight, FaArrowRight } from "react-icons/fa";
import { RiDoubleQuotesL } from "react-icons/ri";

const testimonials = [
  { id: 1, name: "Priya Sharma", role: "Wedding Celebration", location: "Lucknow, India", initials: "PS", rating: 5, quote: "Amyra Concepts made our wedding absolutely magical. Every detail was beautifully planned, and the decoration was beyond our expectations. Our special day became a memory we will cherish forever." },
  { id: 2, name: "Rahul Mehta", role: "Corporate Event", location: "Delhi, India", initials: "RM", rating: 5, quote: "Professional, creative, and incredibly organised. The team understood our vision perfectly and delivered an outstanding corporate event. Everything was managed smoothly from beginning to end." },
  { id: 3, name: "Sneha Verma", role: "Birthday Celebration", location: "Noida, India", initials: "SV", rating: 5, quote: "The birthday setup was stunning! The team took care of everything and made the celebration truly special. I would definitely recommend Amyra Concepts to anyone planning an occasion." },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((c) => (c + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#FAF7F2] py-14 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-[#C9A84C]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 text-center sm:mb-14">
          <span className="section-label">Client Experiences</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#120A04] sm:mt-4 sm:text-5xl lg:text-[58px]">
            Beautiful Moments. <span className="italic text-[#C9A84C]">Meaningful Experiences.</span>
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2 sm:mt-5">
            <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C9A84C]" />
            <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.9] text-[#2C1A0E] sm:mt-5">
            The most meaningful measure of an event is how it makes people feel. We value every relationship and every experience we create.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div key={t.id} className="relative border border-[#EDE4D8] bg-[#F5EFE6] px-5 py-8 text-center shadow-[0_10px_50px_rgba(201,168,76,0.08)] sm:px-10 sm:py-12 lg:px-12 lg:py-16">
            <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

            <div className="mb-4 flex justify-center sm:mb-5">
              <RiDoubleQuotesL className="text-5xl text-[#C9A84C]/30 sm:text-7xl" />
            </div>

            <div className="mb-4 flex justify-center gap-1 sm:mb-6 sm:gap-1.5">
              {Array.from({ length: t.rating }).map((_, i) => (
                <FaStar key={i} className="text-base text-[#C9A84C] sm:text-xl" />
              ))}
            </div>

            <p className="mx-auto max-w-3xl font-serif text-[18px] italic leading-[1.9] text-[#120A04] sm:text-xl sm:leading-[2] lg:text-[22px]">
              "{t.quote}"
            </p>

            <div className="mx-auto my-6 h-px w-10 bg-[#C9A84C]/50 sm:my-8 sm:w-14" />

            <div className="flex flex-col items-center">
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C9A84C] bg-[#C9A84C]/10 font-serif text-base text-[#8B6914] sm:mb-3 sm:h-14 sm:w-14 sm:text-lg">
                {t.initials}
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#120A04] sm:text-2xl">{t.name}</h3>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9A84C] sm:mt-1.5 sm:text-xs sm:tracking-[0.2em]">{t.role}</p>
              <p className="mt-0.5 text-[10px] text-[#7A6050] sm:mt-1 sm:text-xs">{t.location}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4 sm:mt-8 sm:gap-6">
            <button type="button" onClick={() => setActive((c) => (c - 1 + testimonials.length) % testimonials.length)} aria-label="Previous"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EDE4D8] text-[#2C1A0E] transition hover:border-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#FAF7F2] sm:h-10 sm:w-10">
              <FaChevronLeft className="text-xs sm:text-sm" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button key={i} type="button" onClick={() => setActive(i)} aria-label={`Testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${active === i ? "w-6 bg-[#C9A84C] sm:w-8" : "w-1.5 bg-[#EDE4D8] hover:bg-[#C9A84C] sm:w-2"}`} />
              ))}
            </div>
            <button type="button" onClick={() => setActive((c) => (c + 1) % testimonials.length)} aria-label="Next"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EDE4D8] text-[#2C1A0E] transition hover:border-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#FAF7F2] sm:h-10 sm:w-10">
              <FaChevronRight className="text-xs sm:text-sm" />
            </button>
          </div>

          <p className="mt-3 text-center text-[9px] uppercase tracking-[0.25em] text-[#7A6050] sm:mt-4 sm:text-[10px]">
            {String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </p>
        </div>

        <div className="mt-10 text-center sm:mt-14">
          <p className="font-serif text-xl italic text-[#2C1A0E] sm:text-2xl lg:text-[28px]">"Your happiness is our greatest success."</p>
          <a href="#contact" className="group mt-5 inline-flex items-center gap-3 border border-[#C9A84C] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A84C] transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#FAF7F2] sm:mt-7 sm:px-9">
            Share Your Experience <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
