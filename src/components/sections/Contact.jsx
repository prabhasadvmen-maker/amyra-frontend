import { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaArrowRight, FaCheckCircle } from "react-icons/fa";

const CONTACT_INFO = [
  { title: "Email Us", value: "[Your Business Email]", detail: "We respond within 24 hours", href: null, icon: FaEnvelope },
  { title: "Call Us", value: "[Your Business Number]", detail: "Mon – Sat, 10 AM – 7 PM", href: null, icon: FaPhone },
  { title: "Our Location", value: "[Your Business Location]", detail: "Available for events across India", href: null, icon: FaMapMarkerAlt },
];

const EVENT_TYPES = ["Wedding", "Corporate Event", "Private Celebration", "Destination Wedding", "Event Design & Decoration", "Event Production", "Other"];
const BUDGETS = ["Under ₹1 Lakh", "₹1 – 3 Lakhs", "₹3 – 5 Lakhs", "₹5 – 10 Lakhs", "₹10 Lakhs+", "Prefer to Discuss"];
const INIT = { name: "", email: "", phone: "", eventType: "", date: "", location: "", budget: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(INIT);
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello Amyra Concepts!\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nEvent Type: ${form.eventType}\nDate: ${form.date || "Not decided"}\nLocation: ${form.location || "Not specified"}\nBudget: ${form.budget || "Not specified"}\n\nMessage:\n${form.message || "No additional details"}`.trim();
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    setSent(true);
    setForm(INIT);
  };

  const inputCls = "w-full border border-[#EDE4D8] bg-[#FAF7F2] px-3 py-3 text-[14.5px] text-[#2C1A0E] outline-none transition-all duration-300 placeholder:text-[#8A6A52]/50 focus:border-[#C9A84C] focus:bg-white focus:shadow-[0_0_0_3px_rgba(201,168,76,0.08)] sm:px-4 sm:py-4";
  const labelCls = "mb-1 block text-[12.5px] font-semibold text-[#2C1A0E] sm:mb-1.5 sm:text-[13px]";

  return (
    <section id="contact" className="relative overflow-hidden bg-[#FAF7F2] py-14 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C9A84C]/[0.05] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C9A84C]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-16">
          <div className="mb-4 flex items-center justify-center gap-3 sm:mb-5">
            <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
            <span className="section-label">Let's Create Something Beautiful</span>
            <span className="h-px w-8 bg-[#C9A84C] sm:w-10" />
          </div>
          <h2 className="font-serif text-4xl font-bold leading-tight text-[#120A04] sm:text-5xl lg:text-[60px] xl:text-[66px]">
            Your Next Celebration
            <span className="block italic text-[#C9A84C]">Starts Here.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[1.9] text-[#2C1A0E] sm:mt-5">
            Have a special occasion in mind? Tell us about your vision, and let's start planning an experience that feels truly yours.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* LEFT INFO */}
          <div className="lg:col-span-5">
            <span className="section-label">Get In Touch</span>
            <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#120A04] sm:mt-4 sm:text-3xl lg:text-[34px]">
              We'd Love To Hear About Your
              <span className="text-[#C9A84C]"> Next Celebration.</span>
            </h3>
            <p className="mt-3 text-[15.5px] leading-[1.9] text-[#2C1A0E] sm:mt-4">
              Whether you're planning a wedding, corporate event or private celebration, our team would love to hear from you.
            </p>

            <div className="mt-7 space-y-5 sm:mt-10 sm:space-y-7">
              {CONTACT_INFO.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="group flex items-start gap-4 sm:gap-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#C9A84C]/30 bg-[#F5EFE6] text-[#C9A84C] transition-all duration-300 group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-[#FAF7F2] sm:h-12 sm:w-12">
                      <Icon className="text-base transition-transform duration-300 group-hover:scale-125 sm:text-lg" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A84C]">{item.title}</h4>
                      <p className="mt-1 text-[15px] font-semibold text-[#120A04] sm:mt-1.5">{item.value}</p>
                      <p className="mt-0.5 text-[12px] text-[#5C3D28] sm:text-[13px]">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="group mt-7 inline-flex items-center gap-3 border border-[#C9A84C]/50 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A84C] transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#FAF7F2] sm:mt-10 sm:px-6 sm:py-4">
              <FaWhatsapp className="text-base transition-transform duration-300 group-hover:scale-125 sm:text-lg" />
              Chat On WhatsApp
            </a>
          </div>

          {/* RIGHT FORM */}
          <div className="lg:col-span-7">
            <div className="relative border border-[#EDE4D8] bg-[#F5EFE6] p-5 shadow-[0_10px_50px_rgba(201,168,76,0.08)] sm:p-7 lg:p-9">
              <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

              <div className="mb-5 sm:mb-7">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C9A84C]">Event Enquiry</span>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#120A04] sm:mt-2 sm:text-3xl">Tell Us Your Plans</h3>
                <p className="mt-1.5 text-[14px] text-[#5C3D28] sm:mt-2 sm:text-[15px]">Fill in the details below and let's get started.</p>
              </div>

              <form onSubmit={onSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label htmlFor="name" className={labelCls}>Full Name <span className="text-[#C9A84C]">*</span></label>
                    <input id="name" name="name" type="text" placeholder="Enter your name" value={form.name} onChange={onChange} required maxLength={100} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>Email Address <span className="text-[#C9A84C]">*</span></label>
                    <input id="email" name="email" type="email" placeholder="Enter your email" value={form.email} onChange={onChange} required maxLength={254} className={inputCls} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label htmlFor="phone" className={labelCls}>Phone Number <span className="text-[#C9A84C]">*</span></label>
                    <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={onChange} required className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="eventType" className={labelCls}>Event Type <span className="text-[#C9A84C]">*</span></label>
                    <select id="eventType" name="eventType" value={form.eventType} onChange={onChange} required className={`${inputCls} appearance-none`}>
                      <option value="" disabled>Select event type</option>
                      {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label htmlFor="date" className={labelCls}>Preferred Event Date</label>
                    <input id="date" name="date" type="date" min={new Date().toISOString().split("T")[0]} value={form.date} onChange={onChange} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="location" className={labelCls}>Event Location</label>
                    <input id="location" name="location" type="text" placeholder="City or venue preference" value={form.location} onChange={onChange} maxLength={200} className={inputCls} />
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className={labelCls}>Estimated Budget</label>
                  <select id="budget" name="budget" value={form.budget} onChange={onChange} className={`${inputCls} appearance-none`}>
                    <option value="">Select budget range</option>
                    {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className={labelCls}>Tell Us About Your Event</label>
                  <textarea id="message" name="message" rows="4" maxLength={2000} placeholder="Share your ideas, requirements, guest count, theme preferences..." value={form.message} onChange={onChange} className={`${inputCls} resize-y`} />
                </div>

                {sent && (
                  <div className="flex items-center gap-3 border border-green-400/30 bg-green-50 p-3 text-xs text-green-700 sm:p-4 sm:text-sm">
                    <FaCheckCircle className="shrink-0 text-green-500" />
                    Your enquiry has been prepared for WhatsApp. Please send the message in the opened window.
                  </div>
                )}

                <button type="submit" className="group flex w-full items-center justify-center gap-3 bg-[#C9A84C] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#8B6914] hover:shadow-lg hover:shadow-[#C9A84C]/25 sm:px-7 sm:py-5 sm:text-xs sm:tracking-[0.2em]">
                  Send Your Enquiry
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                </button>

                <p className="text-center text-[10px] leading-5 text-[#5C3D28] sm:text-[11px] sm:leading-6">
                  By submitting, you agree to be contacted by Amyra Concepts regarding your enquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
