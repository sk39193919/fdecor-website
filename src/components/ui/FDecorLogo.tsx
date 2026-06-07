interface FDecorLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export default function FDecorLogo({ size = "md", showTagline = true }: FDecorLogoProps) {
  const circleSize = size === "sm" ? 32 : size === "lg" ? 52 : 42;
  const fontSize = size === "sm" ? 14 : size === "lg" ? 22 : 18;
  const textSize = size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";
  const taglineSize = size === "sm" ? "text-[9px]" : "text-[10px]";

  return (
    <div className="flex items-center gap-3">
      {/* Gold circle monogram */}
      <div
        className="relative shrink-0 flex items-center justify-center rounded-full border border-gold/70 bg-gradient-to-br from-gold/10 to-transparent"
        style={{ width: circleSize, height: circleSize }}
      >
        {/* Inner decorative ring */}
        <div
          className="absolute rounded-full border border-gold/25"
          style={{ width: circleSize - 6, height: circleSize - 6 }}
        />
        {/* F lettermark */}
        <svg
          width={fontSize + 4}
          height={fontSize + 4}
          viewBox="0 0 20 22"
          fill="none"
          className="relative z-10"
        >
          <path
            d="M4 2h12M4 2v18M4 11h9"
            stroke="#C9A84C"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Brand name + tagline */}
      <div className="flex flex-col leading-tight">
        <span className={`font-serif text-cream font-semibold tracking-wide ${textSize}`}>
          F Decor Furnishing
        </span>
        {showTagline && (
          <span className={`text-gold tracking-[0.28em] uppercase font-sans mt-0.5 ${taglineSize}`}>
            Live Beautiful
          </span>
        )}
      </div>
    </div>
  );
}
