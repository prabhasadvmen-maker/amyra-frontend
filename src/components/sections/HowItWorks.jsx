import { FaArrowRight } from "react-icons/fa";
import { MdSearch, MdDesignServices, MdCelebration } from "react-icons/md";

const steps = [
  {
    number: "01", icon: MdSearch, title: "Discover Your Vision", label: "We Listen",
    desc: "We begin by understanding your ideas, preferences, event requirements and expectations. Every detail matters from the very first conversation.",
  },
  {
    number: "02", icon: MdDesignServices, title: "Design & Plan", label: "We Create",
    desc: "Our team develops a creative concept, event plan and detailed execution strategy around your vision — tailored entirely to you.",
  },
  {
    number: "03", icon: MdCelebration, title: "Create the Experience", label: "We Deliver",
    desc: "From coordination to final execution, we bring everything together to create an experience worth remembering. You simply enjoy the moment.",
  },
];

const HowItWorks = () => {
  return (
    <section id="process" className="relative overflow-hidden bg-[#FAF7F2] py-14 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#C9A84C]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#C9A84C]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 text-center sm:mb-20">
          <span className="section-label">Our Approach</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#120A04] sm:text-5xl lg:text-[58px]">
            From Your Vision to a <span className="italic text-[#C9A84C]">Beautiful Reality.</span>
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3 sm:mt-5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C9A84C]" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[1.85] text-[#2C1A0E] sm:mt-5">
            A seamless event begins with a thoughtful process. We make every step simple, organised and creative.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-8 sm:gap-12 md:grid-cols-3 md:gap-8">
          <div className="absolute left-[16.66%] right-[16.66%] top-[43px] hidden h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent md:block" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="group relative flex flex-col items-center text-center">
                <div className="relative z-10 mb-6 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-[#C9A84C]/30 bg-white shadow-[0_4px_20px_rgba(201,168,76,0.15)] transition-all duration-500 group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:shadow-[0_8px_30px_rgba(201,168,76,0.35)] sm:mb-9 sm:h-[86px] sm:w-[86px]">
                  <Icon className="text-2xl text-[#C9A84C] transition-all duration-500 group-hover:text-white group-hover:scale-125 sm:text-3xl" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#C9A84C] text-[9px] font-bold text-white shadow-sm sm:-right-2 sm:-top-2 sm:h-8 sm:w-8 sm:text-[10px]">{step.number}</span>
                </div>

                <div className="w-full border border-[#EDE4D8] bg-white px-5 py-7 shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:border-[#C9A84C]/30 group-hover:shadow-[0_20px_60px_rgba(201,168,76,0.12)] sm:px-7 sm:py-9">
                  <span className="mb-2 inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-[#C9A84C] sm:mb-3">{step.label}</span>
                  <h3 className="mb-3 font-serif text-3xl font-bold text-[#120A04] transition-colors duration-300 group-hover:text-[#8B6914] sm:mb-4 sm:text-[34px]">{step.title}</h3>
                  <div className="mx-auto mb-3 h-px w-10 bg-[#C9A84C]/40 sm:mb-4" />
                  <p className="text-[14.5px] leading-[1.85] text-[#3A2210] sm:text-[15.5px]">{step.desc}</p>
                </div>

                {i < steps.length - 1 && (
                  <div className="mt-6 h-6 w-px bg-gradient-to-b from-[#C9A84C] to-transparent md:hidden sm:mt-8 sm:h-8" />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center sm:mt-16">
          <p className="font-serif text-xl italic text-[#3A2210] sm:text-2xl lg:text-[28px]">"Your dream event, our passion to create."</p>
          <a href="#contact" className="group mt-6 inline-flex items-center gap-3 border-2 border-[#C9A84C] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A84C] transition-all duration-300 hover:bg-[#C9A84C] hover:text-white hover:-translate-y-0.5 sm:mt-8 sm:px-9">
            Let's Start Planning <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
