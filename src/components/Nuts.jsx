import { useId } from "react";

function useAssetId() {
  return useId().replace(/:/g, "");
}

/* ---------------------------------- Almond --------------------------------- */

const ALMOND_BODY =
  "M90 9C122 30 151 82 147 141C144 192 118 226 90 232C62 226 36 192 33 141C29 82 58 30 90 9Z";

export function Almond({ className = "" }) {
  const uid = useAssetId();
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 180 240"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id("skin")} cx="42%" cy="30%" r="82%">
          <stop offset="0" stopColor="#E2AA72" />
          <stop offset="0.4" stopColor="#BE7E4B" />
          <stop offset="0.8" stopColor="#985930" />
          <stop offset="1" stopColor="#77411F" />
        </radialGradient>
        <linearGradient id={id("side")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3E1C09" stopOpacity="0" />
          <stop offset="0.58" stopColor="#3E1C09" stopOpacity="0.04" />
          <stop offset="1" stopColor="#331607" stopOpacity="0.48" />
        </linearGradient>
        <linearGradient id={id("tip")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4CB9D" stopOpacity="0.36" />
          <stop offset="0.45" stopColor="#F4CB9D" stopOpacity="0" />
          <stop offset="1" stopColor="#3B1A08" stopOpacity="0.22" />
        </linearGradient>
        <filter id={id("soft")} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <clipPath id={id("clip")}>
          <path d={ALMOND_BODY} />
        </clipPath>
      </defs>

      <path d={ALMOND_BODY} fill={`url(#${id("skin")})`} />

      <g clipPath={`url(#${id("clip")})`}>
        <path
          d="M87 28C94 84 88 160 90 220"
          fill="none"
          stroke="#713B1A"
          strokeWidth="2.4"
          strokeOpacity="0.34"
        />
        <path
          d="M68 48C46 92 43 150 61 197"
          fill="none"
          stroke="#FFD3A4"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeOpacity="0.34"
        />
        <path
          d="M78 42C58 90 53 147 68 195"
          fill="none"
          stroke="#763F1C"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.28"
        />
        <path
          d="M108 44C133 90 139 148 120 198"
          fill="none"
          stroke="#693416"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.3"
        />
        <path
          d="M124 60C142 99 143 143 129 184"
          fill="none"
          stroke="#FFD4A6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.3"
        />
        <path
          d="M50 108C62 113 72 113 84 108"
          fill="none"
          stroke="#7B431F"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.25"
        />
        <path
          d="M134 122C143 126 151 125 158 120"
          fill="none"
          stroke="#6D3818"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.26"
        />
        <path
          d="M58 164C68 169 76 169 86 165"
          fill="none"
          stroke="#7B431F"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.23"
        />
        <path
          d="M104 190C112 194 120 192 128 186"
          fill="none"
          stroke="#6D3818"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.24"
        />

        <ellipse
          cx="113"
          cy="84"
          rx="2.2"
          ry="4.2"
          fill="#5C2E13"
          opacity="0.3"
          transform="rotate(22 113 84)"
        />
        <ellipse
          cx="55"
          cy="138"
          rx="2"
          ry="3.8"
          fill="#5C2E13"
          opacity="0.28"
          transform="rotate(-12 55 138)"
        />
        <ellipse
          cx="129"
          cy="154"
          rx="2"
          ry="3.6"
          fill="#5C2E13"
          opacity="0.28"
          transform="rotate(18 129 154)"
        />
        <ellipse
          cx="74"
          cy="190"
          rx="1.8"
          ry="3.4"
          fill="#5C2E13"
          opacity="0.26"
          transform="rotate(-16 74 190)"
        />

        <ellipse
          cx="68"
          cy="93"
          rx="11"
          ry="42"
          fill="#FFE2BC"
          opacity="0.34"
          filter={`url(#${id("soft")})`}
          transform="rotate(14 68 93)"
        />

        <rect x="0" y="0" width="180" height="240" fill={`url(#${id("side")})`} />
        <rect x="0" y="0" width="180" height="240" fill={`url(#${id("tip")})`} />
      </g>

      <path
        d={ALMOND_BODY}
        fill="none"
        stroke="#5B3118"
        strokeOpacity="0.38"
        strokeWidth="1.4"
      />
    </svg>
  );
}

/* ------------------------------ Hazelnut, whole ----------------------------- */

const HAZELNUT_BODY =
  "M100 10C112 28 133 41 151 63C171 88 180 118 172 149C163 180 133 197 100 197C67 197 37 180 28 149C20 118 29 88 49 63C67 41 88 28 100 10Z";

const HAZELNUT_CAP =
  "M100 10C89 27 70 45 49 63C62 73 82 68 100 57C118 68 138 73 151 63C130 45 111 27 100 10Z";

export function HazelnutWhole({ className = "" }) {
  const uid = useAssetId();
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 200 205"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id("shell")} cx="40%" cy="34%" r="82%">
          <stop offset="0" stopColor="#CB8C58" />
          <stop offset="0.38" stopColor="#A6653A" />
          <stop offset="0.76" stopColor="#814B29" />
          <stop offset="1" stopColor="#5F341C" />
        </radialGradient>
        <linearGradient id={id("cap")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DDB783" />
          <stop offset="0.55" stopColor="#BC9160" />
          <stop offset="1" stopColor="#93683F" />
        </linearGradient>
        <linearGradient id={id("side")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#321808" stopOpacity="0" />
          <stop offset="0.58" stopColor="#321808" stopOpacity="0.04" />
          <stop offset="1" stopColor="#2A1306" stopOpacity="0.46" />
        </linearGradient>
        <linearGradient id={id("depth")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#220F05" stopOpacity="0" />
          <stop offset="0.7" stopColor="#220F05" stopOpacity="0.04" />
          <stop offset="1" stopColor="#220F05" stopOpacity="0.34" />
        </linearGradient>
        <filter id={id("soft")} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <clipPath id={id("bodyClip")}>
          <path d={HAZELNUT_BODY} />
        </clipPath>
        <clipPath id={id("capClip")}>
          <path d={HAZELNUT_CAP} />
        </clipPath>
      </defs>

      <path d={HAZELNUT_BODY} fill={`url(#${id("shell")})`} />

      <g clipPath={`url(#${id("bodyClip")})`}>
        <path
          d="M60 82C46 110 46 140 62 166"
          fill="none"
          stroke="#FFD2A1"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.34"
        />
        <path
          d="M76 76C62 108 60 146 78 180"
          fill="none"
          stroke="#5A2F18"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.3"
        />
        <path
          d="M90 74C84 112 84 154 93 188"
          fill="none"
          stroke="#F1BE8C"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.25"
        />
        <path
          d="M118 78C136 108 140 146 124 180"
          fill="none"
          stroke="#542B15"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.3"
        />
        <path
          d="M140 86C156 112 158 144 146 168"
          fill="none"
          stroke="#F6C797"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.27"
        />
        <path
          d="M52 120C63 126 72 126 83 120"
          fill="none"
          stroke="#572C16"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.25"
        />
        <path
          d="M122 136C135 142 146 140 158 132"
          fill="none"
          stroke="#572C16"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.25"
        />
        <ellipse
          cx="132"
          cy="96"
          rx="2.2"
          ry="4.2"
          fill="#4E2813"
          opacity="0.3"
          transform="rotate(22 132 96)"
        />
        <ellipse
          cx="70"
          cy="150"
          rx="2"
          ry="3.8"
          fill="#4E2813"
          opacity="0.28"
          transform="rotate(-18 70 150)"
        />
        <ellipse
          cx="112"
          cy="170"
          rx="1.9"
          ry="3.5"
          fill="#4E2813"
          opacity="0.25"
          transform="rotate(12 112 170)"
        />

        <ellipse
          cx="64"
          cy="103"
          rx="13"
          ry="36"
          fill="#FFE0B7"
          opacity="0.33"
          filter={`url(#${id("soft")})`}
          transform="rotate(18 64 103)"
        />

        <rect x="0" y="0" width="200" height="205" fill={`url(#${id("side")})`} />
        <rect x="0" y="0" width="200" height="205" fill={`url(#${id("depth")})`} />
      </g>

      <path d={HAZELNUT_CAP} fill={`url(#${id("cap")})`} />

      <g clipPath={`url(#${id("capClip")})`}>
        <path
          d="M72 62L86 38M84 66L97 40M96 64L105 40M108 66L108 38M120 66L114 40M132 64L122 40M143 62L130 38"
          fill="none"
          stroke="#704A29"
          strokeWidth="1.4"
          strokeOpacity="0.36"
          strokeLinecap="round"
        />
        <path
          d="M60 58C74 50 88 42 100 30"
          fill="none"
          stroke="#FFE8C4"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.36"
        />
      </g>

      <path
        d="M49 63C66 71 84 66 100 57C116 66 134 71 151 63"
        fill="none"
        stroke="#6E4828"
        strokeWidth="2.2"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      <path
        d={HAZELNUT_BODY}
        fill="none"
        stroke="#4E2B17"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />
      <path
        d={HAZELNUT_CAP}
        fill="none"
        stroke="#704A29"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/* ------------------------------ Hazelnut, half ------------------------------ */

const HALF_SHELL =
  "M110 8C158 8 202 46 208 98C212 148 172 192 112 192C54 192 12 150 12 98C12 48 58 8 110 8Z";

const HALF_FACE =
  "M110 24C150 24 186 56 190 100C194 142 160 176 112 176C64 176 28 144 28 100C28 58 68 24 110 24Z";

export function HazelnutHalf({ className = "" }) {
  const uid = useAssetId();
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 220 200"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id("shell")} cx="34%" cy="28%" r="84%">
          <stop offset="0" stopColor="#BE8251" />
          <stop offset="0.42" stopColor="#8E5A35" />
          <stop offset="0.8" stopColor="#6B4126" />
          <stop offset="1" stopColor="#51301B" />
        </radialGradient>
        <radialGradient id={id("face")} cx="44%" cy="38%" r="68%">
          <stop offset="0" stopColor="#FFFDF5" />
          <stop offset="0.45" stopColor="#F8EDD8" />
          <stop offset="0.82" stopColor="#E9D4B0" />
          <stop offset="1" stopColor="#D6BA8E" />
        </radialGradient>
        <radialGradient id={id("heart")} cx="42%" cy="36%" r="68%">
          <stop offset="0" stopColor="#FFFEF9" />
          <stop offset="0.7" stopColor="#FBF3E1" />
          <stop offset="1" stopColor="#E9D6B5" />
        </radialGradient>
        <radialGradient id={id("cavity")} cx="42%" cy="36%" r="72%">
          <stop offset="0" stopColor="#C79B6B" />
          <stop offset="0.55" stopColor="#AF7F50" />
          <stop offset="1" stopColor="#8D6039" />
        </radialGradient>
        <filter id={id("soft")} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id={id("faceClip")}>
          <path d={HALF_FACE} />
        </clipPath>
      </defs>

      <path d={HALF_SHELL} fill={`url(#${id("shell")})`} />
      <path
        d="M30 70C50 36 84 18 122 20"
        fill="none"
        stroke="#E6B17E"
        strokeWidth="4"
        strokeLinecap="round"
        strokeOpacity="0.32"
        filter={`url(#${id("soft")})`}
      />
      <path d={HALF_FACE} fill={`url(#${id("face")})`} />

      <g clipPath={`url(#${id("faceClip")})`}>
        <path
          d="M110 42C142 42 166 66 166 98C166 130 142 152 111 152C80 152 54 130 54 98C54 66 78 42 110 42Z"
          fill={`url(#${id("heart")})`}
          opacity="0.82"
        />

        <path
          d="M110 32C72 34 38 60 36 100C34 142 66 168 110 168C154 168 186 142 184 100"
          fill="none"
          stroke="#C5A373"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        <path
          d="M96 46C64 53 50 78 54 104C58 131 79 146 104 145"
          fill="none"
          stroke="#C9A878"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />
        <path
          d="M124 46C156 53 170 78 166 104C162 131 141 146 116 145"
          fill="none"
          stroke="#C9A878"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />
        <path
          d="M110 58C138 58 156 78 156 103C156 128 136 146 110 146C84 146 64 128 64 103C64 78 82 58 110 58Z"
          fill="none"
          stroke="#D3B688"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.52"
        />
        <path
          d="M84 72C68 84 62 103 68 120C74 136 90 144 104 140"
          fill="none"
          stroke="#DCC29A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.62"
        />
        <path
          d="M134 70C150 80 158 96 154 112"
          fill="none"
          stroke="#E1C8A2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        <ellipse cx="110" cy="108" rx="27" ry="22" fill={`url(#${id("cavity")})`} />
        <ellipse cx="110" cy="108" rx="17" ry="13" fill="#96673D" opacity="0.72" />
        <path
          d="M94 99C98 92 110 89 121 93"
          fill="none"
          stroke="#E5C59B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />

        <path
          d="M70 54C52 72 44 98 48 122"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="7"
          strokeLinecap="round"
          strokeOpacity="0.5"
          filter={`url(#${id("soft")})`}
        />
      </g>

      <path
        d={HALF_FACE}
        fill="none"
        stroke="#6A4328"
        strokeOpacity="0.42"
        strokeWidth="2"
      />
      <path
        d={HALF_SHELL}
        fill="none"
        stroke="#492A17"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/* ---------------------------------- Walnut --------------------------------- */

const WALNUT_BODY =
  "M125 34C104 12 64 14 42 42C18 74 24 122 50 150C72 174 102 180 125 168C148 180 178 174 200 150C226 122 232 74 208 42C186 14 146 12 125 34Z";

export function WalnutKernel({ className = "" }) {
  const uid = useAssetId();
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 250 210"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id("skin")} cx="40%" cy="30%" r="84%">
          <stop offset="0" stopColor="#F2CB96" />
          <stop offset="0.36" stopColor="#DDA76C" />
          <stop offset="0.72" stopColor="#C08952" />
          <stop offset="1" stopColor="#976237" />
        </radialGradient>
        <linearGradient id={id("side")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4A2A12" stopOpacity="0" />
          <stop offset="0.5" stopColor="#4A2A12" stopOpacity="0.02" />
          <stop offset="1" stopColor="#3D210D" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id={id("depth")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A1F0C" stopOpacity="0" />
          <stop offset="0.68" stopColor="#3A1F0C" stopOpacity="0.03" />
          <stop offset="1" stopColor="#3A1F0C" stopOpacity="0.26" />
        </linearGradient>
        <filter id={id("soft")} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <clipPath id={id("clip")}>
          <path d={WALNUT_BODY} />
        </clipPath>
      </defs>

      <path d={WALNUT_BODY} fill={`url(#${id("skin")})`} />

      <g clipPath={`url(#${id("clip")})`}>
        <ellipse
          cx="84"
          cy="72"
          rx="58"
          ry="48"
          fill="#FFE7BF"
          opacity="0.32"
          filter={`url(#${id("soft")})`}
        />

        <path
          d="M125 34C121 66 129 96 124 126C121 144 125 156 125 168"
          fill="none"
          stroke="#7D4D29"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />

        {/* Left lobe folds */}
        <path
          d="M62 55C84 60 98 76 90 96C82 114 92 128 110 134"
          fill="none"
          stroke="#89582F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.62"
        />
        <path
          d="M44 85C66 89 74 104 68 120C62 134 78 146 96 146"
          fill="none"
          stroke="#89582F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <path
          d="M90 46C100 58 106 72 102 86C98 98 104 106 112 110"
          fill="none"
          stroke="#86552D"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeOpacity="0.56"
        />
        <path
          d="M58 139C66 143 72 152 84 157"
          fill="none"
          stroke="#86552D"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeOpacity="0.56"
        />
        <path
          d="M103 159C108 163 113 163 118 160"
          fill="none"
          stroke="#86552D"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />

        {/* Right lobe folds */}
        <path
          d="M188 55C166 60 152 76 160 96C168 114 158 128 140 134"
          fill="none"
          stroke="#89582F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.62"
        />
        <path
          d="M206 85C184 89 176 104 182 120C188 134 172 146 154 146"
          fill="none"
          stroke="#89582F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <path
          d="M160 46C150 58 144 72 148 86C152 98 146 106 138 110"
          fill="none"
          stroke="#86552D"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeOpacity="0.56"
        />
        <path
          d="M192 139C184 143 178 152 166 157"
          fill="none"
          stroke="#86552D"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeOpacity="0.56"
        />
        <path
          d="M147 159C142 163 137 163 132 160"
          fill="none"
          stroke="#86552D"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />

        {/* Light catching the folds */}
        <path
          d="M72 64C86 70 92 83 88 96"
          fill="none"
          stroke="#FFE7C1"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.58"
        />
        <path
          d="M52 93C64 97 70 107 66 118"
          fill="none"
          stroke="#FFE7C1"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeOpacity="0.48"
        />
        <path
          d="M178 64C164 70 158 83 162 96"
          fill="none"
          stroke="#FFE7C1"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeOpacity="0.42"
        />
        <path
          d="M198 93C186 97 180 107 184 118"
          fill="none"
          stroke="#FFE7C1"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity="0.38"
        />
        <path
          d="M92 54C99 64 103 74 100 85"
          fill="none"
          stroke="#FFE7C1"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.48"
        />
        <path
          d="M100 143C106 139 114 139 120 143"
          fill="none"
          stroke="#F3CA97"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.36"
        />

        <rect x="0" y="0" width="250" height="210" fill={`url(#${id("side")})`} />
        <rect x="0" y="0" width="250" height="210" fill={`url(#${id("depth")})`} />
      </g>

      <path
        d={WALNUT_BODY}
        fill="none"
        stroke="#7C4C27"
        strokeOpacity="0.42"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export const NUT_COMPONENTS = {
  almond: Almond,
  hazelnut: HazelnutWhole,
  "hazelnut-half": HazelnutHalf,
  walnut: WalnutKernel,
};
