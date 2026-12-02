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
    <section className="relative overflow-hidden bg-[#F5EFE6] py-12 sm:py-16 lg:py-20">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 text-center sm:mb-14">
          <span className="section-label">Our Journey</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#120A04] sm:mt-4 sm:text-5xl lg:text-[54px]">
            Creating Experiences <span className="italic text-[#C9A84C]">That Matter</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-[1.9] text-[#2C1A0E] sm:mt-5">
            Every event is an opportunity to create something meaningful. Our approach combines creativity, attention to detail and thoughtful execution.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:gap-y-10 md:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="group relative flex flex-col items-center px-2 text-center sm:px-4">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A84C]/40 bg-[#FAF7F2] text-[#C9A84C] shadow-sm transition-all duration-500 group-hover:bg-[#C9A84C] group-hover:text-[#FAF7F2] sm:mb-5 sm:h-14 sm:w-14">
                  <Icon className="text-lg transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12 sm:text-xl" />
                </div>
                <p className="mt-1 font-serif text-[13px] font-bold uppercase tracking-[0.12em] text-[#2C1A0E] sm:text-[14px] sm:tracking-[0.15em]">{s.label}</p>
                <p className="mt-1.5 text-[12px] text-[#5C3D28] sm:text-[13px]">{s.desc}</p>
                {i < 3 && <div className="absolute -right-0 top-1/2 hidden h-14 w-px -translate-y-1/2 bg-[#C9A84C]/25 md:block" />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
