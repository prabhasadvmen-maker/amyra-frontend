import { GiDiamondRing, GiPartyPopper } from "react-icons/gi";
import { BsBuildingsFill } from "react-icons/bs";
import { FaPlane, FaArrowRight } from "react-icons/fa";
import { MdCelebration, MdDesignServices, MdEventNote } from "react-icons/md";

const services = [
  {
    number: "01", icon: GiDiamondRing, title: "Luxury Wedding Planning",
    desc: "From elegant ceremonies to grand wedding celebrations, we help bring your dream wedding to life with thoughtful planning and beautiful details.",
    features: ["Venue Selection", "Theme & Decoration", "Complete Coordination"],
  },
  {
    number: "02", icon: BsBuildingsFill, title: "Corporate Events",
    desc: "Professional experiences for conferences, business meetings, product launches, award ceremonies and corporate celebrations.",
    features: ["Conferences & Summits", "Product Launches", "Award Ceremonies"],
  },
  {
    number: "03", icon: MdCelebration, title: "Private Celebrations",
    desc: "Birthdays, anniversaries, engagements and special occasions designed to make your important moments unforgettable.",
    features: ["Birthday Parties", "Anniversaries", "Engagement Celebrations"],
  },
  {
    number: "04", icon: FaPlane, title: "Destination Weddings",
    desc: "Beautifully planned celebrations at extraordinary destinations, with careful attention to every detail.",
    features: ["Destination Planning", "Venue Arrangements", "Guest Management"],
  },
  {
    number: "05", icon: MdDesignServices, title: "Event Design & Decoration",
    desc: "Creative concepts, stunning stage designs, floral installations, lighting and elegant event styling.",
    features: ["Stage & Floral Design", "Lighting Concepts", "Event Styling"],
  },
  {
    number: "06", icon: MdEventNote, title: "Event Production & Management",
    desc: "Complete event coordination, vendor management, logistics and on-ground execution for a smooth experience.",
    features: ["Full Coordination", "Vendor Management", "On-Ground Execution"],
  },
];

const Services = () => {
  return (
    <section id="services" className="relative overflow-hidden bg-[#F5EFE6] py-14 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C9A84C]/[0.08] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#C9A84C]/[0.08] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 text-center sm:mb-16">
          <span className="section-label">What We Do</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#120A04] sm:text-5xl lg:text-[58px]">
            Experiences Designed <span className="italic text-[#C9A84C]">Around You.</span>
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3 sm:mt-5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C9A84C]" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[1.85] text-[#2C1A0E] sm:mt-5">
            Every occasion deserves its own identity. We create personalised event experiences that combine beautiful design, thoughtful planning and seamless coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.number} className="group relative overflow-hidden border border-[#EDE4D8] bg-[#FAF7F2] p-5 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#C9A84C]/60 hover:shadow-[0_20px_60px_rgba(201,168,76,0.18)] sm:p-7">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/0 to-[#C9A84C]/0 transition-all duration-500 group-hover:from-[#C9A84C]/[0.03] group-hover:to-[#8B6914]/[0.05]" />
                <span className="absolute right-4 top-4 font-serif text-6xl font-bold text-[#C9A84C]/[0.06] transition-colors duration-500 group-hover:text-[#C9A84C]/[0.12] sm:right-6 sm:top-6">{s.number}</span>

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#C9A84C]/10 transition-all duration-500 group-hover:bg-[#C9A84C] sm:mb-6 sm:h-14 sm:w-14">
                  <Icon className="text-xl text-[#C9A84C] transition-all duration-500 group-hover:text-white group-hover:scale-125 sm:text-2xl" />
                </div>

                <h3 className="mb-2 font-serif text-2xl font-bold text-[#120A04] transition-colors duration-300 group-hover:text-[#8B6914] sm:mb-3 sm:text-[26px]">{s.title}</h3>
                <p className="text-[14.5px] leading-[1.85] text-[#3A2210] sm:text-[15px]">{s.desc}</p>
                <div className="my-4 h-px w-full bg-[#EDE4D8] transition-colors duration-500 group-hover:bg-[#C9A84C]/30 sm:my-5" />

                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-[13px] font-medium text-[#2C1A0E] sm:text-[14px]">
                      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C9A84C]" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="group/link mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C9A84C] transition-all duration-300 hover:gap-3 sm:mt-7 sm:text-xs">
                  Enquire Now <FaArrowRight className="transition-transform duration-300 group-hover/link:translate-x-1" />
                </a>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#C9A84C] to-[#E2C97E] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        <div className="mt-10 border border-[#C9A84C]/25 bg-white px-5 py-8 text-center shadow-sm sm:mt-14 sm:px-10 sm:py-10">
          <h3 className="font-serif text-2xl font-bold text-[#120A04] sm:text-3xl lg:text-[34px]">Have Something Special in Mind?</h3>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-[1.85] text-[#3A2210] sm:text-[16px]">Tell us about your dream event. Our team will help you create an experience that is uniquely yours.</p>
          <a href="#contact" className="mt-6 inline-flex items-center gap-3 bg-[#C9A84C] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_4px_20px_rgba(201,168,76,0.3)] transition-all duration-300 hover:bg-[#8B6914] hover:-translate-y-0.5 sm:mt-7 sm:px-9">
            Explore All Services <FaArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
