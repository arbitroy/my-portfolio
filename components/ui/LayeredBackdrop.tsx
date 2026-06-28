export default function LayeredBackdrop() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMinYMax slice"
        style={{ display: 'block' }}
      >
        <rect width="1440" height="900" fill="#021024" />
        <path
          fill="#06203f"
          d="M0,100 C160,30 300,250 380,380 C470,520 700,470 880,540 C1080,620 1260,600 1440,560 L1440,900 L0,900 Z"
        />
        <path
          fill="#0a3a73"
          d="M0,300 C140,210 290,420 370,540 C470,690 690,600 860,690 C1040,780 1200,760 1320,900 L0,900 Z"
        />
        <path
          fill="#14507f"
          d="M0,500 C120,400 260,610 340,710 C440,840 620,720 770,800 C900,870 980,860 1010,900 L0,900 Z"
        />
        <path
          fill="#246a9c"
          d="M0,670 C110,580 230,760 310,830 C410,915 540,820 640,868 C700,896 712,894 735,900 L0,900 Z"
        />
        {/* Front two bands drift slowly — respects prefers-reduced-motion via globals.css */}
        <g style={{ animation: 'bgdrift 16s ease-in-out infinite' }}>
          <path
            fill="#3f86bf"
            d="M0,790 C90,720 195,830 265,866 C350,908 420,876 470,900 L0,900 Z"
          />
          <path
            fill="#62a0d0"
            d="M0,855 C65,815 135,876 195,894 L240,900 L0,900 Z"
          />
        </g>
      </svg>
    </div>
  );
}
