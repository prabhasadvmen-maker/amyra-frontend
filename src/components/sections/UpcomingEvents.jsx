import { FaMapMarkerAlt, FaClock, FaArrowRight } from "react-icons/fa";
import { GiDiamondRing } from "react-icons/gi";
import { BsBuildingsFill } from "react-icons/bs";
import { MdCelebration } from "react-icons/md";

const categoryIcons = {
  Wedding: GiDiamondRing,
  Corporate: BsBuildingsFill,
  Celebration: MdCelebration,
};

const events = [
  { id: 1, day: "20", month: "DEC", year: "2026", title: "The Royal Wedding Experience", category: "Wedding", venue: "The Grand Palace, Lucknow", time: "6:00 PM onwards", desc: "Experience a beautiful evening celebrating timeless wedding traditions, luxury decor, and unforgettable moments.", image: "/Upcoming Events/Sunset Seaside Wedding Stroll.png", status: "Upcoming" },
  { id: 2, day: "27", month: "DEC", year: "2026", title: "Grand Corporate Gala", category: "Corporate", venue: "Luxury Convention Centre, Delhi", time: "7:00 PM onwards", desc: "An elegant corporate gathering featuring premium hospitality, sophisticated arrangements, and memorable networking.", image: "/Upcoming Events/Annual Corporate Summit 2026.png", status: "Upcoming" },
  { id: 3, day: "10", month: "JAN", year: "2027", title: "The Celebration Carnival", category: "Celebration", venue: "The Celebration Garden, Noida", time: "5:00 PM onwards", desc: "A spectacular celebration filled with creative experiences, beautiful decorations, entertainment, and joy.", image: "/Upcoming Events/Champagne Toast Amid Golden Confetti.png", status: "Coming Soon" },
];

const UpcomingEvents = () => {
  const enquire = (ev) => {
    const msg = `Hello Amyra Concepts!\n\nI am interested in "${ev.title}" on ${ev.day} ${ev.month} ${ev.year} at ${ev.venue}. Please share more details.`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="upcoming-events" className="relative overflow-hidden bg-[#F5EFE6] py-14 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C9A84C]/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#C9A84C]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 text-center sm:mb-16">
          <span className="section-label">Save The Date</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#120A04] sm:mt-4 sm:text-5xl lg:text-[58px]">
            Upcoming Events <span className="italic text-[#C9A84C]">&amp; Experiences.</span>
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2 sm:mt-5">
            <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C9A84C]" />
            <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[1.85] text-[#2C1A0E] sm:mt-5">
            Discover exciting celebrations, special occasions and event experiences. Explore what's coming next and be part of unforgettable moments.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {events.map((ev) => {
            const CatIcon = categoryIcons[ev.category] || MdCelebration;
            return (
              <article key={ev.id} className="group overflow-hidden border border-[#EDE4D8] bg-[#FAF7F2] transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A84C]/40 hover:shadow-[0_20px_50px_rgba(201,168,76,0.10)] lg:hover:-translate-y-2">
                <div className="relative h-48 overflow-hidden sm:h-56 lg:h-60">
                  <img src={ev.image} alt={ev.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F0A]/70 via-transparent to-[#3B1F0A]/10" />

                  <span className="absolute right-3 top-3 flex items-center gap-1.5 border border-[#C9A84C]/60 bg-[#FAF7F2]/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8B6914] backdrop-blur-sm sm:right-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[10px]">
                    <CatIcon className="text-[10px] text-[#C9A84C] sm:text-xs" />
                    {ev.category}
                  </span>

                  <div className="absolute bottom-3 left-3 flex h-[58px] w-[52px] flex-col items-center justify-center border border-[#C9A84C] bg-[#FAF7F2]/90 backdrop-blur-sm sm:bottom-4 sm:left-4 sm:h-[70px] sm:w-[62px]">
                    <span className="font-serif text-xl leading-none text-[#8B6914] sm:text-2xl">{ev.day}</span>
                    <span className="mt-0.5 text-[8px] font-bold tracking-[0.18em] text-[#2C1A0E] sm:mt-1 sm:text-[9px]">{ev.month}</span>
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  <div className="mb-2 flex items-center justify-between sm:mb-3">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#C9A84C] sm:text-[10px] sm:tracking-[0.2em]">{ev.status}</span>
                    <span className="text-[10px] text-[#5C3D28] sm:text-xs">{ev.year}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#120A04] transition-colors duration-300 group-hover:text-[#8B6914] sm:text-2xl">{ev.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.8] text-[#3A2210] sm:mt-2.5 sm:text-[14.5px]">{ev.desc}</p>

                  <div className="mt-4 space-y-2 border-t border-[#EDE4D8] pt-3 sm:mt-5 sm:space-y-2.5 sm:pt-4">
                    <div className="flex items-start gap-2 text-[12px] text-[#2C1A0E] sm:gap-2.5 sm:text-[13px]">
                      <FaMapMarkerAlt className="mt-0.5 shrink-0 text-[#C9A84C]" />
                      <span>{ev.venue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[12px] text-[#2C1A0E] sm:gap-2.5 sm:text-[13px]">
                      <FaClock className="shrink-0 text-[#C9A84C]" />
                      <span>{ev.time}</span>
                    </div>
                  </div>

                  <button type="button" onClick={() => enquire(ev)} className="group/btn mt-4 flex w-full items-center justify-center gap-2 border border-[#C9A84C] px-4 py-3 text-[11px] font-bold uppercase tracking-[0.15em] text-[#C9A84C] transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#FAF7F2] sm:mt-6 sm:px-5 sm:py-3.5 sm:text-xs sm:tracking-[0.18em]">
                    Enquire About This Event <FaArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center sm:mt-14">
          <p className="font-serif text-xl italic text-[#2C1A0E] sm:text-2xl lg:text-[28px]">"Every celebration begins with a beautiful idea."</p>
          <a href="#contact" className="group mt-5 inline-flex items-center gap-3 bg-[#C9A84C] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#8B6914] sm:mt-7 sm:px-9">
            Plan Your Own Event <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;
