import { Plane, Ship } from "lucide-react";

const ports = [
  { name: "New York", x: 156, y: 79, offset: -41, below: true },
  { name: "Rotterdam", x: 295, y: 58, offset: 0, below: true },
  { name: "Shanghai", x: 502, y: 95, offset: 38, below: false },
  { name: "Singapore", x: 471, y: 149, offset: 32, below: true },
  { name: "Santos", x: 205, y: 194, offset: -40, below: false },
];

export function TradeMap() {
  return (
    <div
      className="trade-map relative bg-[#f5f9ff] dark:bg-[#0b162b]"
      aria-hidden
    >
      <svg viewBox="0 0 600 246" className="relative block w-full">
        <g fill="none" strokeWidth="2" strokeLinecap="round">
          <path
            d="M156 79 Q222 -4 295 58 Q410 -21 502 95"
            stroke="currentColor"
            className="text-primary dark:text-blue-400"
          />
          <path
            d="M156 79 Q110 161 205 194"
            stroke="#0d9488"
            strokeDasharray="4 5"
          />
          <path
            d="M205 194 Q345 90 471 149 Q500 150 502 95"
            stroke="currentColor"
            className="text-teal"
          />
          <path
            d="M295 58 Q310 186 471 149"
            stroke="currentColor"
            strokeDasharray="4 5"
            className="text-primary dark:text-blue-400"
          />
        </g>
        {ports.map(({ name, x, y, offset, below }) => {
          const width = name.length * 6.7 + 16;
          return (
            <g
              key={name}
              transform={`translate(${x} ${y})`}
              className={
                y > 130 ? "text-teal" : "text-primary dark:text-blue-400"
              }
            >
              <circle r="11" fill="currentColor" opacity=".16" />
              <circle
                r="5.5"
                stroke="white"
                strokeWidth="2"
                fill="currentColor"
              />
              <g
                transform={`translate(${offset} ${below ? 23 : -23})`}
                className="hidden min-[480px]:block"
              >
                <rect
                  width={width}
                  height="22"
                  x={-width / 2}
                  y="-11"
                  rx="5"
                  className="fill-card stroke-border"
                />
                <text
                  y="4"
                  textAnchor="middle"
                  className="fill-navy text-[12px] font-semibold"
                >
                  {name}
                </text>
              </g>
            </g>
          );
        })}
        <g transform="translate(220 35) rotate(33)">
          <circle r="15" fill="#2563eb" stroke="white" strokeWidth="2" />
          <Plane x="-8" y="-8" size={16} color="white" fill="white" />
        </g>
        <g transform="translate(371 134)">
          <circle r="15" fill="#0d9488" stroke="white" strokeWidth="2" />
          <Ship x="-8" y="-8" size={16} color="white" />
        </g>
      </svg>
    </div>
  );
}
