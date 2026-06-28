const COLOR_MAP = {
  Red: '#e74c3c',
  Blue: '#2980b9',
  Green: '#27ae60',
  Black: '#2c3e50',
  Silver: '#95a5a6',
  Yellow: '#f1c40f',
  Orange: '#e67e22'
}

const SIZE_MAP = { Small: 100, Medium: 140, Large: 180 }

export default function BucketPreview({ color, size, handle, lid, material }) {
  const fill = COLOR_MAP[color] || '#95a5a6'
  const w = SIZE_MAP[size] || 140
  const h = Math.round(w * 0.9)
  const stroke = material === 'Metal' ? '#7f8c8d' : material === 'Rubber' ? '#555' : '#bdc3c7'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <svg width={w + 40} height={h + 60} viewBox={`0 0 ${w + 40} ${h + 60}`}>
        {/* Lid */}
        {lid !== 'No Lid' && (
          <rect
            x={10} y={8} width={w + 20} height={14} rx={4}
            fill={lid === 'Lock Lid' ? '#7f8c8d' : fill}
            stroke={stroke} strokeWidth={2}
          />
        )}
        {/* Lock icon on lid */}
        {lid === 'Lock Lid' && (
          <text x={(w + 40) / 2} y={20} textAnchor="middle" fontSize={10} fill="#fff">🔒</text>
        )}
        {/* Rope handle */}
        {handle === 'Rope' && (
          <path
            d={`M ${(w + 40) / 2 - 18} 24 Q ${(w + 40) / 2} 4 ${(w + 40) / 2 + 18} 24`}
            fill="none" stroke="#8B4513" strokeWidth={3} strokeLinecap="round"
          />
        )}
        {/* Single handle */}
        {handle === 'Single' && (
          <path
            d={`M ${(w + 40) / 2 - 16} 24 Q ${(w + 40) / 2} 6 ${(w + 40) / 2 + 16} 24`}
            fill="none" stroke={stroke} strokeWidth={4} strokeLinecap="round"
          />
        )}
        {/* Double handles */}
        {handle === 'Double' && (
          <>
            <path d={`M ${(w + 40) / 2 - 26} 24 Q ${(w + 40) / 2 - 10} 4 ${(w + 40) / 2} 24`}
              fill="none" stroke={stroke} strokeWidth={4} strokeLinecap="round" />
            <path d={`M ${(w + 40) / 2} 24 Q ${(w + 40) / 2 + 10} 4 ${(w + 40) / 2 + 26} 24`}
              fill="none" stroke={stroke} strokeWidth={4} strokeLinecap="round" />
          </>
        )}
        {/* Bucket body — trapezoid */}
        <polygon
          points={`${20},${24} ${w + 20},${24} ${w + 10},${24 + h} ${30},${24 + h}`}
          fill={fill} stroke={stroke} strokeWidth={2.5}
        />
        {/* Shine */}
        <polygon
          points={`${28},${30} ${48},${30} ${44},${24 + h - 10} ${32},${24 + h - 10}`}
          fill="rgba(255,255,255,0.15)"
        />
        {/* Horizontal band detail */}
        <line x1={22} y1={24 + h * 0.5} x2={w + 18} y2={24 + h * 0.5}
          stroke={stroke} strokeWidth={1.5} strokeDasharray="4 2" />
      </svg>
      <p style={{ fontSize: 13, color: '#666', margin: 0 }}>
        {size} · {color} · {material}
      </p>
    </div>
  )
}
