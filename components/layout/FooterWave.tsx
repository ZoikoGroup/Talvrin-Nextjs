export default function FooterWave() {
  return (
    <svg
      viewBox="0 0 1440 130"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none block h-[80px] w-full lg:-mt-4 lg:h-[118px]"
    >
      <defs>
        <linearGradient id="waveFill" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7C3AED" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#4C1D95" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="waveLine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#A78BFA" />
          <stop offset="0.45" stopColor="#F5F3FF" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <path
        d="M0 45C180 40 300 105 520 100C760 95 860 60 1060 72C1240 82 1340 30 1440 12V130H0Z"
        fill="url(#waveFill)"
        opacity="0.55"
      />
      <path
        d="M0 80C200 50 360 70 560 105C780 140 900 70 1100 62C1260 56 1360 70 1440 40V130H0Z"
        fill="url(#waveFill)"
        opacity="0.45"
      />
      <path
        d="M0 72C220 110 420 80 640 108C860 135 960 75 1140 76C1280 78 1380 45 1440 25"
        fill="none"
        stroke="url(#waveLine)"
        strokeWidth="1.5"
      />
    </svg>
  );
}
