import { MdCelebration } from "react-icons/md";
import { FaHeart, FaMapMarkerAlt } from "react-icons/fa";
import { GiStarMedal } from "react-icons/gi";

const stats = [
  { label: "Events Successfully Delivered", desc: "Beautiful celebrations brought to life", icon: MdCelebration },
  { label: "Happy Clients", desc: "Relationships built on trust", icon: FaHeart },
  { label: "Event Categories", desc: "Weddings, corporate, private & more", icon: GiStarMedal },
  { label: "Locations Served", desc: "Creating memories across India", icon: FaMapMarkerAlt },
];

const Stats = () => {
  return (
    <section className="relative overflow-hidden bg-[#F5EFE6] py-16 sm:py-20 lg:py-28">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#C9A84C]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C9A84C]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 text-center sm:mb-16">
          <span className="section-label">Our Journey</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#120A04] sm:mt-4 sm:text-5xl lg:text-[54px]">
            Creating Experiences <span className="italic text-[#C9A84C]">That Matter</span>
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C9A84C]" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.9] text-[#2C1A0E] sm:mt-5">
            Every event is an opportunity to create something meaningful. Our approach combines creativity, attention to detail and thoughtful execution.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="group relative flex flex-col items-center border border-[#EDE4D8] bg-[#FAF7F2] p-6 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A84C]/50 hover:shadow-[0_12px_40px_rgba(201,168,76,0.12)] sm:p-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 text-[#C9A84C] transition-all duration-500 group-hover:bg-[#C9A84C] group-hover:text-white group-hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]">
                  <Icon className="text-xl transition-transform duration-500 group-hover:scale-125" />
                </div>
                <p className="font-serif text-[13px] font-bold uppercase tracking-[0.12em] text-[#120A04] sm:text-[14px]">{s.label}</p>
                <p className="mt-2 text-[12px] leading-relaxed text-[#5C3D28] sm:text-[13px]">{s.desc}</p>
                {i < 3 && <div className="absolute -right-0 top-1/2 hidden h-14 w-px -translate-y-1/2 bg-[#C9A84C]/20 md:block" />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
