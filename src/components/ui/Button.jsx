
const Button = ({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  showArrow = true,
  type = "button",
  disabled = false,
  className = "",
}) => {
  const baseStyles =
    "group inline-flex items-center justify-center gap-3 font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#0a0a0a] disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary:
      "border border-[#D4AF37] bg-[#D4AF37] text-black hover:bg-transparent hover:text-[#D4AF37]",

    secondary:
      "border border-white/50 bg-white/5 text-white backdrop-blur-sm hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black",

    outline:
      "border border-[#D4AF37] bg-transparent text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black",

    dark:
      "border border-white/10 bg-[#151515] text-white hover:border-[#D4AF37] hover:text-[#D4AF37]",
  };

  const sizes = {
    sm: "px-5 py-3 text-[10px]",
    md: "px-8 py-4 text-xs",
    lg: "px-10 py-5 text-sm",
  };

  const buttonClass = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  const content = (
    <>
      <span>{children}</span>

      {showArrow && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={buttonClass}
        aria-disabled={disabled || undefined}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClass}
    >
      {content}
    </button>
  );
};

export default Button;
