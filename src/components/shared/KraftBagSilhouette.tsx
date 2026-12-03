import React from 'react';

interface KraftBagSilhouetteProps {
  size: 'sm' | 'md' | 'lg' | 'wholesale';
  label: string;
  inverted?: boolean;
}

export const KraftBagSilhouette: React.FC<KraftBagSilhouetteProps> = ({
  size,
  label,
  inverted = false,
}) => {
  if (size === 'wholesale') {
    return (
      <div className="flex items-end justify-center h-40 w-full">
        <svg
          viewBox="0 0 180 140"
          className="w-40 h-36"
          fill="none"
          aria-hidden="true"
        >
          {/* Minimalist commercial rack / bulk silhouette */}
          <rect
            x="22"
            y="14"
            width="136"
            height="112"
            rx="8"
            stroke={inverted ? '#5A9E28' : '#142818'}
            strokeWidth="1.75"
            fill={inverted ? 'rgba(247,244,237,0.06)' : '#E5DEC9'}
          />
          <line
            x1="22"
            y1="52"
            x2="158"
            y2="52"
            stroke={inverted ? 'rgba(247,244,237,0.22)' : '#C8BEA4'}
            strokeWidth="1.25"
          />
          <line
            x1="22"
            y1="90"
            x2="158"
            y2="90"
            stroke={inverted ? 'rgba(247,244,237,0.22)' : '#C8BEA4'}
            strokeWidth="1.25"
          />
          {/* Stacked kraft bags inside */}
          {[32, 74, 116].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y="22"
                width="30"
                height="26"
                rx="3"
                fill="#C7AD84"
                stroke="#142818"
                strokeWidth="1"
              />
              <rect
                x={x}
                y="60"
                width="30"
                height="26"
                rx="3"
                fill="#C7AD84"
                stroke="#142818"
                strokeWidth="1"
              />
              <rect
                x={x}
                y="96"
                width="30"
                height="26"
                rx="3"
                fill="#B89B70"
                stroke="#142818"
                strokeWidth="1"
              />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  const dimensions = {
    sm: 'w-24 h-24', // 1 KG - Small
    md: 'w-28 h-32', // 1.5 KG - Medium
    lg: 'w-36 h-40', // 2.5 KG - Large
  }[size];

  const bagFill = inverted ? '#D2BA94' : '#C9B086';
  const bagFold = inverted ? '#BFA378' : '#B79C71';
  const strokeColor = inverted ? '#F7F4ED' : '#142818';

  return (
    <div className="flex items-end justify-center h-40 w-full">
      <svg
        viewBox="0 0 140 160"
        className={`${dimensions} transition-transform duration-300 group-hover:-translate-y-1`}
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle ground shadow */}
        <ellipse
          cx="70"
          cy="151"
          rx="48"
          ry="4.5"
          fill={inverted ? 'rgba(0,0,0,0.35)' : 'rgba(20,40,24,0.1)'}
        />

        {/* Side gusset fold */}
        <polygon
          points="16,24 28,24 22,146 12,140"
          fill={bagFold}
          stroke={strokeColor}
          strokeOpacity="0.25"
          strokeWidth="1"
        />

        {/* Main kraft bag body */}
        <path
          d="M20 22 L120 22 L126 144 C126 147 123 149 120 149 L20 149 C17 149 14 147 14 144 Z"
          fill={bagFill}
          stroke={strokeColor}
          strokeOpacity="0.32"
          strokeWidth="1.25"
        />

        {/* Top folded cuff */}
        <rect
          x="18"
          y="16"
          width="104"
          height="14"
          rx="1.5"
          fill={bagFold}
          stroke={strokeColor}
          strokeOpacity="0.3"
          strokeWidth="1"
        />

        {/* Real white stitched seam */}
        <line
          x1="22"
          y1="23"
          x2="118"
          y2="23"
          stroke="#F7F4ED"
          strokeWidth="1.75"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />

        {/* Circular official E+Carbón seal */}
        <circle
          cx="70"
          cy="86"
          r="24"
          fill="#F7F4ED"
          stroke="#142818"
          strokeWidth="1.5"
        />
        <circle
          cx="70"
          cy="86"
          r="20.5"
          fill="none"
          stroke="#5A9E28"
          strokeWidth="1.25"
        />
        <text
          x="70"
          y="83"
          textAnchor="middle"
          fill="#142818"
          fontSize="10"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          E+
        </text>
        <text
          x="70"
          y="95"
          textAnchor="middle"
          fill="#5A9E28"
          fontSize="9"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {label}
        </text>
      </svg>
    </div>
  );
};
