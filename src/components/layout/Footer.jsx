const footerLinks = {
  Explore: [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Our Process", href: "#process" },
    { name: "Portfolio", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ],
  Services: [
    { name: "Wedding Planning", href: "#services" },
    { name: "Corporate Events", href: "#services" },
    { name: "Private Celebrations", href: "#services" },
    { name: "Destination Weddings", href: "#services" },
    { name: "Event Decoration", href: "#services" },
  ],
};

const socials = [
  { name: "Instagram", href: "https://instagram.com/", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg> },
  { name: "Facebook", href: "https://facebook.com/", icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.1H7.6V13h2.7v8h3.2Z" /></svg> },
  { name: "LinkedIn", href: "https://linkedin.com/", icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zm6.5 0h3.8v2.1h.05c.53-1 1.82-2.1 3.75-2.1 4.01 0 4.75 2.64 4.75 6.07V24h-4v-8.6c0-2.05-.04-4.7-2.86-4.7-2.87 0-3.31 2.24-3.31 4.55V24H7V8.5z" /></svg> },
  { name: "YouTube", href: "https://youtube.com/", icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12a31 31 0 0 0-.5-4.8ZM9.5 15.5v-7l6 3.5-6 3.5Z" /></svg> },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#F5EFE6]">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent" />

      {/* Warm glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#C9A84C]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">

          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C9A84C]/40 bg-[#FAF7F2]">
                <img src="/Amyra brand logo.png" alt="Amyra Concepts" className="h-9 w-9 object-contain" onError={(e) => { e.target.outerHTML = '<span class="font-serif text-xl text-[#C9A84C]">A</span>'; }} />
              </div>
              <div>
                <span className="block font-serif text-3xl font-semibold tracking-widest text-[#8B6914]">Amyra</span>
                <span className="block text-[8px] font-medium uppercase tracking-[0.45em] text-[#7A6050]">Concepts</span>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-[15.5px] leading-[1.9] text-[#2C1A0E]">
              Thoughtfully planned. Beautifully designed. Seamlessly executed. We craft extraordinary experiences for every celebration.
            </p>

            <p className="mt-5 font-serif text-lg italic text-[#C9A84C]">Crafting Extraordinary Experiences.</p>

            <div className="mt-7 flex items-center gap-3">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE4D8] text-[#7A6050] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#FAF7F2]">
                  <span className="h-[17px] w-[17px]">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-6 font-serif text-2xl font-semibold text-[#120A04]">Quick Links</h3>
            <ul className="space-y-3.5">
              {footerLinks.Explore.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="group inline-flex items-center gap-2 text-[14.5px] text-[#2C1A0E] transition-colors duration-300 hover:text-[#C9A84C]">
                    <span className="h-px w-0 bg-[#C9A84C] transition-all duration-300 group-hover:w-3" />
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 font-serif text-2xl font-semibold text-[#120A04]">Our Services</h3>
            <ul className="space-y-3.5">
              {footerLinks.Services.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="group inline-flex items-center gap-2 text-[14.5px] text-[#2C1A0E] transition-colors duration-300 hover:text-[#C9A84C]">
                    <span className="h-px w-0 bg-[#C9A84C] transition-all duration-300 group-hover:w-3" />
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 font-serif text-2xl font-semibold text-[#120A04]">Connect With Us</h3>
            <ul className="space-y-5 text-[14.5px] text-[#2C1A0E]">
              <li>
                <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Email Us</p>
                <a href="mailto:info@amyraconcepts.com" className="transition-colors hover:text-[#C9A84C]">[Your Business Email]</a>
              </li>
              <li>
                <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Call Us</p>
                <a href="tel:+919999999999" className="transition-colors hover:text-[#C9A84C]">[Your Business Number]</a>
              </li>
              <li>
                <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Location</p>
                <p>[Your Business Location]</p>
              </li>
            </ul>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A84C] transition-all duration-300 hover:gap-4">
              Plan Your Event →
            </a>
          </div>
        </div>

        {/* CTA strip */}
        <div className="flex flex-col items-center justify-between gap-6 border-y border-[#EDE4D8] py-8 text-center md:flex-row md:text-left">
          <div>
            <h3 className="font-serif text-3xl font-bold text-[#120A04] sm:text-[36px]">
              Let's Create Something <span className="text-[#C9A84C]">Beautiful.</span>
            </h3>
            <p className="mt-1.5 text-[14.5px] text-[#5C3D28]">Your dream event starts with a conversation.</p>
          </div>
          <a href="#contact" className="inline-flex shrink-0 items-center gap-3 border border-[#C9A84C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#C9A84C] transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#FAF7F2]">
            Get Started →
          </a>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#7A6050]">© {year} Amyra Concepts. All Rights Reserved.</p>
          <a href="#home" className="group flex items-center gap-2 text-xs text-[#7A6050] transition-colors hover:text-[#C9A84C]">
            Back to Top <span className="transition-transform duration-300 group-hover:-translate-y-1">↑</span>
          </a>
          <p className="text-xs text-[#7A6050]">Designed to Create. Planned to Impress.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
