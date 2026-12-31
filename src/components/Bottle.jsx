import { AnimatePresence, motion } from "framer-motion";
import { FLAVORS } from "../data";

const EASE = [0.22, 1, 0.36, 1];

const BOTTLE_PATH =
  "M108 72L108 126C108 148 54 164 46 218L46 560C46 585 63 598 89 598L211 598C237 598 254 585 254 560L254 218C246 164 192 148 192 126L192 72Z";

const CAP_PATH =
  "M104 42C104 28 114 22 126 22L174 22C186 22 196 28 196 42L196 75C196 79.4 192.6 82 188 82L112 82C107.4 82 104 79.4 104 75Z";

const LABEL_PATH = "M50 354Q150 374 250 354L250 470Q150 490 50 470Z";

const SVG_ORIGIN = { transformBox: "fill-box", transformOrigin: "center" };

const CONTENT_VARIANTS = {
  enter: (dir) => ({ opacity: 0, x: dir * 24, scaleX: 0.9 }),
  center: {
    opacity: 1,
    x: 0,
    scaleX: 1,
    transition: { duration: 0.72, ease: EASE },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir * -24,
    scaleX: 0.9,
    transition: { duration: 0.44, ease: EASE },
  }),
};

const LABEL_VARIANTS = {
  enter: (dir) => ({ opacity: 0, x: dir * 28, scaleX: 0.88 }),
  center: {
    opacity: 1,
    x: 0,
    scaleX: 1,
    transition: { duration: 0.72, ease: EASE, delay: 0.04 },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir * -28,
    scaleX: 0.88,
    transition: { duration: 0.44, ease: EASE },
  }),
};

const CAP_RIBS = [114, 123.5, 133, 142.5, 152, 161.5, 171, 180.5];

function LabelArt({ type, accent }) {
  if (type === "almond") {
    return (
      <g>
        <path
          d="M0 -13C7 -9 11 -1 8 7C6 11 2 13 0 13C-2 13 -6 11 -8 7C-11 -1 -7 -9 0 -13Z"
          fill="#E8C99F"
          stroke={accent}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M0 -8C-1.5 -1 1.5 6 0 10M-4 -5C-6 0 -5 5 -3 8M4 -5C6 0 5 5 3 8"
          fill="none"
          stroke={accent}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>
    );
  }

  if (type === "hazelnut") {
    return (
      <g>
        <path
          d="M0 -13C8 -9 12 -1 8 8C5 13 -5 13 -8 8C-12 -1 -8 -9 0 -13Z"
          fill="#D9BB91"
          stroke={accent}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M0 -14C-3 -10 -6 -7 -9 -5C-5 -3 -2 -4 0 -6C2 -4 5 -3 9 -5C6 -7 3 -10 0 -14Z"
          fill={accent}
          opacity="0.78"
        />
        <path
          d="M-4 2C-5 4 -3 7 -1 8M3 -1C5 1 5 4 3 7"
          fill="none"
          stroke={accent}
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>
    );
  }

  return (
    <g>
      <path
        d="M-11 1C-12 -7 -4 -11 0 -5C4 -11 12 -7 11 1C11 9 5 13 0 9C-5 13 -11 9 -11 1Z"
        fill="#CDB99F"
        stroke={accent}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M-6 -2C-7 1 -5 5 -3 5M-2 -4C-3 1 -1 5 0 6M6 -2C7 1 5 5 3 5M2 -4C3 1 1 5 0 6"
        fill="none"
        stroke={accent}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.78"
      />
    </g>
  );
}

function LabelContent({ flavor }) {
  const { label } = flavor;

  return (
    <>
      <path d={LABEL_PATH} fill={label.bg} />
      <path d={LABEL_PATH} fill="url(#label-shade)" />

      <text
        x="150"
        y="382"
        textAnchor="middle"
        fontFamily="Manrope, 'Helvetica Neue', Arial, sans-serif"
        fontSize="7.2"
        fontWeight="800"
        letterSpacing="3.2"
        fill={label.accent}
      >
        MELLOW
      </text>
      <path
        d="M86 379H115M185 379H214"
        fill="none"
        stroke={label.accent}
        strokeWidth="0.8"
        strokeOpacity="0.34"
        strokeLinecap="round"
      />

      <text
        fontFamily="Montserrat, 'Helvetica Neue', Arial, sans-serif"
        fontSize={label.titleSize}
        fontWeight="900"
        letterSpacing={label.titleSpacing}
        fill={label.accent}
      >
        <textPath
          href={`#label-arc-${flavor.id}`}
          startOffset="50%"
          textAnchor="middle"
        >
          {`${flavor.word} MILK`.toUpperCase()}
        </textPath>
      </text>

      <g transform="translate(150 438)">
        <LabelArt type={flavor.id} accent={label.accent} />
      </g>

      <text
        x="150"
        y="469"
        textAnchor="middle"
        fontFamily="Manrope, 'Helvetica Neue', Arial, sans-serif"
        fontSize="8.8"
        fontWeight="700"
        letterSpacing="0.8"
        fill={label.accent}
        opacity="0.9"
      >
        0.5 liter
      </text>

      <path
        d={LABEL_PATH}
        fill="none"
        stroke="#3C2C18"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
    </>
  );
}

export default function Bottle({ flavor, direction }) {
  return (
    <div className="bottle-wrap" aria-hidden="true">
      <div className="bottle-shadow" />
      <div className="bottle-contact-shadow" />

      <svg
        viewBox="0 0 300 640"
        className="bottle-svg"
        role="presentation"
        focusable="false"
      >
        <defs>
          <linearGradient id="glass-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.44" />
            <stop offset="0.12" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="0.42" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="0.72" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="0.9" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="1" stopColor="#2A241B" stopOpacity="0.08" />
          </linearGradient>

          <linearGradient id="rim-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="0.2" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.42" />
            <stop offset="0.82" stopColor="#FFFFFF" stopOpacity="0.15" />
            <stop offset="1" stopColor="#231E17" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id="cap-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#403E3A" />
            <stop offset="0.16" stopColor="#252421" />
            <stop offset="0.46" stopColor="#111110" />
            <stop offset="0.8" stopColor="#0A0A09" />
            <stop offset="1" stopColor="#2B2A27" />
          </linearGradient>

          <linearGradient id="liquid-shade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#2E2318" stopOpacity="0.22" />
            <stop offset="0.1" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="0.24" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.62" stopColor="#000000" stopOpacity="0" />
            <stop offset="0.88" stopColor="#1F1810" stopOpacity="0.1" />
            <stop offset="1" stopColor="#1F1810" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="liquid-depth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2A2015" stopOpacity="0" />
            <stop offset="0.78" stopColor="#2A2015" stopOpacity="0.03" />
            <stop offset="1" stopColor="#2A2015" stopOpacity="0.24" />
          </linearGradient>

          <linearGradient id="label-shade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3A2A16" stopOpacity="0.2" />
            <stop offset="0.09" stopColor="#3A2A16" stopOpacity="0.05" />
            <stop offset="0.2" stopColor="#FFFFFF" stopOpacity="0.24" />
            <stop offset="0.34" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.72" stopColor="#3A2A16" stopOpacity="0" />
            <stop offset="0.92" stopColor="#3A2A16" stopOpacity="0.08" />
            <stop offset="1" stopColor="#3A2A16" stopOpacity="0.22" />
          </linearGradient>

          {FLAVORS.map((item) => (
            <linearGradient
              key={item.id}
              id={`milk-${item.id}`}
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              {item.milkStops.map(([offset, color]) => (
                <stop key={offset} offset={offset} stopColor={color} />
              ))}
            </linearGradient>
          ))}

          <pattern
            id="nut-pattern-almond"
            width="56"
            height="56"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(18)"
          >
            <ellipse
              cx="14"
              cy="16"
              rx="5"
              ry="9"
              fill="#B98655"
              opacity="0.22"
              transform="rotate(32 14 16)"
            />
            <ellipse
              cx="41"
              cy="42"
              rx="4.2"
              ry="8"
              fill="#FFFDF7"
              opacity="0.6"
              transform="rotate(-28 41 42)"
            />
            <circle cx="43" cy="12" r="1.8" fill="#B98655" opacity="0.24" />
          </pattern>

          <pattern
            id="nut-pattern-hazelnut"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-12)"
          >
            <circle
              cx="15"
              cy="17"
              r="5.5"
              fill="none"
              stroke="#7D8556"
              strokeWidth="2"
              opacity="0.23"
            />
            <path
              d="M34 36C39 30 46 30 51 36C46 42 39 42 34 36Z"
              fill="#8D9663"
              opacity="0.26"
            />
            <circle cx="44" cy="12" r="1.8" fill="#747C4D" opacity="0.26" />
          </pattern>

          <pattern
            id="nut-pattern-walnut"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(14)"
          >
            <path
              d="M8 18C13 9 23 9 28 18M12 24C15 19 21 19 24 24"
              fill="none"
              stroke="#7B8B9C"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.3"
            />
            <path
              d="M36 44C41 35 51 35 56 44M40 50C43 45 49 45 52 50"
              fill="none"
              stroke="#7B8B9C"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.3"
            />
            <circle cx="46" cy="12" r="2" fill="#7B8B9C" opacity="0.26" />
          </pattern>

          <filter id="soft-1" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1" />
          </filter>
          <filter id="soft-3" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3" />
          </filter>

          <clipPath id="bottle-clip">
            <path d={BOTTLE_PATH} />
          </clipPath>
          <clipPath id="cap-clip">
            <path d={CAP_PATH} />
          </clipPath>

          {FLAVORS.map((item) => (
            <path
              key={item.id}
              id={`label-arc-${item.id}`}
              d="M64 398Q150 420 236 398"
            />
          ))}
        </defs>

        {/* Glass interior, milk and reflections */}
        <g clipPath="url(#bottle-clip)">
          <rect x="36" y="66" width="228" height="544" fill="url(#glass-body)" />

          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.g
              key={flavor.id}
              custom={direction}
              variants={CONTENT_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              style={SVG_ORIGIN}
            >
              <rect
                x="40"
                y="174"
                width="220"
                height="432"
                fill={`url(#milk-${flavor.id})`}
              />
              <rect
                x="40"
                y="174"
                width="220"
                height="432"
                fill={`url(#${flavor.patternId})`}
              />
              <ellipse
                cx="150"
                cy="175"
                rx="112"
                ry="11"
                fill={flavor.surface}
              />
              <ellipse
                cx="150"
                cy="175"
                rx="112"
                ry="11"
                fill="none"
                stroke={flavor.surfaceEdge}
                strokeWidth="1.5"
                opacity="0.58"
              />
              <rect
                x="40"
                y="174"
                width="220"
                height="432"
                fill="url(#liquid-shade)"
              />
              <rect
                x="40"
                y="174"
                width="220"
                height="432"
                fill="url(#liquid-depth)"
              />
              <path
                d="M70 181Q150 190 230 181"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.55"
              />
            </motion.g>
          </AnimatePresence>

          <path
            d="M64 236C60 298 60 482 66 548"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeOpacity="0.6"
            filter="url(#soft-1)"
          />
          <path
            d="M78 226C76 290 76 470 80 544"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.24"
          />
          <path
            d="M235 254C238 320 238 462 234 526"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.42"
            filter="url(#soft-1)"
          />
          <path
            d="M84 212C94 184 112 168 136 158"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
          <path
            d="M218 206C210 184 194 170 178 160"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.3"
          />
          <path
            d="M121 92L121 142"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.42"
          />
        </g>

        {/* Glass silhouette */}
        <path
          d={BOTTLE_PATH}
          fill="none"
          stroke="#6D6354"
          strokeOpacity="0.42"
          strokeWidth="1.3"
        />

        {/* Glass lip and shadow below the cap */}
        <rect
          x="100"
          y="64"
          width="100"
          height="26"
          rx="11"
          fill="url(#rim-fill)"
          stroke="#74695B"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect
          x="110"
          y="86"
          width="80"
          height="7"
          rx="3.5"
          fill="#000000"
          opacity="0.08"
          filter="url(#soft-3)"
        />

        {/* Wrapped paper label */}
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.g
            key={flavor.id}
            custom={direction}
            variants={LABEL_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            style={SVG_ORIGIN}
          >
            <LabelContent flavor={flavor} />
          </motion.g>
        </AnimatePresence>

        {/* Black cap */}
        <path d={CAP_PATH} fill="url(#cap-fill)" />
        <g clipPath="url(#cap-clip)">
          {CAP_RIBS.map((x) => (
            <rect
              key={x}
              x={x}
              y="27"
              width="3"
              height="48"
              rx="1.5"
              fill="#FFFFFF"
              opacity="0.06"
            />
          ))}
          <rect
            x="109"
            y="30"
            width="9"
            height="40"
            rx="4.5"
            fill="#FFFFFF"
            opacity="0.13"
          />
          <rect
            x="104"
            y="22"
            width="92"
            height="11"
            fill="#FFFFFF"
            opacity="0.04"
          />
        </g>
        <path
          d={CAP_PATH}
          fill="none"
          stroke="#000000"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect
          x="103"
          y="76"
          width="94"
          height="4"
          rx="2"
          fill="#0B0B0A"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
