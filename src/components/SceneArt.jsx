import { useId } from "react";

// رسومات أصلية مرسومة بالكود (SVG) خصيصاً للموقع

const SCENES = {
  home: "هضبة عالية وقت الغروب تحلق فوقها زواحف طائرة",
  1: "لندن ليلاً: أبنية وبرج ساعة ومصابيح الشارع",
  2: "مكتب مضاء بمصباح وعليه دفتر رسوم قديم",
  3: "قاعة محاضرات مزدحمة ومنصة مضاءة",
  4: "قارب في نهر وسط الغابة وخلفه الهضبة",
  5: "غابة على الهضبة فيها ديناصورات وزواحف طائرة",
  6: "ديناصور على ضفة بحيرة في ضوء القمر",
  7: "أكواخ فوق الأشجار وسط غابة كثيفة",
  8: "كهوف في الجرف وحيوان طويل العنق في البحيرة",
  9: "فتحة في الكهف يظهر منها القمر وبالون صغير",
  10: "قاعة في لندن يحلق فيها زاحف طائر صغير"
};

const at = (x, y, s = 1) => `translate(${x} ${y}) scale(${s})`;

function Sky({ id, colors }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {colors.map((c, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />)}
        </linearGradient>
      </defs>
      <rect width="800" height="300" fill={`url(#${id})`} />
    </>
  );
}

function Stars({ count = 34 }) {
  return Array.from({ length: count }, (_, i) => (
    <circle key={i} className="art-twinkle" style={{ animationDelay: `${(i % 9) * 0.37}s` }}
      cx={(i * 137) % 800} cy={(i * 61) % 130 + 8} r={i % 5 === 0 ? 2 : 1.2} fill="#fff" />
  ));
}

function Moon({ x, y, r = 30 }) {
  return (
    <g>
      <circle className="art-glow" cx={x} cy={y} r={r * 1.9} fill="#fff6d0" opacity="0.16" />
      <circle cx={x} cy={y} r={r} fill="#fff3c4" />
      <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#ecdca0" />
      <circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.12} fill="#ecdca0" />
    </g>
  );
}

function Cloud({ x, y, s = 1, o = 0.5, slow }) {
  return (
    <g className={slow ? "art-drift art-drift-slow" : "art-drift"}>
      <g transform={at(x, y, s)} fill="#fff" opacity={o}>
        <ellipse cx="0" cy="0" rx="52" ry="13" />
        <ellipse cx="-14" cy="-9" rx="24" ry="13" />
        <ellipse cx="16" cy="-7" rx="20" ry="10" />
      </g>
    </g>
  );
}

// زاحف طائر
function Flyer({ x, y, s = 1, color = "#2c2340", delay = 0 }) {
  return (
    <g transform={at(x, y, s)}>
      <g className="art-fly" style={{ animationDelay: `${delay}s` }}>
        <path className="art-wing" style={{ animationDelay: `${delay}s` }} fill={color}
          d="M0 0 C-14 -20 -34 -24 -60 -12 C-46 -12 -40 -6 -36 0 C-28 -6 -16 -4 -8 6 L0 10 L8 6 C16 -4 28 -6 36 0 C40 -6 46 -12 60 -12 C34 -24 14 -20 0 0 Z" />
        <path fill={color} d="M-3 2 L16 -8 L38 -9 L18 -3 L24 -1 L5 9 L-8 16 Z" />
      </g>
    </g>
  );
}

// سرب يعبر السماء من طرف المشهد إلى الطرف الآخر
function Soar({ y, s = 1, color, time = 14, delay = 0, back }) {
  return (
    <g className={back ? "art-soar art-soar-back" : "art-soar"}
      style={{ animationDuration: `${time}s`, animationDelay: `${delay}s` }}>
      <Flyer x={0} y={y} s={s} color={color} delay={delay} />
    </g>
  );
}

// يراعات مضيئة تصعد ببطء
function Fireflies({ count = 16 }) {
  return Array.from({ length: count }, (_, i) => (
    <circle key={i} className="art-firefly" style={{ animationDelay: `${-i * 0.7}s`, animationDuration: `${5 + (i % 4)}s` }}
      cx={(i * 211) % 780 + 10} cy={210 + (i * 37) % 84} r={i % 3 === 0 ? 3 : 2} fill="#ffe97a" />
  ));
}

function ShootingStar() {
  return (
    <g transform="translate(150 24) rotate(18)">
      <path className="art-shoot" d="M0 0 H70" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

// ديناصور طويل العنق
function LongNeck({ x, y, s = 1, color = "#33523f" }) {
  return (
    <g transform={at(x, y, s)} fill={color}>
      <ellipse cx="0" cy="0" rx="46" ry="24" />
      <g className="art-sway">
        <path d="M26 -6 C52 -20 52 -62 66 -78 C72 -86 90 -84 92 -76 C94 -69 82 -68 76 -68 C66 -54 70 -16 40 12 Z" />
      </g>
      <path d="M-38 -6 C-72 -2 -88 16 -108 22 C-80 24 -58 16 -34 14 Z" />
      <path d="M-28 14 h13 v30 h-13z M-6 18 h12 v28 h-12z M16 16 h13 v29 h-13z M32 8 h11 v30 h-11z" />
    </g>
  );
}

// ستيغوصور
function Plated({ x, y, s = 1, color = "#12261f" }) {
  return (
    <g transform={at(x, y, s)} fill={color}>
      <path d="M-70 14 C-58 -34 18 -48 54 -6 C66 6 80 8 92 4 C94 14 84 22 70 20 C54 22 40 22 30 18 L-36 20 C-54 22 -62 20 -70 14 Z" />
      <path d="M-70 12 C-92 8 -106 -2 -118 -14 L-108 -12 L-112 -26 L-100 -13 L-96 -24 L-90 -8 C-82 0 -72 2 -62 2 Z" />
      <path d="M-50 -10 l8 -26 14 18z M-28 -24 l11 -31 15 28z M0 -31 l14 -31 12 33z M26 -24 l15 -23 6 31z M45 -10 l15 -15 1 22z" />
      <path d="M-46 16 h13 v28 h-13z M-22 18 h12 v26 h-12z M16 18 h13 v26 h-13z M38 14 h11 v28 h-11z" />
    </g>
  );
}

function Palm({ x, y, s = 1, color = "#143d2c", delay = 0 }) {
  return (
    <g transform={at(x, y, s)}>
      <path d="M-5 90 C-2 55 -2 28 4 0 L10 0 C6 30 7 58 8 90 Z" fill={color} />
      <g className="art-sway" style={{ animationDelay: `${delay}s` }} fill={color}>
        <path d="M6 2 C-14 -24 -44 -22 -62 -4 C-38 -12 -18 -6 6 6 Z" />
        <path d="M6 2 C26 -26 56 -22 72 -2 C48 -12 28 -6 8 8 Z" />
        <path d="M6 4 C-10 4 -34 12 -42 34 C-26 20 -10 14 8 10 Z" />
        <path d="M8 4 C26 4 48 14 54 36 C38 21 22 14 6 10 Z" />
        <path d="M6 4 C2 -22 12 -40 30 -46 C18 -30 14 -14 12 6 Z" />
      </g>
    </g>
  );
}

function Hills({ color, d }) {
  return <path fill={color} d={d} />;
}

// الهضبة ذات الجدران الصخرية
function Plateau({ x = 0, y = 0, s = 1, rock = "#8c3b2e", shade = "#6d2b24", top = "#1f4a32" }) {
  return (
    <g transform={at(x, y, s)}>
      <path fill={rock} d="M0 190 L22 150 L30 62 L54 54 L66 36 L270 30 L292 48 L318 52 L330 140 L362 190 Z" />
      <path fill={shade} d="M70 54 l10 128 h14 L88 56z M146 48 l-8 140 h20 l-2 -140z M222 48 l12 138 h12 l-12 -138z M288 62 l4 124 h16 l-10 -122z" />
      <path fill={top} d="M30 62 C36 44 52 40 66 42 C74 22 96 20 108 32 C124 14 150 16 162 30 C180 14 210 18 220 32 C240 18 262 22 270 34 C292 30 318 42 318 54 C270 58 230 46 190 54 C150 62 100 46 30 62 Z" />
      <path fill={rock} d="M386 190 L394 92 L402 74 L426 74 L434 94 L440 190 Z" />
      <path fill={top} d="M392 78 C396 56 432 54 438 78 C424 82 408 72 392 78 Z" />
    </g>
  );
}

function Water({ y = 238, color = "#1d6f7c", shine = "#9fe0e6" }) {
  return (
    <>
      <rect y={y} width="800" height={300 - y} fill={color} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} className="art-ripple" style={{ animationDelay: `${i * 0.5}s` }}
          d={`M${40 + i * 112} ${y + 14 + (i % 3) * 15} q18 -5 36 0 t36 0`}
          fill="none" stroke={shine} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      ))}
    </>
  );
}

// أبنية المدينة، ويحدد الرقم 31 شكل النوافذ المضاءة
function City({ base = 270, color = "#141a33" }) {
  const heights = [92, 130, 74, 108, 150, 86, 118, 70, 138, 96, 124, 80];
  return heights.map((h, i) => (
    <g key={i}>
      <rect x={i * 68} y={base - h} width="62" height={h + 40} fill={color} />
      <path d={`M${i * 68} ${base - h} l31 -16 l31 16z`} fill={color} />
      {[0, 1, 2, 3, 4, 5].map((w) => (
        <rect key={w} className={(i + w) % 4 === 0 ? "art-twinkle" : undefined}
          x={i * 68 + 12 + (w % 2) * 24} y={base - h + 14 + Math.floor(w / 2) * 24}
          width="12" height="13" rx="2" fill={(i * 31 + w * 7) % 3 === 0 ? "#26305a" : "#ffd873"} />
      ))}
    </g>
  ));
}

function ClockTower({ x }) {
  return (
    <g transform={at(x, 0)}>
      <rect x="-24" y="74" width="48" height="226" fill="#0f1429" />
      <path d="M-30 74 L0 24 L30 74Z" fill="#0f1429" />
      <circle cx="0" cy="102" r="17" fill="#fff0bd" />
      <path d="M0 102 V90 M0 102 L9 107" stroke="#0f1429" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Lamp({ x }) {
  return (
    <g transform={at(x, 0)}>
      <rect x="-2.5" y="222" width="5" height="70" fill="#070a15" />
      <circle className="art-glow" cx="0" cy="216" r="26" fill="#ffd873" opacity="0.28" />
      <circle cx="0" cy="217" r="7" fill="#ffe9a3" />
    </g>
  );
}

function Audience({ color = "#241712" }) {
  return [0, 1, 2].map((row) =>
    Array.from({ length: 17 }, (_, i) => {
      const x = i * 50 + (row % 2) * 25;
      const y = 232 + row * 28;
      return (
        <g key={`${row}-${i}`} fill={color} opacity={0.75 + row * 0.12}>
          <circle cx={x} cy={y} r="11" />
          <path d={`M${x - 20} ${y + 40} c2 -36 38 -36 40 0z`} />
        </g>
      );
    })
  );
}

const ART = {
  home: (id) => (
    <>
      <Sky id={id} colors={["#2b2a63", "#7b3f77", "#e2725b", "#ffc07a"]} />
      <Stars count={22} />
      <ShootingStar />
      <g className="art-sunrise">
        <circle className="art-glow" cx="600" cy="170" r="92" fill="#ffd9a0" opacity="0.3" />
        <circle cx="600" cy="170" r="52" fill="#ffe3ae" />
      </g>
      <Cloud x={140} y={78} o={0.28} />
      <Cloud x={520} y={52} s={0.8} o={0.22} slow />
      <Hills color="#6b3f66" d="M0 220 Q130 160 250 205 T520 195 T800 190 V300 H0Z" />
      <Plateau x={90} y={62} s={0.98} />
      <Soar y={74} s={1.15} color="#140e26" time={13} delay={-5} />
      <Soar y={122} s={0.65} color="#140e26" time={17} delay={-11} />
      <Soar y={46} s={0.5} color="#140e26" time={21} delay={-3} back />
      <Hills color="#23503b" d="M0 252 Q90 214 190 248 T400 246 T610 240 T800 232 V300 H0Z" />
      <g className="art-walk"><LongNeck x={640} y={226} s={0.62} color="#17382a" /></g>
      <Hills color="#10291f" d="M0 282 Q120 252 260 280 T540 276 T800 266 V300 H0Z" />
      <Palm x={44} y={206} s={1.05} color="#0a1c15" />
      <Palm x={758} y={196} s={1.2} color="#0a1c15" delay={1.1} />
      <Fireflies count={22} />
    </>
  ),
  1: (id) => (
    <>
      <Sky id={id} colors={["#0b1030", "#2a3570", "#6a5a8e"]} />
      <Stars />
      <ShootingStar />
      <Moon x={660} y={66} />
      <Cloud x={250} y={72} o={0.16} />
      <City />
      <ClockTower x={236} />
      <rect y="270" width="800" height="30" fill="#0a0d1c" />
      <Lamp x={110} /><Lamp x={420} /><Lamp x={705} />
    </>
  ),
  2: (id) => (
    <>
      <Sky id={id} colors={["#2d1c16", "#4a2e22"]} />
      {[0, 1].map((shelf) => (
        <g key={shelf} transform={at(0, shelf * 66)}>
          {Array.from({ length: 15 }, (_, i) => (
            <rect key={i} x={36 + i * 15} y={34 + (i % 3) * 5} width="11" height={46 - (i % 3) * 5}
              fill={["#9b4a37", "#c58b3c", "#456b62", "#7a5b8c"][i % 4]} />
          ))}
          <rect x="28" y="80" width="248" height="7" fill="#7b4f33" />
        </g>
      ))}
      <path className="art-glow" d="M566 88 L440 232 H730 L632 88Z" fill="#ffe29a" opacity="0.2" />
      <path d="M558 94 q40 -52 82 0z" fill="#2f7a68" />
      <path d="M599 62 v-14 h60 v10 h-50 v4z" fill="#c9a055" />
      <rect x="0" y="228" width="800" height="72" fill="#7d4b2c" />
      <rect x="0" y="228" width="800" height="8" fill="#a56a41" />
      <g transform="translate(380 150) rotate(-4)">
        <path d="M-120 0 Q-60 -16 0 0 V96 Q-60 80 -120 96Z" fill="#f3e4bd" />
        <path d="M0 0 Q60 -16 120 0 V96 Q60 80 0 96Z" fill="#e9d6a8" />
        <path d="M-102 62 L-92 30 L-84 24 L-40 22 L-30 38 L-22 62Z" fill="none" stroke="#6b4a2f" strokeWidth="2.5" />
        <path d="M18 60 q14 -30 40 -22 q10 -22 24 -26 l12 4 -14 4 q-6 22 -14 34 v12 m-30 -4 v10 m-18 -12 q-12 8 -22 4" fill="none" stroke="#6b4a2f" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g transform={at(600, 205)}>
        <circle r="26" fill="none" stroke="#d9b36a" strokeWidth="7" />
        <circle r="22" fill="#cfeeff" opacity="0.3" />
        <path d="M18 19 L56 56" stroke="#3a2216" strokeWidth="11" strokeLinecap="round" />
      </g>
    </>
  ),
  3: (id) => (
    <>
      <Sky id={id} colors={["#241a2e", "#513447"]} />
      {[70, 190, 610, 730].map((x) => (
        <path key={x} d={`M${x - 28} 190 V80 a28 28 0 0 1 56 0 V190Z`} fill="#7a5568" opacity="0.55" />
      ))}
      <path className="art-glow" d="M360 0 L268 218 H532 L440 0Z" fill="#fff0c0" opacity="0.18" />
      <rect x="280" y="56" width="240" height="112" rx="6" fill="#f2e8cf" />
      <path d="M306 148 L322 108 L336 100 L418 96 L434 114 L452 148Z M472 148 V104 h18 v44" fill="none" stroke="#6b4a2f" strokeWidth="3" />
      <rect x="0" y="206" width="800" height="94" fill="#3a2530" />
      <circle cx="400" cy="160" r="15" fill="#120c10" />
      <path d="M368 210 c2 -48 62 -48 64 0z" fill="#120c10" />
      <path d="M362 188 h76 l-8 38 h-60z" fill="#8a5a35" />
      <Audience />
    </>
  ),
  4: (id) => (
    <>
      <Sky id={id} colors={["#5fb4d9", "#a9dccf", "#e9f1c4"]} />
      <circle cx="120" cy="66" r="30" fill="#fff2a8" />
      <Cloud x={300} y={62} o={0.8} />
      <Cloud x={690} y={90} s={0.7} o={0.7} slow />
      <Plateau x={390} y={72} s={0.8} rock="#b0664b" shade="#935139" top="#3d7a4a" />
      <Hills color="#4d9160" d="M0 196 Q90 150 180 190 T380 188 T580 214 T800 202 V260 H0Z" />
      <Hills color="#28633f" d="M0 224 Q70 190 150 228 T300 244 V260 H0Z M800 214 Q720 192 660 232 T520 250 V260 H800Z" />
      <Water y={224} />
      <g transform={at(330, 216)}>
        <g className="art-bob">
          <path d="M-78 0 H82 L62 26 H-60Z" fill="#7a3b26" />
          <rect x="-34" y="-26" width="66" height="26" rx="3" fill="#f4e7c9" />
          <path d="M-24 -17 h13 v10 h-13z M-4 -17 h13 v10 h-13z M16 -17 h11 v10 h-11z" fill="#44788a" />
          <rect x="-12" y="-50" width="13" height="24" fill="#2f2f38" />
          <g fill="#fff" opacity="0.7">
            <circle className="art-steam" cx="-4" cy="-60" r="7" />
            <circle className="art-steam" style={{ animationDelay: "1.2s" }} cx="-4" cy="-60" r="9" />
          </g>
        </g>
      </g>
      <Palm x={46} y={160} s={1.1} color="#16452f" />
      <Palm x={752} y={158} s={1.15} color="#16452f" delay={1.3} />
    </>
  ),
  5: (id) => (
    <>
      <Sky id={id} colors={["#f7b267", "#f4d58d", "#bfd8a5"]} />
      <circle cx="400" cy="108" r="40" fill="#fff1c1" />
      <Cloud x={170} y={70} o={0.6} />
      <Hills color="#7da66a" d="M0 196 Q130 112 270 182 T560 164 T800 150 V300 H0Z" />
      <Soar y={78} s={0.8} color="#6b3b2a" time={11} delay={-3} />
      <Soar y={52} s={0.55} color="#6b3b2a" time={15} delay={-9} back />
      <Hills color="#47774a" d="M0 228 Q120 188 260 226 T540 214 T800 218 V300 H0Z" />
      <g className="art-walk"><LongNeck x={500} y={214} s={0.9} /></g>
      <LongNeck x={310} y={240} s={0.46} color="#294232" />
      <Hills color="#1f4a32" d="M0 274 Q100 240 240 270 T520 268 T800 256 V300 H0Z" />
      <Palm x={70} y={190} s={1.25} />
      <Palm x={146} y={226} s={0.8} delay={0.8} />
      <Palm x={736} y={184} s={1.3} delay={1.5} />
    </>
  ),
  6: (id) => (
    <>
      <Sky id={id} colors={["#06142e", "#12355c", "#2d6b7c"]} />
      <Stars count={44} />
      <Moon x={610} y={70} r={36} />
      <Hills color="#123a45" d="M0 214 Q150 130 300 200 T580 196 T800 170 V300 H0Z" />
      <Water y={222} color="#123e5a" shine="#d9f4ff" />
      <ellipse className="art-glow" cx="610" cy="256" rx="64" ry="7" fill="#fff3c4" opacity="0.4" />
      <path fill="#061a1b" d="M0 238 Q130 216 290 252 L330 300 H0Z" />
      <Plated x={176} y={206} s={0.95} color="#061a1b" />
      <Palm x={740} y={176} s={1.35} color="#041214" />
      <Palm x={36} y={164} s={1.1} color="#041214" delay={1} />
      <Fireflies />
    </>
  ),
  7: (id) => (
    <>
      <Sky id={id} colors={["#1d3b34", "#3f6b4f", "#98b97c"]} />
      <Hills color="#2e5a42" d="M0 190 Q100 130 210 186 T440 170 T660 182 T800 150 V300 H0Z" />
      {[92, 268, 470, 668].map((x, i) => (
        <g key={x}>
          <rect x={x - 10} y={96 + (i % 2) * 24} width="20" height="210" fill="#2a1d14" />
          <g className="art-sway" style={{ animationDelay: `${i * 0.6}s` }} fill={i % 2 ? "#173d29" : "#1f4d33"}>
            <ellipse cx={x} cy={80 + (i % 2) * 24} rx="86" ry="42" />
            <ellipse cx={x - 34} cy={58 + (i % 2) * 24} rx="48" ry="30" />
            <ellipse cx={x + 38} cy={60 + (i % 2) * 24} rx="44" ry="28" />
          </g>
          <g transform={at(x, 158 + (i % 2) * 24)}>
            <rect x="-48" y="26" width="96" height="8" fill="#6b4527" />
            <rect x="-32" y="-4" width="64" height="30" fill="#9a6a3c" />
            <path d="M-46 -2 L0 -36 L46 -2Z" fill="#c9a15c" />
            <path className="art-glow" d="M-9 26 V8 a9 9 0 0 1 18 0 V26Z" fill="#ffcf5c" />
          </g>
        </g>
      ))}
      <path d="M92 190 Q180 232 268 214 M470 190 Q570 232 668 214" fill="none" stroke="#c9a15c" strokeWidth="3" />
      <Hills color="#102a1c" d="M0 280 Q110 250 250 278 T520 274 T800 266 V300 H0Z" />
      <Fireflies count={24} />
    </>
  ),
  8: (id) => (
    <>
      <Sky id={id} colors={["#79c2d0", "#c4e4d2", "#f6e8b8"]} />
      <Cloud x={560} y={56} o={0.8} />
      <Cloud x={720} y={96} s={0.6} o={0.7} slow />
      <path fill="#a9614a" d="M0 40 L96 52 L168 34 L270 66 L322 224 H0Z" />
      <path fill="#8d4e3b" d="M96 52 l14 172 h22 l-12 -176z M230 62 l24 162 h20 l-24 -158z" />
      {[[46, 102], [150, 94], [212, 142], [70, 166], [158, 176]].map(([x, y]) => (
        <path key={x} d={`M${x - 17} ${y + 28} V${y + 8} a17 17 0 0 1 34 0 V${y + 28}Z`} fill="#3a1d17" />
      ))}
      <Hills color="#548a5a" d="M280 222 Q420 150 560 196 T800 166 V240 H280Z" />
      <Water y={220} color="#2a7d8c" />
      <g transform={at(540, 236)}>
        <g className="art-bob">
          <g className="art-sway" fill="#23463f">
            <path d="M-20 6 C-6 -14 -8 -62 14 -78 C24 -86 46 -82 46 -72 C44 -66 34 -68 26 -66 C14 -50 26 -14 20 6Z" />
          </g>
          <path d="M-96 8 C-70 -20 -10 -22 36 8Z M-130 8 C-124 -8 -112 -10 -100 8Z" fill="#23463f" />
        </g>
      </g>
      <Palm x={744} y={150} s={1.2} color="#1d5138" />
      <Soar y={70} s={0.55} color="#6b3b2a" time={14} delay={-6} />
    </>
  ),
  9: (id) => (
    <>
      <Sky id={id} colors={["#081233", "#22346b", "#516a9c"]} />
      <Stars count={40} />
      <Moon x={430} y={104} r={42} />
      <Hills color="#16284a" d="M130 268 Q260 190 380 238 T700 214 V300 H130Z" />
      <g transform={at(556, 108)}>
        <g className="art-float">
          <ellipse cx="0" cy="0" rx="33" ry="40" fill="#d8704c" />
          <path d="M-12 -37 Q-26 0 -8 38 M12 -37 Q26 0 8 38" fill="none" stroke="#f3c08d" strokeWidth="4" />
          <path d="M-19 31 L-8 62 M19 31 L8 62" stroke="#e8d3a8" strokeWidth="1.6" />
          <rect x="-11" y="60" width="22" height="15" rx="2" fill="#7b4f33" />
        </g>
      </g>
      <path fill="#120d14" fillRule="evenodd"
        d="M0 0 H800 V300 H0Z M178 268 C150 190 190 96 262 58 C318 16 452 6 546 40 C640 70 668 164 626 262 C512 282 320 284 178 268Z" />
      <path fill="#1d1620" d="M262 58 l14 40 l12 -50z M360 26 l10 52 l16 -56z M504 30 l8 38 l20 -26z" />
      <g fill="#05040a">
        <circle cx="238" cy="236" r="9" /><path d="M224 276 c2 -40 26 -40 28 0z" />
        <circle cx="278" cy="244" r="8" /><path d="M266 278 c2 -34 22 -34 24 0z" />
      </g>
    </>
  ),
  10: (id) => (
    <>
      <Sky id={id} colors={["#2a1c3d", "#5b3a5e"]} />
      {[130, 400, 670].map((x) => (
        <g key={x}>
          <path d={`M${x - 66} 206 V92 a66 66 0 0 1 132 0 V206Z`} fill="#141c40" stroke="#c9a15c" strokeWidth="6" />
          <circle className="art-twinkle" cx={x - 24} cy="70" r="2" fill="#fff" />
          <circle className="art-twinkle" style={{ animationDelay: "1.1s" }} cx={x + 30} cy="104" r="1.6" fill="#fff" />
          <path d={`M${x} 28 V206 M${x - 66} 128 H${x + 66}`} stroke="#c9a15c" strokeWidth="3" />
        </g>
      ))}
      <rect y="206" width="800" height="94" fill="#3a2438" />
      <Audience color="#160d16" />
      <g className="art-cross">
        <Flyer x={330} y={104} s={1.15} color="#e0a36b" />
      </g>
      {[[96, 40], [238, 26], [560, 36], [724, 24]].map(([x, y], i) => (
        <path key={x} className="art-twinkle" style={{ animationDelay: `${i * 0.7}s` }}
          d={`M${x} ${y - 10} l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z`} fill="#ffe9a3" />
      ))}
    </>
  )
};

export default function SceneArt({ scene, className = "", decorative = false }) {
  const id = useId().replace(/:/g, "");
  const draw = ART[scene];
  if (!draw) return null;
  return (
    <svg className={`scene-art ${className}`} viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice"
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": SCENES[scene] })}>
      {draw(`sky-${id}`)}
    </svg>
  );
}
