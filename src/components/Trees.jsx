function Trees() {
  // Helper function to create a detailed tree
  const Tree = ({ x, y, scale = 1, opacity = 1 }) => {
    const height = 120 * scale
    const width = 40 * scale

    return (
      <g opacity={opacity}>
        {/* Tree trunk */}
        <rect
          x={x - width * 0.15}
          y={y - height * 0.4}
          width={width * 0.3}
          height={height * 0.4}
          fill="#3d2463"
        />

        {/* Trunk texture - bark lines */}
        <line
          x1={x - width * 0.1}
          y1={y - height * 0.35}
          x2={x - width * 0.1}
          y2={y - height * 0.1}
          stroke="#2a1850"
          strokeWidth={0.5 * scale}
          opacity="0.6"
        />
        <line
          x1={x + width * 0.05}
          y1={y - height * 0.38}
          x2={x + width * 0.05}
          y2={y - height * 0.05}
          stroke="#2a1850"
          strokeWidth={0.5 * scale}
          opacity="0.6"
        />

        {/* Tree foliage - layered triangular shapes for pine tree look */}
        {/* Bottom layer */}
        <path
          d={`M ${x} ${y - height * 0.45} L ${x - width * 0.8} ${y - height * 0.2} L ${x + width * 0.8} ${y - height * 0.2} Z`}
          fill="#7854ad"
        />
        <path
          d={`M ${x} ${y - height * 0.45} L ${x - width * 0.8} ${y - height * 0.2} L ${x + width * 0.8} ${y - height * 0.2} Z`}
          fill="#6b4a9e"
          opacity="0.5"
        />

        {/* Middle layer */}
        <path
          d={`M ${x} ${y - height * 0.65} L ${x - width * 0.7} ${y - height * 0.35} L ${x + width * 0.7} ${y - height * 0.35} Z`}
          fill="#8561bd"
        />

        {/* Top layer */}
        <path
          d={`M ${x} ${y - height * 0.85} L ${x - width * 0.55} ${y - height * 0.5} L ${x + width * 0.55} ${y - height * 0.5} Z`}
          fill="#9370c4"
        />

        {/* Tree top point */}
        <path
          d={`M ${x} ${y - height} L ${x - width * 0.3} ${y - height * 0.7} L ${x + width * 0.3} ${y - height * 0.7} Z`}
          fill="#a68fc9"
        />

        {/* Add some branch details */}
        <line
          x1={x - width * 0.5}
          y1={y - height * 0.3}
          x2={x - width * 0.9}
          y2={y - height * 0.25}
          stroke="#5c3a8f"
          strokeWidth={2 * scale}
          opacity="0.7"
        />
        <line
          x1={x + width * 0.5}
          y1={y - height * 0.3}
          x2={x + width * 0.9}
          y2={y - height * 0.25}
          stroke="#5c3a8f"
          strokeWidth={2 * scale}
          opacity="0.7"
        />
      </g>
    )
  }

  // Helper for rounded bushes
  const Bush = ({ x, y, size = 1, opacity = 1 }) => {
    return (
      <g opacity={opacity}>
        <ellipse
          cx={x}
          cy={y}
          rx={25 * size}
          ry={20 * size}
          fill="#7854ad"
        />
        <ellipse
          cx={x - 15 * size}
          cy={y + 5 * size}
          rx={18 * size}
          ry={15 * size}
          fill="#6b4a9e"
        />
        <ellipse
          cx={x + 15 * size}
          cy={y + 5 * size}
          rx={20 * size}
          ry={16 * size}
          fill="#8561bd"
        />
        {/* Highlights */}
        <ellipse
          cx={x - 5 * size}
          cy={y - 5 * size}
          rx={8 * size}
          ry={6 * size}
          fill="#9370c4"
          opacity="0.5"
        />
      </g>
    )
  }

  return (
    <svg
      viewBox="0 0 1200 600"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', position: 'absolute', bottom: 0 }}
    >
      <defs>
        <linearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#8561bd', stopOpacity: 0 }} />
          <stop offset="50%" style={{ stopColor: '#7854ad', stopOpacity: 0.8 }} />
          <stop offset="100%" style={{ stopColor: '#6b4a9e', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Ground/forest floor */}
      <rect y="400" width="1200" height="200" fill="url(#groundGrad)" />

      {/* Back row of trees - smaller and more transparent */}
      <Tree x={80} y={600} scale={0.7} opacity={0.5} />
      <Tree x={200} y={600} scale={0.65} opacity={0.5} />
      <Tree x={320} y={600} scale={0.7} opacity={0.5} />
      <Tree x={450} y={600} scale={0.68} opacity={0.5} />
      <Tree x={580} y={600} scale={0.72} opacity={0.5} />
      <Tree x={700} y={600} scale={0.67} opacity={0.5} />
      <Tree x={830} y={600} scale={0.7} opacity={0.5} />
      <Tree x={960} y={600} scale={0.69} opacity={0.5} />
      <Tree x={1080} y={600} scale={0.71} opacity={0.5} />

      {/* Middle row of trees */}
      <Tree x={140} y={600} scale={0.85} opacity={0.7} />
      <Tree x={280} y={600} scale={0.9} opacity={0.7} />
      <Tree x={390} y={600} scale={0.88} opacity={0.7} />
      <Tree x={520} y={600} scale={0.92} opacity={0.7} />
      <Tree x={650} y={600} scale={0.87} opacity={0.7} />
      <Tree x={770} y={600} scale={0.9} opacity={0.7} />
      <Tree x={900} y={600} scale={0.89} opacity={0.7} />
      <Tree x={1020} y={600} scale={0.91} opacity={0.7} />
      <Tree x={1140} y={600} scale={0.86} opacity={0.7} />

      {/* Bushes in middle ground */}
      <Bush x={110} y={580} size={0.8} opacity={0.6} />
      <Bush x={350} y={585} size={0.75} opacity={0.6} />
      <Bush x={600} y={580} size={0.85} opacity={0.6} />
      <Bush x={850} y={582} size={0.78} opacity={0.6} />
      <Bush x={1050} y={585} size={0.82} opacity={0.6} />

      {/* Front row of trees - largest and most detailed */}
      <Tree x={50} y={600} scale={1.2} opacity={0.9} />
      <Tree x={220} y={600} scale={1.15} opacity={0.9} />
      <Tree x={370} y={600} scale={1.25} opacity={0.9} />
      <Tree x={550} y={600} scale={1.18} opacity={0.9} />
      <Tree x={720} y={600} scale={1.22} opacity={0.9} />
      <Tree x={880} y={600} scale={1.2} opacity={0.9} />
      <Tree x={1050} y={600} scale={1.24} opacity={0.9} />

      {/* Front bushes - largest */}
      <Bush x={160} y={590} size={1.1} opacity={0.85} />
      <Bush x={310} y={592} size={1.05} opacity={0.85} />
      <Bush x={480} y={590} size={1.15} opacity={0.85} />
      <Bush x={640} y={593} size={1.08} opacity={0.85} />
      <Bush x={800} y={591} size={1.12} opacity={0.85} />
      <Bush x={970} y={592} size={1.1} opacity={0.85} />
      <Bush x={1130} y={590} size={1.06} opacity={0.85} />

      {/* Ground vegetation - grass tufts */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => {
        const x = i * 100 + 30
        return (
          <g key={`grass-${i}`}>
            <line
              x1={x}
              y1={600}
              x2={x - 3}
              y2={585}
              stroke="#5c3a8f"
              strokeWidth="2"
              opacity="0.6"
            />
            <line
              x1={x + 5}
              y1={600}
              x2={x + 3}
              y2={587}
              stroke="#6b4a9e"
              strokeWidth="1.5"
              opacity="0.5"
            />
            <line
              x1={x + 10}
              y1={600}
              x2={x + 9}
              y2={590}
              stroke="#5c3a8f"
              strokeWidth="1.8"
              opacity="0.55"
            />
          </g>
        )
      })}

      {/* Foreground shadow overlay for depth */}
      <rect
        y="550"
        width="1200"
        height="50"
        fill="#2d1b4e"
        opacity="0.2"
      />
    </svg>
  )
}

export default Trees
