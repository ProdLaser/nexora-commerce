export default function ProductVisual({ visual }: { visual: string }) {
  return (
    <svg
      viewBox="0 0 300 240"
      className="product-visual"
      aria-hidden="true"
    >
      {visual === "headphones" && (
        <>
          <path
            d="M72 130 V100 A78 78 0 0 1 228 100 V130"
            fill="none"
            stroke="#202226"
            strokeWidth="23"
            strokeLinecap="round"
          />
          <path
            d="M78 95 A72 72 0 0 1 222 95"
            fill="none"
            stroke="#555962"
            strokeWidth="5"
          />
          <rect
            x="48" y="117" width="58" height="91"
            rx="25" fill="#282b30"
          />
          <rect
            x="194" y="117" width="58" height="91"
            rx="25" fill="#282b30"
          />
          <rect
            x="86" y="128" width="25" height="69"
            rx="12" fill="#111215"
          />
          <rect
            x="189" y="128" width="25" height="69"
            rx="12" fill="#111215"
          />
          <path
            d="M58 140 V185 M242 140 V185"
            stroke="#70747b"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}

      {visual === "watch" && (
        <>
          <rect
            x="121" y="8" width="58" height="224"
            rx="23" fill="#555d55"
          />
          <rect
            x="92" y="61" width="116" height="118"
            rx="29" fill="#888e8b"
          />
          <rect
            x="99" y="68" width="102" height="104"
            rx="23" fill="#111714"
          />
          <circle
            cx="150" cy="120" r="34"
            fill="none" stroke="#313a34"
            strokeWidth="5"
          />
          <path
            d="M150 86 A34 34 0 1 1 117 130"
            fill="none" stroke="#b9ed72"
            strokeWidth="5" strokeLinecap="round"
          />
          <text
            x="150" y="126" fill="white"
            textAnchor="middle" fontSize="20"
            fontWeight="700"
          >
            10:09
          </text>
          <rect
            x="208" y="94" width="8" height="25"
            rx="4" fill="#777d78"
          />
        </>
      )}

      {visual === "hoodie" && (
        <>
          <path
            d="M114 57 Q112 16 150 15 Q188 16 186 57
               L224 75 L263 155 L220 177
               L200 138 V221 H100 V138
               L80 177 L37 155 L76 75 Z"
            fill="#756b60"
            stroke="#62584f"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M127 57 Q122 31 150 30 Q178 31 173 57
               L150 82 Z"
            fill="#4d453e"
          />
          <path
            d="M142 80 V116 M158 80 V116"
            stroke="#c6bdb2"
            strokeWidth="3"
          />
          <path
            d="M123 165 H177 L186 193 H114 Z"
            fill="#6a6056"
            stroke="#62584f"
            strokeWidth="2"
          />
          <path
            d="M100 210 H200"
            stroke="#62584f"
            strokeWidth="3"
          />
        </>
      )}

      {visual === "lamp" && (
        <>
          <ellipse
            cx="150" cy="217" rx="77" ry="10"
            fill="#b5a898"
          />
          <rect
            x="81" y="201" width="138" height="13"
            rx="6" fill="#34302c"
          />
          <path
            d="M150 204 V91 Q150 49 190 49"
            fill="none"
            stroke="#34302c"
            strokeWidth="13"
          />
          <path
            d="M147 51 Q190 8 233 51 L249 100
               H131 Z"
            fill="#a7906e"
          />
          <ellipse
            cx="190" cy="100" rx="59" ry="8"
            fill="#f6dca7"
          />
        </>
      )}

      {visual === "speaker" && (
        <>
          <rect
            x="54" y="56" width="192" height="134"
            rx="30" fill="#242b31"
          />
          <rect
            x="65" y="68" width="170" height="110"
            rx="24" fill="#414b54"
          />
          {Array.from({ length: 11 }).map((_, row) =>
            Array.from({ length: 19 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={78 + col * 8}
                cy={83 + row * 8}
                r="1.9"
                fill="#21282e"
              />
            ))
          )}
          <rect
            x="123" y="49" width="54" height="8"
            rx="4" fill="#59636c"
          />
          <rect
            x="136" y="113" width="28" height="16"
            rx="3" fill="#a9c6d8"
          />
          <text
            x="150" y="124" fontSize="8"
            fill="#26333c" textAnchor="middle"
            fontWeight="700"
          >
            NX
          </text>
        </>
      )}

      {visual === "classic-watch" && (
        <>
          <rect
            x="122" y="4" width="56" height="232"
            rx="16" fill="#655548"
          />
          <circle
            cx="150" cy="120" r="63"
            fill="#b6a38a"
          />
          <circle
            cx="150" cy="120" r="56"
            fill="#f7f4ea"
          />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="150" y1="70"
              x2="150" y2="79"
              stroke="#7b7061"
              strokeWidth="3"
              transform={`rotate(${i * 30} 150 120)`}
            />
          ))}
          <path
            d="M150 120 L150 88 M150 120 L180 135"
            stroke="#302d28"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="150" cy="120" r="5" fill="#302d28" />
          <rect
            x="211" y="111" width="9" height="18"
            rx="3" fill="#a8957e"
          />
        </>
      )}
    </svg>
  );
}
