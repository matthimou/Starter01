function Mountains() {
  return (
    <svg
      viewBox="0 0 1200 600"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', position: 'absolute', bottom: 0 }}
    >
      {/* Sky gradient */}
      <defs>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#1a0f2e', stopOpacity: 0 }} />
          <stop offset="100%" style={{ stopColor: '#2d1b4e', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="mountainGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#4a3068', stopOpacity: 1 }} />
          <stop offset="70%" style={{ stopColor: '#2d1b4e', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="mountainGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#3d2463', stopOpacity: 1 }} />
          <stop offset="80%" style={{ stopColor: '#2a1850', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="mountainGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#533578', stopOpacity: 1 }} />
          <stop offset="90%" style={{ stopColor: '#3d2463', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Background sky */}
      <rect width="1200" height="600" fill="url(#skyGrad)" />

      {/* Far back mountain range - lowest/darkest */}
      <path
        d="M 0 600 L 0 400 Q 100 380 150 320 L 200 280 L 250 320 Q 300 360 350 340 L 400 300 L 450 340 Q 500 380 550 360 L 600 320 Q 650 300 700 340 L 750 380 Q 800 400 850 380 L 900 360 Q 950 340 1000 360 L 1050 380 L 1100 400 Q 1150 420 1200 440 L 1200 600 Z"
        fill="url(#mountainGrad1)"
        opacity="0.6"
      />

      {/* Middle mountain range - more detail */}
      <g opacity="0.75">
        <path
          d="M 0 600 L 0 480 Q 80 460 120 420 L 180 360 L 220 380 L 260 340 L 300 300 L 340 320 Q 380 340 420 380 L 460 420 Q 500 440 540 420 L 580 380 L 620 360 L 660 320 L 700 280 L 740 300 Q 780 320 820 360 L 860 400 Q 900 440 940 460 L 980 480 Q 1020 500 1060 520 L 1100 540 Q 1140 560 1200 580 L 1200 600 Z"
          fill="url(#mountainGrad2)"
        />
        {/* Add details - ridges and rocky textures */}
        <path
          d="M 180 360 L 185 370 L 190 365 L 195 375 L 200 370 L 205 380 L 210 375 L 215 385 L 220 380"
          stroke="#2a1850"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M 700 280 L 705 290 L 710 285 L 715 295 L 720 290 L 725 300 L 730 295 L 735 305 L 740 300"
          stroke="#2a1850"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
      </g>

      {/* Front mountain range - most detailed */}
      <g opacity="0.85">
        <path
          d="M 0 600 L 0 520 Q 60 500 100 460 L 140 420 L 160 400 L 180 380 L 200 360 L 220 340 L 240 320 L 260 300 L 280 280 L 300 260 L 320 240 L 340 220 L 360 240 L 380 260 L 400 280 L 420 300 L 440 320 L 460 340 L 480 360 Q 520 380 560 400 L 600 420 L 640 440 Q 680 460 720 480 L 760 500 Q 800 520 840 540 L 880 560 Q 920 575 960 560 L 1000 540 Q 1040 520 1080 540 L 1120 560 Q 1160 580 1200 600 L 1200 600 Z"
          fill="url(#mountainGrad3)"
        />
        {/* Snow caps on peaks */}
        <ellipse cx="300" cy="260" rx="40" ry="15" fill="#9b8fb5" opacity="0.4" />
        <ellipse cx="320" cy="240" rx="35" ry="12" fill="#b8afd0" opacity="0.5" />

        {/* Rocky details and crevices */}
        <path
          d="M 280 280 L 285 290 L 283 295 L 288 305 L 286 310 L 291 320"
          stroke="#2a1850"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M 320 240 L 325 250 L 323 255 L 328 265 L 326 270"
          stroke="#1a0f2e"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M 360 240 L 365 250 L 370 255 L 375 265 L 380 260"
          stroke="#2a1850"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />

        {/* Add some cliff faces - darker areas */}
        <path
          d="M 300 260 L 295 280 L 290 300 L 285 320 L 300 310 L 310 285 Z"
          fill="#1a0f2e"
          opacity="0.3"
        />
        <path
          d="M 340 220 L 335 240 L 330 260 L 340 250 L 345 230 Z"
          fill="#1a0f2e"
          opacity="0.4"
        />
      </g>

      {/* Stars in the sky */}
      <circle cx="100" cy="50" r="1.5" fill="#ffffff" opacity="0.8" />
      <circle cx="250" cy="80" r="1" fill="#ffffff" opacity="0.6" />
      <circle cx="400" cy="40" r="2" fill="#ffffff" opacity="0.9" />
      <circle cx="550" cy="70" r="1" fill="#ffffff" opacity="0.7" />
      <circle cx="700" cy="30" r="1.5" fill="#ffffff" opacity="0.8" />
      <circle cx="850" cy="90" r="1" fill="#ffffff" opacity="0.6" />
      <circle cx="1000" cy="60" r="1.5" fill="#ffffff" opacity="0.8" />
      <circle cx="1100" cy="45" r="1" fill="#ffffff" opacity="0.7" />
    </svg>
  )
}

export default Mountains
