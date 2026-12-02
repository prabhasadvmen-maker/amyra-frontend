import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaTimes, FaExternalLinkAlt } from "react-icons/fa";

const images = [
  { id: 1, title: "Luxury Wedding", category: "Wedding Inspiration", image: "/Luxury Wedding Decoration.png", large: true },
  { id: 2, title: "Elegant Reception", category: "Wedding Inspiration", image: "/Luxury Wedding image.png", large: false },
  { id: 3, title: "Premium Wedding Stage", category: "Wedding Inspiration", image: "/Premium Wedding Stage.png", large: false },
  { id: 4, title: "Grand Celebration", category: "Wedding Inspiration", image: "/Grand Outdoor Wedding.png", large: true },
  { id: 5, title: "Dream Wedding Setup", category: "Wedding Inspiration", image: "/Floral Wedding Entrance.png", large: false },
  { id: 6, title: "Beautiful Decorations", category: "Wedding Inspiration", image: "/Elegant Reception image.png", large: false },
];

const Gallery = () => {
  const [selected, setSelected] = useState(null);
  const idx = images.findIndex((i) => i.id === selected?.id);

  const next = () => setSelected(images[(idx + 1) % images.length]);
  const prev = () => setSelected(images[(idx - 1 + images.length) % images.length]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [selected, idx]);

  return (
    <section id="gallery" className="relative overflow-hidden bg-[#F5EFE6] py-14 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#C9A84C]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 text-center sm:mb-14">
          <span className="section-label">Our Portfolio</span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-[#120A04] sm:mt-4 sm:text-5xl lg:text-[58px]">
            Moments Worth <span className="italic text-[#C9A84C]">Remembering.</span>
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2 sm:mt-5">
            <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C9A84C]" />
            <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[1.85] text-[#2C1A0E] sm:mt-5">
            Every celebration tells a story. Explore beautiful event inspirations, creative concepts and extraordinary experiences that showcase the art of thoughtful event design.
          </p>
          <p className="mt-2 text-[12px] italic text-[#8A6A52]">Images shown are event inspirations and concept references.</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {images.map((item) => (
            <button key={item.id} type="button" onClick={() => setSelected(item)} aria-label={`View ${item.title}`}
              className={`group relative overflow-hidden border border-[#EDE4D8] bg-[#EDE4D8] text-left ${item.large ? "sm:col-span-2" : ""}`}
              style={{ height: item.large ? "220px" : "200px" }}
            >
              <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3B1F0A]/30 via-transparent to-transparent opacity-50 transition duration-500 group-hover:opacity-70" />
              <div className="absolute inset-2 border border-[#C9A84C]/0 transition duration-500 group-hover:border-[#C9A84C]/60 sm:inset-3" />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C9A84C] sm:text-[10px] sm:tracking-[0.25em]">{item.category}</span>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-base font-bold text-[#E2C97E] sm:text-xl lg:text-2xl">{item.title}</h3>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C9A84C]/60 text-[#C9A84C] opacity-0 transition duration-300 group-hover:opacity-100 sm:h-9 sm:w-9">
                    <FaExternalLinkAlt className="text-[10px] sm:text-xs" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center sm:mt-12">
          <a href="#contact" className="inline-flex items-center gap-3 border border-[#C9A84C] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A84C] transition duration-300 hover:bg-[#C9A84C] hover:text-[#FAF7F2] sm:px-9">
            View Our Portfolio <FaArrowRight />
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#3B1F0A]/95 p-3 backdrop-blur-md sm:p-4" onClick={() => setSelected(null)} role="dialog" aria-modal="true">
          <button type="button" onClick={() => setSelected(null)} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF7F2]/20 text-[#FAF7F2] transition hover:border-[#C9A84C] hover:text-[#C9A84C] sm:right-6 sm:top-6 sm:h-10 sm:w-10">
            <FaTimes className="text-base sm:text-lg" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="absolute left-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF7F2]/20 text-[#FAF7F2] transition hover:border-[#C9A84C] hover:text-[#C9A84C] sm:left-8 sm:h-10 sm:w-10">
            <FaArrowLeft className="text-sm" />
          </button>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img src={selected.image} alt={selected.title} className="mx-auto max-h-[65vh] max-w-full object-contain sm:max-h-[72vh]" />
            <div className="mt-3 text-center sm:mt-4">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C9A84C] sm:text-xs">{selected.category}</p>
              <h3 className="mt-1 font-serif text-xl text-[#FAF7F2] sm:text-2xl">{selected.title}</h3>
              <p className="mt-1 text-[10px] text-[#C9A84C]/70 sm:text-xs">{idx + 1} / {images.length}</p>
            </div>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="absolute right-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF7F2]/20 text-[#FAF7F2] transition hover:border-[#C9A84C] hover:text-[#C9A84C] sm:right-8 sm:h-10 sm:w-10">
            <FaArrowRight className="text-sm" />
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
