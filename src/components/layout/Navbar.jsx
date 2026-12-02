import { useEffect, useRef, useState } from "react";
import { GiDiamondRing, GiPartyPopper } from "react-icons/gi";
import { BsBuildingsFill } from "react-icons/bs";
import { FaBirthdayCake, FaPlane, FaCamera, FaCalendarAlt, FaChevronDown } from "react-icons/fa";
import { MdCelebration } from "react-icons/md";

const serviceIcons = {
  "Wedding Planning": GiDiamondRing,
  "Corporate Events": BsBuildingsFill,
  "Birthday Parties": FaBirthdayCake,
  "Social Events": GiPartyPopper,
  "Destination Events": FaPlane,
  "Photography & Films": FaCamera,
};

const serviceItems = [
  { name: "Luxury Wedding Planning", href: "#services" },
  { name: "Corporate Events", href: "#services" },
  { name: "Private Celebrations", href: "#services" },
  { name: "Destination Weddings", href: "#services" },
  { name: "Event Design & Decoration", href: "#services" },
  { name: "Event Production & Management", href: "#services" },
];

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services", hasDropdown: true },
  { name: "Process", href: "#process" },
  { name: "Portfolio", href: "#gallery" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const hoverTimeout = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = () => {
    clearTimeout(hoverTimeout.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => setServicesOpen(false), 120);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const close = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF7F2] shadow-[0_4px_24px_rgba(139,105,20,0.13)] border-b border-[#C9A84C]/30"
          : "bg-[#FAF7F2] border-b border-[#C9A84C]/20"
      }`}
    >
      <nav className="mx-auto flex h-[64px] max-w-7xl items-center justify-between px-4 sm:h-[76px] sm:px-8 lg:px-12">

        {/* ── LOGO ── */}
        <a
          href="#home"
          onClick={close}
          className="group flex items-center gap-3"
          aria-label="Amyra Events Home"
        >
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#C9A84C]/60 bg-[#F5EFE6] shadow-sm transition-all duration-300 group-hover:border-[#C9A84C] group-hover:shadow-[0_0_16px_rgba(201,168,76,0.35)] sm:h-[52px] sm:w-[52px]">
            <img src="/Amyra brand logo.png" alt="Amyra Events" className="h-[34px] w-[34px] object-contain sm:h-[42px] sm:w-[42px]" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[22px] font-semibold tracking-[0.06em] text-[#8B6914] transition-colors duration-300 group-hover:text-[#C9A84C] sm:text-[28px]">
              Amyra
            </span>
            <span className="mt-[2px] text-[8px] font-semibold uppercase tracking-[0.4em] text-[#A08060] sm:mt-[3px] sm:text-[9px] sm:tracking-[0.45em]">
              Concepts
            </span>
          </div>
        </a>

        {/* ── DESKTOP LINKS ── */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.href} className="relative" ref={dropdownRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <a
                  href={link.href}
                  onClick={close}
                  className="group relative flex items-center gap-1.5 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5C3D2E] transition-colors duration-300 hover:text-[#C9A84C]"
                >
                  {link.name}
                  <FaChevronDown className={`text-[10px] transition-transform duration-300 ${servicesOpen ? "rotate-180 text-[#C9A84C]" : ""}`} />
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#C9A84C] transition-all duration-300 group-hover:w-full" />
                </a>

                {/* Dropdown Panel */}
                <div
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className={`absolute left-1/2 top-full z-50 mt-3 w-64 -translate-x-1/2 border border-[#EDE4D8] bg-[#FAF7F2] shadow-[0_16px_48px_rgba(139,105,20,0.14)] transition-all duration-300 ${
                    servicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  {/* Gold top line */}
                  <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
                  <div className="p-2">
                    {serviceItems.map((s) => {
                      const SIcon = serviceIcons[s.name];
                      return (
                        <a key={s.name} href={s.href} onClick={close} className="group flex items-center gap-3 px-4 py-3 text-[11.5px] font-medium text-[#5C3D2E] transition-all duration-200 hover:bg-[#F5EFE6] hover:text-[#C9A84C]">
                          {SIcon && <SIcon className="text-base text-[#C9A84C] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />}
                          {s.name}
                          <span className="ml-auto text-[#C9A84C] opacity-0 transition-opacity duration-200 group-hover:opacity-100">→</span>
                        </a>
                      );
                    })}
                  </div>
                  <div className="border-t border-[#EDE4D8] px-4 py-3">
                    <a
                      href="#contact"
                      onClick={close}
                      className="flex items-center justify-center gap-2 bg-[#C9A84C] py-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#8B6914]"
                    >
                      Book An Event →
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5C3D2E] transition-colors duration-300 hover:text-[#C9A84C]"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#C9A84C] transition-all duration-300 group-hover:w-full" />
              </a>
            )
          )}
        </div>

        {/* ── DESKTOP CTA ── */}
        <a href="#contact" className="hidden lg:inline-flex items-center gap-2 bg-[#C9A84C] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#8B6914] hover:shadow-lg hover:shadow-[#C9A84C]/30">
          <FaCalendarAlt className="transition-transform duration-300 hover:rotate-12" />
          Book Event
        </a>

        {/* ── MOBILE HAMBURGER ── */}
        <button
          type="button"
          onClick={() => setMenuOpen((p) => !p)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center border border-[#C9A84C]/50 text-[#8B6914] transition-all duration-300 hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen
              ? <path d="M18 6 6 18M6 6l12 12" />
              : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div
        className={`overflow-hidden border-b border-[#C9A84C]/20 bg-[#FAF7F2] transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-lg px-4 pb-6 pt-2 sm:px-6 sm:pb-8">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.href}>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((p) => !p)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="flex w-full items-center justify-between border-b border-[#EDE4D8] py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#5C3D2E] transition-all duration-200 hover:text-[#C9A84C]"
                >
                  {link.name}
                  <FaChevronDown className={`text-[#C9A84C] transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                {/* Mobile Dropdown */}
                <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? "max-h-96" : "max-h-0"}`}>
                  <div className="border-b border-[#EDE4D8] bg-[#F5EFE6] py-2">
                    {serviceItems.map((s) => {
                      const SIcon = serviceIcons[s.name];
                      return (
                        <a key={s.name} href={s.href} onClick={close} tabIndex={menuOpen && mobileServicesOpen ? 0 : -1} className="flex items-center gap-3 px-5 py-3 text-[12px] font-medium text-[#5C3D2E] transition-colors hover:text-[#C9A84C]">
                          {SIcon && <SIcon className="text-sm text-[#C9A84C]" />}
                          {s.name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <a key={link.href} href={link.href} onClick={close} tabIndex={menuOpen ? 0 : -1} className="flex items-center justify-between border-b border-[#EDE4D8] py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#5C3D2E] transition-all duration-200 hover:pl-2 hover:text-[#C9A84C]">
                {link.name}
                <FaChevronDown className="-rotate-90 text-[#C9A84C]" />
              </a>
            )
          )}
          <a
            href="#contact"
            onClick={close}
            tabIndex={menuOpen ? 0 : -1}
            className="mt-6 flex w-full items-center justify-center gap-2 bg-[#C9A84C] py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#8B6914]"
          >
            Book Your Event →
          </a>
          <p className="mt-5 text-center text-[9px] uppercase tracking-[0.35em] text-[#A08060]">
            Crafting Extraordinary Experiences
          </p>
        </div>
      </div>
    </header>
  );
}
