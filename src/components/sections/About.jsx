import { FaArrowRight } from "react-icons/fa";
import { HiLightBulb } from "react-icons/hi";
import { MdStars, MdPerson, MdCheckCircle } from "react-icons/md";

const philosophy = [
  { icon: HiLightBulb, title: "Creativity", desc: "Turning imagination into meaningful experiences." },
  { icon: MdStars, title: "Excellence", desc: "Giving attention to every little detail." },
  { icon: MdPerson, title: "Personalisation", desc: "Designing events around your unique vision." },
  { icon: MdCheckCircle, title: "Execution", desc: "Delivering a seamless experience from beginning to end." },
];

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-[#FAF7F2] py-14 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C9A84C]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">

          {/* IMAGE */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-[420px] sm:max-w-[520px]">
              <div className="absolute -right-3 -top-3 h-full w-full border border-[#C9A84C]/40 sm:-right-4 sm:-top-4" />
              <div className="group relative aspect-[4/3] overflow-hidden bg-[#EDE4D8] sm:aspect-[4/5]">
                <img src="/about section image.png" alt="Amyra Concepts luxury event management" loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F08]/65 via-transparent to-[#1A0F08]/10" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-7">
                  <span className="section-label text-[#E2C97E]">The Art Of Celebration</span>
                  <h3 className="mt-2 font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
                    Every Detail.
                    <span className="block italic text-[#E2C97E]">Every Emotion.</span>
                  </h3>
                </div>
              </div>
              <div className="absolute -bottom-3 -left-3 h-10 w-10 border-b-2 border-l-2 border-[#C9A84C] sm:-bottom-4 sm:-left-4 sm:h-14 sm:w-14" />
              <div className="absolute -bottom-6 right-3 flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-[#C9A84C]/60 bg-[#FAF7F2] shadow-xl sm:-bottom-8 sm:-right-6 sm:h-24 sm:w-24">
                <img src="/Amyra brand logo.png" alt="Amyra Concepts" className="h-7 w-7 object-contain sm:h-10 sm:w-10" onError={(e) => { e.target.outerHTML = '<span class="font-serif text-xl text-[#C9A84C]">A</span>'; }} />
                <span className="mt-0.5 text-[6px] font-semibold uppercase tracking-[0.15em] text-[#6B4C35] sm:mt-1 sm:text-[7px]">Amyra Concepts</span>
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div className="order-2 mt-8 lg:order-1 lg:mt-0">
            <div className="mb-4 flex items-center gap-3 sm:mb-6">
              <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
              <span className="section-label">About Amyra Concepts</span>
            </div>

            <h2 className="font-serif text-4xl font-bold leading-[1.08] text-[#120A04] sm:text-5xl lg:text-[58px]">
              We Create More Than Events.
              <span className="block italic text-[#C9A84C]">We Create Memories.</span>
            </h2>

            <div className="mt-5 space-y-4 sm:mt-7">
              <p className="text-[16px] leading-[1.9] text-[#2C1A0E]">
                At <span className="font-semibold text-[#120A04]">Amyra Concepts</span>, we believe every celebration tells a unique story. Our passion lies in transforming ideas into beautifully designed experiences that reflect your personality, vision and aspirations.
              </p>
              <p className="text-[16px] leading-[1.9] text-[#2C1A0E]">
                From the first conversation to the final detail, we focus on bringing creativity, precision and thoughtful planning together.
              </p>
              <p className="hidden text-[16px] leading-[1.9] text-[#2C1A0E] sm:block">
                Whether it is an intimate celebration, a grand wedding or a professional corporate gathering, we approach every project with the same commitment to quality and excellence.
              </p>
            </div>

            {/* Philosophy */}
            <div className="mt-7 sm:mt-9">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-[#C9A84C]">Our Philosophy</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                {philosophy.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="group flex items-start gap-3 border border-[#EDE4D8] bg-[#F5EFE6] p-3.5 transition-all duration-300 hover:border-[#C9A84C]/40 hover:bg-white sm:p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C9A84C]/10 transition-all duration-300 group-hover:bg-[#C9A84C]">
                      <Icon className="text-base text-[#C9A84C] transition-all duration-300 group-hover:text-white" />
                    </div>
                    <div>
                      <h4 className="font-serif text-[17px] font-semibold text-[#120A04]">{title}</h4>
                      <p className="mt-0.5 text-[12.5px] leading-[1.7] text-[#5C3D28]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a href="#contact" className="group mt-7 inline-flex items-center gap-3 bg-[#C9A84C] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_4px_20px_rgba(201,168,76,0.3)] transition-all duration-300 hover:bg-[#8B6914] hover:shadow-[0_8px_30px_rgba(201,168,76,0.4)] hover:-translate-y-0.5 sm:mt-9">
              Discover Our Story
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
