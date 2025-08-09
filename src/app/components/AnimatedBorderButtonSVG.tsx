export default function AnimatedBorderButtonSVG() {
  return (
    <div className="relative inline-block">
      {/* SVG animated border */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 300 80"
        fill="none"
      >
        <rect
          x="2"
          y="2"
          width="296"
          height="76"
          rx="38"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="2"
          strokeDasharray="10 10"
          className="animate-orbit"
        />
      </svg>

      {/* Button */}
      <button className="relative z-10 px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 to-orange-400 text-white font-semibold shadow-lg">
        Join waitlist
      </button>
    </div>
  );
}
