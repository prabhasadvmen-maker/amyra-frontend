
const SectionTitle = ({
  eyebrow = "Discover Amyra",
  title = "Creating Extraordinary Experiences",
  highlight = "",
  description = "",
  alignment = "center",
  theme = "dark",
  className = "",
}) => {
  const isCentered = alignment === "center";

  const textColor =
    theme === "light" ? "text-[#111111]" : "text-white";

  const descriptionColor =
    theme === "light" ? "text-gray-600" : "text-gray-400";

  // Highlight the specified text inside the title
  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return title;
    }

    const parts = title.split(highlight);

    return (
      <>
        {parts[0]}
        <span className="text-[#D4AF37]">{highlight}</span>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  return (
    <div
      className={`${isCentered ? "text-center" : "text-left"} ${className}`}
    >
      {/* Eyebrow */}
      {eyebrow && (
        <div
          className={`mb-4 flex items-center gap-4 ${
            isCentered ? "justify-center" : "justify-start"
          }`}
        >
          <span className="h-px w-8 bg-[#D4AF37]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D4AF37] sm:text-xs">
            {eyebrow}
          </span>

          <span className="h-px w-8 bg-[#D4AF37]" />
        </div>
      )}

      {/* Main Heading */}
      <h2
        className={`font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl ${textColor}`}
      >
        {renderTitle()}
      </h2>

      {/* Gold Divider */}
      <div
        className={`mt-6 flex items-center gap-2 ${
          isCentered ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-px w-10 bg-[#D4AF37]" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
        <span className="h-px w-10 bg-[#D4AF37]" />
      </div>

      {/* Description */}
      {description && (
        <p
          className={`mt-6 max-w-2xl text-sm leading-7 sm:text-base ${
            descriptionColor
          } ${isCentered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
