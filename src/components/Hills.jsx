function Hills() {
  return (
    <svg
      viewBox="0 0 1200 600"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', position: 'absolute', bottom: 0 }}
    >
      <defs>
        <linearGradient id="hillGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#6b4a9e', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#4a2d7a', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="hillGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#7854ad', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#5c3a8f', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="hillGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#8561bd', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#6b4a9e', stopOpacity: 1 }} />
        </linearGradient>
        <radialGradient id="bushGrad">
          <stop offset="0%" style={{ stopColor: '#5c3a8f', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#4a2d7a', stopOpacity: 1 }} />
        </radialGradient>
      </defs>

      {/* Back rolling hills */}
      <path
        d="M 0 600 L 0 450 Q 100 420 200 440 Q 300 460 400 430 Q 500 400 600 420 Q 700 440 800 410 Q 900 380 1000 400 Q 1100 420 1200 400 L 1200 600 Z"
        fill="url(#hillGrad1)"
        opacity="0.7"
      />

      {/* Middle hills with more detail */}
      <g opacity="0.8">
        <path
          d="M 0 600 L 0 500 Q 80 480 160 500 Q 240 520 320 490 Q 400 460 480 480 Q 560 500 640 470 Q 720 440 800 460 Q 880 480 960 450 Q 1040 420 1120 450 Q 1160 465 1200 480 L 1200 600 Z"
          fill="url(#hillGrad2)"
        />

        {/* Grass/vegetation details on middle hills */}
        {[50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1050, 1100].map((x, i) => (
          <g key={i}>
            <line
              x1={x}
              y1={480 + Math.sin(x / 50) * 20}
              x2={x}
              y2={470 + Math.sin(x / 50) * 20}
              stroke="#4a2d7a"
              strokeWidth="1"
              opacity="0.4"
            />
            <line
              x1={x + 5}
              y1={482 + Math.sin(x / 50) * 20}
              x2={x + 5}
              y2={475 + Math.sin(x / 50) * 20}
              stroke="#4a2d7a"
              strokeWidth="0.8"
              opacity="0.3"
            />
          </g>
        ))}
      </g>

      {/* Front hills - most detailed */}
      <g opacity="0.9">
        <path
          d="M 0 600 L 0 540 Q 60 520 120 540 Q 180 560 240 530 Q 300 500 360 520 Q 420 540 480 510 Q 540 480 600 500 Q 660 520 720 490 Q 780 460 840 480 Q 900 500 960 470 Q 1020 440 1080 470 Q 1140 500 1200 520 L 1200 600 Z"
          fill="url(#hillGrad3)"
        />

        {/* Bushes and vegetation on front hills */}
        {/* Bush cluster 1 */}
        <circle cx="80" cy="535" r="15" fill="url(#bushGrad)" opacity="0.8" />
        <circle cx="95" cy="538" r="12" fill="url(#bushGrad)" opacity="0.7" />
        <circle cx="70" cy="540" r="10" fill="url(#bushGrad)" opacity="0.75" />

        {/* Bush cluster 2 */}
        <circle cx="200" cy="538" r="18" fill="url(#bushGrad)" opacity="0.8" />
        <circle cx="220" cy="542" r="14" fill="url(#bushGrad)" opacity="0.7" />
        <circle cx="185" cy="543" r="12" fill="url(#bushGrad)" opacity="0.75" />

        {/* Bush cluster 3 */}
        <circle cx="340" cy="525" r="16" fill="url(#bushGrad)" opacity="0.8" />
        <circle cx="355" cy="528" r="13" fill="url(#bushGrad)" opacity="0.7" />
        <circle cx="328" cy="530" r="11" fill="url(#bushGrad)" opacity="0.75" />

        {/* Bush cluster 4 */}
        <circle cx="550" cy="505" r="17" fill="url(#bushGrad)" opacity="0.8" />
        <circle cx="568" cy="510" r="14" fill="url(#bushGrad)" opacity="0.7" />
        <circle cx="537" cy="512" r="12" fill="url(#bushGrad)" opacity="0.75" />

        {/* Bush cluster 5 */}
        <circle cx="780" cy="495" r="15" fill="url(#bushGrad)" opacity="0.8" />
        <circle cx="795" cy="498" r="12" fill="url(#bushGrad)" opacity="0.7" />
        <circle cx="768" cy="500" r="10" fill="url(#bushGrad)" opacity="0.75" />

        {/* Bush cluster 6 */}
        <circle cx="950" cy="475" r="16" fill="url(#bushGrad)" opacity="0.8" />
        <circle cx="966" cy="480" r="13" fill="url(#bushGrad)" opacity="0.7" />
        <circle cx="937" cy="482" r="11" fill="url(#bushGrad)" opacity="0.75" />

        {/* Tall grass details on front hills */}
        {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 560, 600, 640, 680, 720, 760, 800, 840, 880, 920, 960, 1000, 1040, 1080, 1120, 1160].map((x, i) => {
          const baseY = 530 + Math.sin(x / 60) * 20
          return (
            <g key={i}>
              <line
                x1={x}
                y1={baseY}
                x2={x - 2}
                y2={baseY - 15}
                stroke="#5c3a8f"
                strokeWidth="1.5"
                opacity="0.5"
              />
              <line
                x1={x + 8}
                y1={baseY + 2}
                x2={x + 6}
                y2={baseY - 12}
                stroke="#5c3a8f"
                strokeWidth="1.2"
                opacity="0.4"
              />
              <line
                x1={x + 15}
                y1={baseY + 3}
                x2={x + 14}
                y2={baseY - 10}
                stroke="#5c3a8f"
                strokeWidth="1"
                opacity="0.3"
              />
            </g>
          )
        })}

        {/* Small flowers/details */}
        {[100, 250, 400, 650, 850, 1050].map((x, i) => (
          <g key={`flower-${i}`}>
            <circle cx={x} cy={540 + Math.sin(x / 60) * 20} r="2" fill="#a68fc9" opacity="0.6" />
            <circle cx={x + 20} cy={542 + Math.sin(x / 60) * 20} r="1.5" fill="#b8afd0" opacity="0.5" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export default Hills
