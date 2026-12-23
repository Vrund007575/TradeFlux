import { Plane } from "lucide-react";

export function ShippingIllustration() {
  return (
    <div className="relative my-6" aria-hidden>
      <div className="preview-map absolute inset-x-0 top-0 h-[76%]" />
      <svg className="relative w-full" viewBox="0 0 580 330" fill="none">
        <defs>
          <linearGradient id="hull" x2="1" y2="1">
            <stop stopColor="#224894" />
            <stop offset="1" stopColor="#0b1e4c" />
          </linearGradient>
          <pattern
            id="ribs"
            width="6"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path d="M3 0v24" stroke="#082458" opacity=".2" strokeWidth="2" />
          </pattern>
          <g id="cargo">
            <rect width="60" height="25" rx="2" fill="currentColor" />
            <rect x="3" y="3" width="54" height="19" fill="url(#ribs)" />
          </g>
        </defs>
        <path
          d="M85 116Q200 -20 312 72T504 63"
          stroke="#387efa"
          strokeWidth="2.5"
          strokeDasharray="5 6"
        />
        {[
          [85, 116],
          [504, 63],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="14" fill="#2563eb" opacity=".16" />
            <circle r="7" fill="#2563eb" stroke="white" strokeWidth="3" />
          </g>
        ))}
        <Plane
          x="201"
          y="16"
          size="38"
          color="#2563eb"
          fill="#2563eb"
          transform="rotate(47 220 35)"
        />
        <g
          stroke="#5794dc"
          strokeWidth="5"
          strokeLinejoin="round"
          opacity=".58"
        >
          <path d="M419 260l32-113h35l24 113m-151-113h185M484 244V99l-125 48h185l-60-48m-33 48V99l33 48m-33-48l-54 48" />
          <path d="M523 148v36m12-36v36" strokeWidth="2" />
          <rect
            x="505"
            y="182"
            width="48"
            height="20"
            fill="#80b5ed"
            stroke="none"
          />
        </g>
        <path d="M18 256h542" stroke="#67a6e9" strokeWidth="2" />
        <g transform="translate(37 0)">
          <path
            d="M54 228v-76h72v76m-48-76v-45h6v45"
            fill="#fff"
            stroke="#9ebfea"
            strokeWidth="2"
          />
          <path
            d="M44 146h94v12H44zM60 171h60M60 187h60M60 203h60"
            stroke="#264878"
            strokeWidth="7"
            strokeDasharray="9 4"
          />
          <path d="M44 145h94M71 118h22" stroke="#2563eb" strokeWidth="5" />
          <path d="M23 205v-40h24v40" fill="#21468f" />
          <path d="M23 172h24" stroke="#24bfb4" strokeWidth="8" />
          {["#2463e8", "#22baae", "#77a8fb", "#144baf", "#13a79a"].map(
            (color, i, arr) => (
              <g key={color} transform={`translate(${135 + i * 62} 200)`}>
                <use href="#cargo" color={color} />
                <use href="#cargo" y="-27" color={arr[(i + 2) % 5]} />
                {i < 4 && (
                  <use href="#cargo" y="-54" color={arr[(i + 1) % 5]} />
                )}
                {i === 1 && <use href="#cargo" y="-81" color="#326df5" />}
              </g>
            ),
          )}
          <path d="M0 212h58l17 14h300l26-20h84l-46 66H38Z" fill="url(#hull)" />
          <path d="M38 272l-11-17h420l-8 17Z" fill="#0ea5a1" />
          <path d="M485 206l-46 66h-54l16-66Z" fill="#397df1" />
          <path d="M401 206h84" stroke="#152e66" strokeWidth="5" />
          <path d="M418 219h26m-30 10h18" stroke="white" strokeWidth="4" />
          <path
            d="M97 239h54"
            stroke="#6c9dff"
            strokeWidth="4"
            strokeDasharray="8 6"
          />
        </g>
        <path
          d="M19 273h530M51 286h181m145 0h143m-358 15h258"
          stroke="#65a4ec"
          strokeWidth="5"
          strokeLinecap="round"
          opacity=".62"
        />
        <path
          d="M249 286h107m-113 27h77"
          stroke="#15aaae"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
