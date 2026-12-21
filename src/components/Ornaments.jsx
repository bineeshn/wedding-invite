import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { COUPLE } from '../config/weddingConfig';

/** Reusable 4-corner temple bracket accents for cards and drawers. */
export const CornerBrackets = () => (
  <>
    <span className="kerala-corner kerala-corner--tl" aria-hidden="true" />
    <span className="kerala-corner kerala-corner--tr" aria-hidden="true" />
    <span className="kerala-corner kerala-corner--bl" aria-hidden="true" />
    <span className="kerala-corner kerala-corner--br" aria-hidden="true" />
  </>
);

export const BrassGradientDefs = () => (
  <defs>
    <linearGradient id="realBrassCylinder" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#4F3108" />
      <stop offset="16%" stopColor="#9C6B1E" />
      <stop offset="34%" stopColor="#FCE397" />
      <stop offset="48%" stopColor="#FFF6CE" />
      <stop offset="64%" stopColor="#C99335" />
      <stop offset="84%" stopColor="#7C5011" />
      <stop offset="100%" stopColor="#3F2505" />
    </linearGradient>
    <linearGradient id="realBrassDish" x1="0%" y1="15%" x2="100%" y2="85%">
      <stop offset="0%" stopColor="#784E10" />
      <stop offset="30%" stopColor="#E6B655" />
      <stop offset="50%" stopColor="#FFF2BC" />
      <stop offset="75%" stopColor="#AE7A20" />
      <stop offset="100%" stopColor="#4E3007" />
    </linearGradient>
    <radialGradient id="flameGlowHalo" cx="50%" cy="55%" r="50%">
      <stop offset="0%" stopColor="#FFF8D2" stopOpacity="0.95" />
      <stop offset="35%" stopColor="#FFB636" stopOpacity="0.55" />
      <stop offset="70%" stopColor="#FF7B00" stopOpacity="0.18" />
      <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="jasminePetalReal" cx="38%" cy="35%" r="65%">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="58%" stopColor="#F9F4E8" />
      <stop offset="85%" stopColor="#E5D8BF" />
      <stop offset="100%" stopColor="#C6B393" />
    </radialGradient>
    <radialGradient id="crimsonRoseReal" cx="38%" cy="35%" r="62%">
      <stop offset="0%" stopColor="#E33B44" />
      <stop offset="55%" stopColor="#A6141D" />
      <stop offset="88%" stopColor="#6D0910" />
      <stop offset="100%" stopColor="#420408" />
    </radialGradient>
    <linearGradient id="glossyMangoLeaf1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#8AB846" />
      <stop offset="45%" stopColor="#588A25" />
      <stop offset="80%" stopColor="#365E13" />
      <stop offset="100%" stopColor="#213E09" />
    </linearGradient>
    <linearGradient id="glossyMangoLeaf2" x1="15%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stopColor="#A3CC5C" />
      <stop offset="50%" stopColor="#689B30" />
      <stop offset="100%" stopColor="#386114" />
    </linearGradient>
  </defs>
);

export const RealisticFlame = ({ x, y, scale = 1, alt = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} className={alt ? 'lamp-flame-alt' : 'lamp-flame'}>
    <circle cx="0" cy="-7" r="14" fill="url(#flameGlowHalo)" />
    <path d="M0,-16 C3.4,-10 3.8,-3.5 0,0 C-3.8,-3.5 -3.4,-10 0,-16 Z" fill="#FF8C12" opacity="0.92" />
    <path d="M0,-13 C2.2,-8.5 2.4,-3 0,-0.5 C-2.4,-3 -2.2,-8.5 0,-13 Z" fill="#FFD65A" />
    <path d="M0,-9.5 C1.2,-6.5 1.3,-2.5 0,-0.8 C-1.3,-2.5 -1.2,-6.5 0,-9.5 Z" fill="#FFFDF0" />
  </g>
);

const RealisticNilavilakkuSet = ({ scale = 1, showUruli = true }) => (
  <g transform={`scale(${scale})`}>
    <ellipse cx="44" cy="156" rx="30" ry="5.5" fill="rgba(42, 22, 5, 0.34)" filter="blur(2px)" />
    <g transform="translate(44, 14)">
      <ellipse cx="0" cy="139" rx="26" ry="5.5" fill="url(#realBrassCylinder)" />
      <path d="M-25,138 C-19,127 19,127 25,138 Z" fill="url(#realBrassCylinder)" />
      <ellipse cx="0" cy="130" rx="17" ry="3.8" fill="url(#realBrassDish)" />
      <path d="M-15,129 C-10,120 10,120 15,129 Z" fill="url(#realBrassCylinder)" />
      <rect x="-4.5" y="56" width="9" height="68" fill="url(#realBrassCylinder)" />
      {[115, 104, 92, 80, 68].map((cy, idx) => (
        <ellipse
          key={cy}
          cx="0"
          cy={cy}
          rx={idx % 2 === 0 ? 10.2 : 7.4}
          ry={idx % 2 === 0 ? 3.8 : 2.5}
          fill="url(#realBrassCylinder)"
        />
      ))}
      <path d="M-26,53 C-16,66 16,66 26,53 Z" fill="url(#realBrassCylinder)" />
      <ellipse cx="0" cy="53" rx="27" ry="5.5" fill="url(#realBrassDish)" stroke="#5E3C0A" strokeWidth="0.6" />
      <ellipse cx="0" cy="53" rx="21" ry="3.4" fill="#B57310" opacity="0.85" />
      <rect x="-3.4" y="29" width="6.8" height="23" fill="url(#realBrassCylinder)" />
      <ellipse cx="0" cy="40" rx="6.5" ry="2.4" fill="url(#realBrassCylinder)" />
      <circle cx="0" cy="28" r="4.8" fill="url(#realBrassCylinder)" />
      <path d="M0,9 C4.4,18 4.4,24 0,26.5 C-4.4,24 -4.4,18 0,9 Z" fill="url(#realBrassCylinder)" />
      <RealisticFlame x={-23} y={51} scale={0.95} alt={false} />
      <RealisticFlame x={23} y={51} scale={0.95} alt={true} />
      <RealisticFlame x={-11} y={55} scale={0.85} alt={true} />
      <RealisticFlame x={11} y={55} scale={0.85} alt={false} />
      <RealisticFlame x={0} y={56} scale={0.88} alt={false} />
    </g>

    {showUruli && (
      <g transform="translate(94, 134)">
        <ellipse cx="0" cy="21" rx="31" ry="5" fill="rgba(42, 22, 5, 0.3)" filter="blur(2px)" />
        <path d="M-26,3 C-33,1 -33,11 -24,11" fill="none" stroke="url(#realBrassCylinder)" strokeWidth="2.8" />
        <path d="M26,3 C33,1 33,11 24,11" fill="none" stroke="url(#realBrassCylinder)" strokeWidth="2.8" />
        <path d="M-27,2 C-23,22 23,22 27,2 Z" fill="url(#realBrassCylinder)" />
        <ellipse cx="0" cy="2" rx="29" ry="6" fill="url(#realBrassDish)" stroke="#68430C" strokeWidth="0.6" />
        <ellipse cx="0" cy="2.2" rx="24" ry="4.2" fill="#634214" />
        {[
          [-18, 1.5, 0.9], [-11, -1.5, 1], [-3, -2.5, 1.05], [5, -2.2, 1], [13, -1, 0.95], [19, 1.5, 0.88],
          [-14, 3, 0.92], [-6, 2.5, 1], [2, 2.8, 0.98], [10, 2.6, 0.94], [15, 3.2, 0.85],
          [-8, -5, 0.88], [0, -5.5, 0.95], [8, -4.5, 0.88],
        ].map(([fx, fy, sc], i) => (
          <g key={i} transform={`translate(${fx}, ${fy}) scale(${sc})`}>
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy="-2.2"
                rx="1.8"
                ry="3.1"
                fill="url(#jasminePetalReal)"
                transform={`rotate(${a})`}
              />
            ))}
            <circle r="1.4" fill={i % 4 === 0 ? '#E09219' : '#DFC98B'} />
          </g>
        ))}
      </g>
    )}
  </g>
);

export const BotanicalLeaf = ({ x, y, rot, scale = 1, flip = false, light = false }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${flip ? -scale : scale}, ${scale})`}>
    <path d="M2,3 C14,18 17,45 3,76 C-11,45 -9,18 2,3 Z" fill="rgba(20, 35, 8, 0.24)" />
    <path
      d="M0,0 C13,16 16,44 0,75 C-14,44 -12,16 0,0 Z"
      fill={light ? 'url(#glossyMangoLeaf2)' : 'url(#glossyMangoLeaf1)'}
    />
    <path d="M0,2 C10,16 12,42 0,72 Z" fill="#B8DF72" opacity="0.18" />
    <path d="M0,0 Q1,36 0,73" fill="none" stroke="#C9E68B" strokeWidth="0.9" opacity="0.8" />
    {[14, 24, 34, 44, 54].map((vy) => (
      <g key={vy} stroke="#B8DA75" strokeWidth="0.45" opacity="0.55" fill="none">
        <path d={`M0,${vy} Q5,${vy + 3} 8,${vy + 7}`} />
        <path d={`M0,${vy + 2} Q-5,${vy + 5} -7,${vy + 9}`} />
      </g>
    ))}
  </g>
);

export const RealisticJasmineStrand = ({ x, startY = 8, count = 11, rosePositions = [5, 10] }) => (
  <g transform={`translate(${x}, ${startY})`}>
    <line x1="2" y1="0" x2="2" y2={count * 12.5} stroke="rgba(45,28,10,0.16)" strokeWidth="10" strokeLinecap="round" />
    {Array.from({ length: count }).map((_, i) => (
      <g key={i} transform={`translate(0, ${i * 12})`}>
        <ellipse cx="-4.2" cy="0" rx="5.2" ry="3.2" fill="url(#jasminePetalReal)" transform="rotate(-24)" />
        <ellipse cx="4.2" cy="0.5" rx="5.2" ry="3.2" fill="url(#jasminePetalReal)" transform="rotate(24)" />
        <ellipse cx="-2.2" cy="3.5" rx="4.8" ry="3" fill="url(#jasminePetalReal)" transform="rotate(-10)" />
        <ellipse cx="2.5" cy="3.8" rx="4.8" ry="3" fill="url(#jasminePetalReal)" transform="rotate(12)" />
        <ellipse cx="0" cy="1.8" rx="3.8" ry="2.8" fill="#FFFFFF" />
      </g>
    ))}
    {rosePositions.map((pos) => (
      <g key={pos} transform={`translate(0, ${pos * 12 + 3})`}>
        <circle cx="1" cy="2" r="8.5" fill="rgba(40,10,10,0.28)" />
        {[0, 51, 102, 153, 204, 255, 306].map((deg) => (
          <ellipse key={deg} cx="0" cy="-4.8" rx="4.2" ry="5.2" fill="url(#crimsonRoseReal)" transform={`rotate(${deg})`} />
        ))}
        {[25, 95, 165, 235, 305].map((deg) => (
          <ellipse key={`in-${deg}`} cx="0" cy="-2.6" rx="2.8" ry="3.4" fill="#C9232D" transform={`rotate(${deg})`} />
        ))}
        <circle r="2.1" fill="#E8B844" />
        {pos >= count - 1 && (
          <g transform="translate(0, 8)">
            <rect x="-2.5" y="0" width="5" height="3.5" rx="1" fill="url(#realBrassCylinder)" />
            <path d="M-2.2,3.5 L-4,15 L4,15 L2.2,3.5 Z" fill="url(#realBrassCylinder)" />
            <line x1="-1.5" y1="4" x2="-2.2" y2="14.5" stroke="#5E3C08" strokeWidth="0.5" />
            <line x1="0" y1="4" x2="0" y2="14.5" stroke="#5E3C08" strokeWidth="0.5" />
            <line x1="1.5" y1="4" x2="2.2" y2="14.5" stroke="#5E3C08" strokeWidth="0.5" />
          </g>
        )}
      </g>
    ))}
  </g>
);

const BotanicalWaterLotus = ({ x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <defs>
      <linearGradient id="lotusPadReal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7DA84E" />
        <stop offset="60%" stopColor="#537D2B" />
        <stop offset="100%" stopColor="#355716" />
      </linearGradient>
      <linearGradient id="lotusPetalOuter" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#DF6382" />
        <stop offset="55%" stopColor="#F29DB3" />
        <stop offset="100%" stopColor="#FCE4EC" />
      </linearGradient>
      <linearGradient id="lotusPetalInner" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#E97493" />
        <stop offset="50%" stopColor="#F9B8CA" />
        <stop offset="100%" stopColor="#FFF5F8" />
      </linearGradient>
    </defs>
    <ellipse cx="0" cy="17" rx="45" ry="8" fill="rgba(110, 88, 60, 0.2)" />
    <path
      d="M-44,14 C-44,7 -22,4 0,4 C22,4 44,7 44,14 C44,20 24,23 5,23 L0,16 L-4,23 C-24,23 -44,20 -44,14 Z"
      fill="url(#lotusPadReal)"
    />
    <g stroke="#9BC46B" strokeWidth="0.5" opacity="0.55">
      <line x1="0" y1="14" x2="-34" y2="12" />
      <line x1="0" y1="14" x2="-22" y2="8" />
      <line x1="0" y1="14" x2="24" y2="8" />
      <line x1="0" y1="14" x2="34" y2="13" />
    </g>
    {[
      { rot: -52, rx: 6.5, ry: 17, grad: 'url(#lotusPetalOuter)' },
      { rot: 52, rx: 6.5, ry: 17, grad: 'url(#lotusPetalOuter)' },
      { rot: -34, rx: 7.2, ry: 19.5, grad: 'url(#lotusPetalOuter)' },
      { rot: 34, rx: 7.2, ry: 19.5, grad: 'url(#lotusPetalOuter)' },
      { rot: -18, rx: 7.6, ry: 21, grad: 'url(#lotusPetalInner)' },
      { rot: 18, rx: 7.6, ry: 21, grad: 'url(#lotusPetalInner)' },
      { rot: -6, rx: 7.5, ry: 22, grad: 'url(#lotusPetalInner)' },
      { rot: 6, rx: 7.5, ry: 22, grad: 'url(#lotusPetalInner)' },
      { rot: 0, rx: 7.8, ry: 22.5, grad: 'url(#lotusPetalInner)' },
    ].map((p, i) => (
      <path
        key={i}
        d={`M0,12 C${p.rx},6 ${p.rx},-${p.ry * 0.65} 0,-${p.ry} C-${p.rx},-${p.ry * 0.65} -${p.rx},6 0,12 Z`}
        fill={p.grad}
        stroke="#CE5D7B"
        strokeWidth="0.35"
        transform={`rotate(${p.rot} 0 12)`}
      />
    ))}
    <ellipse cx="0" cy="7.5" rx="5.5" ry="2.6" fill="#F2BC38" />
    <ellipse cx="0" cy="7" rx="3.2" ry="1.4" fill="#FFE48F" />
  </g>
);

const SepiaPalmTree = ({ baseX, baseY, topX, topY, scale = 1 }) => (
  <g stroke="#8F6E49" fill="none" strokeLinecap="round" opacity="0.82">
    <path
      d={`M${baseX},${baseY} Q${(baseX + topX) * 0.52},${(baseY + topY) * 0.5} ${topX},${topY}`}
      strokeWidth={2.4 * scale}
    />
    <g transform={`translate(${topX}, ${topY}) scale(${scale})`} strokeWidth="1.05">
      <path d="M0,0 Q-18,-9 -32,4" />
      <path d="M0,0 Q-16,-20 -28,-13" />
      <path d="M0,0 Q-2,-22 14,-20" />
      <path d="M0,0 Q18,-15 30,-2" />
      <path d="M0,0 Q18,3 25,16" />
      <path d="M0,0 Q-10,6 -18,17" />
      <path
        d="M-8,-3 L-14,3 M-16,-3 L-23,4 M-10,-12 L-18,-10 M8,-14 L15,-14 M15,-7 L24,-3 M12,4 L18,12"
        strokeWidth="0.65"
        opacity="0.75"
      />
    </g>
  </g>
);

const FineKeralaHeritageEtching = ({ showLamp = true, showLotus = false, compact = false }) => (
  <svg viewBox={compact ? '0 32 430 132' : '0 0 430 186'} className="w-full h-auto select-none overflow-visible">
    <BrassGradientDefs />
    <g stroke="#B59874" strokeWidth="0.75" fill="none" opacity="0.68">
      <path d="M22,147 Q130,143 235,147 T412,146" />
      <path d="M52,154 Q165,151 280,155 T395,154" />
      <path d="M88,162 Q215,159 345,163" />
      <path d="M128,170 Q215,168 310,170" />
    </g>
    <SepiaPalmTree baseX={98} baseY={138} topX={74} topY={76} scale={0.95} />
    <SepiaPalmTree baseX={112} baseY={138} topX={96} topY={94} scale={0.74} />
    <SepiaPalmTree baseX={338} baseY={138} topX={368} topY={62} scale={1.08} />
    <SepiaPalmTree baseX={356} baseY={138} topX={392} topY={86} scale={0.82} />
    <g transform="translate(104, 50)" stroke="#86633E" strokeWidth="0.9" fill="#FAF4E8">
      <polygon points="111,6 76,33 146,33" fill="#EDE0CA" />
      <line x1="111" y1="0" x2="111" y2="6" strokeWidth="1.3" />
      <circle cx="111" cy="22" r="4.2" fill="#86633E" opacity="0.25" />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={`u-${i}`} x1="111" y1="8" x2={80 + i * 6.2} y2="33" strokeWidth="0.5" opacity="0.55" />
      ))}
      <rect x="85" y="33" width="52" height="11" fill="#F8F0E2" />
      {[92, 101, 111, 121, 130].map((vx) => (
        <line key={vx} x1={vx} y1="33" x2={vx} y2="44" strokeWidth="0.7" />
      ))}
      <polygon points="46,44 176,44 202,67 20,67" fill="#E6D5BA" />
      {Array.from({ length: 22 }).map((_, i) => (
        <line key={`m-${i}`} x1={48 + i * 6} y1="44" x2={24 + i * 8.2} y2="67" strokeWidth="0.5" opacity="0.55" />
      ))}
      <line x1="37" y1="52" x2="185" y2="52" strokeWidth="0.45" opacity="0.45" />
      <line x1="29" y1="60" x2="193" y2="60" strokeWidth="0.45" opacity="0.45" />
      <rect x="32" y="67" width="158" height="20" fill="#FBF5EA" />
      <rect x="32" y="67" width="158" height="4" fill="#C9B08E" opacity="0.45" stroke="none" />
      {[42, 58, 74, 90, 106, 116, 132, 148, 164, 180].map((px) => (
        <line key={px} x1={px} y1="67" x2={px} y2="87" strokeWidth="1.25" />
      ))}
      <polygon points="22,55 52,73 -6,73" fill="#E3CFAF" />
      <rect x="2" y="73" width="42" height="14" fill="#FBF5EA" />
      <rect x="18" y="77" width="10" height="10" fill="#86633E" opacity="0.28" />
      <rect x="16" y="87" width="190" height="3.5" fill="#EDE0CA" />
      <rect x="10" y="90.5" width="202" height="3.5" fill="#E4D3B7" />
      <rect x="4" y="94" width="214" height="3.5" fill="#DAC5A4" />
    </g>
    {showLamp && (
      <g transform="translate(8, 12)">
        <RealisticNilavilakkuSet scale={1} showUruli={true} />
      </g>
    )}
    {showLotus && <BotanicalWaterLotus x={346} y={148} scale={0.96} />}
  </svg>
);

export const RealCouplePortraitFrame = ({ person = 'sandra' }) => {
  const clipId = `scallop-clip-${person}`;
  const isBride = person === 'sandra';
  const monogram = isBride ? COUPLE.bride[0] : COUPLE.groom[0];

  const scallopedPath =
    'M 100,8 C 116,8 124,18 136,22 C 148,26 162,22 172,32 C 182,42 178,56 182,68 C 186,80 196,88 196,104 C 196,120 186,128 182,140 C 178,152 182,166 172,176 C 162,186 148,182 136,186 C 124,190 116,198 100,198 C 84,198 76,190 64,186 C 52,182 38,186 28,176 C 18,166 22,152 18,140 C 14,128 4,120 4,104 C 4,88 14,80 18,68 C 22,56 18,42 28,32 C 38,22 52,26 64,22 C 76,18 84,8 100,8 Z';

  return (
    <div className="relative w-[178px] h-[178px] mx-auto select-none drop-shadow-[0_8px_18px_rgba(73,53,44,0.16)]">
      <svg viewBox="0 0 200 206" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id={`antiqueGold-${person}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EBD6A7" />
            <stop offset="30%" stopColor="#B58A43" />
            <stop offset="65%" stopColor="#8A6427" />
            <stop offset="85%" stopColor="#D6B77A" />
            <stop offset="100%" stopColor="#9C7330" />
          </linearGradient>
          <clipPath id={clipId}>
            <path d={scallopedPath} transform="scale(0.925) translate(8.1, 8.1)" />
          </clipPath>
        </defs>
        <path d={scallopedPath} fill="#FBF7EF" stroke={`url(#antiqueGold-${person})`} strokeWidth="4.6" />
        <g clipPath={`url(#${clipId})`}>
          <rect width="200" height="206" fill="#F5EBDD" />
          <text
            x="100"
            y="118"
            textAnchor="middle"
            fill="#861D2A"
            fontSize="54"
            fontFamily="Cormorant Garamond, serif"
            fontStyle="italic"
          >
            {monogram}
          </text>
          <rect width="200" height="206" fill="none" stroke="rgba(181, 138, 67, 0.28)" strokeWidth="12" />
        </g>
        <path
          d={scallopedPath}
          transform="scale(0.925) translate(8.1, 8.1)"
          fill="none"
          stroke={`url(#antiqueGold-${person})`}
          strokeWidth="2.8"
        />
      </svg>
    </div>
  );
};

export const CrimsonFloralDivider = ({ className = '' }) => (
  <div
    className={`flex items-center justify-center gap-2 w-[62%] max-w-[230px] select-none ${className}`}
    aria-hidden="true"
  >
    <span className="w-1 h-1 rounded-full bg-[#861D2A] shrink-0" />
    <svg viewBox="0 0 28 24" className="w-[22px] h-[18px] text-[#861D2A] shrink-0" fill="currentColor">
      <path d="M14,2 C15.8,6.5 16.5,11 14,16 C11.5,11 12.2,6.5 14,2 Z" />
      <path d="M7.5,5.5 C10.8,8.5 12.8,12 13.5,16 C9.6,14 7.8,10.5 7.5,5.5 Z" />
      <path d="M20.5,5.5 C17.2,8.5 15.2,12 14.5,16 C18.4,14 20.2,10.5 20.5,5.5 Z" />
      <path d="M3,12.5 C7.5,12.2 11,13.5 13,16.5 C8.5,17.2 5,15.8 3,12.5 Z" />
      <path d="M25,12.5 C20.5,12.2 17,13.5 15,16.5 C19.5,17.2 23,15.8 25,12.5 Z" />
      <path d="M11.5,17.2 Q14,21.5 16.5,17.2 Q14,19 11.5,17.2 Z" />
    </svg>
    <span className="w-1 h-1 rounded-full bg-[#861D2A] shrink-0" />
  </div>
);

export const FleuronDivider = ({ className = 'w-[68%] max-w-[240px] my-4' }) => (
  <div className={`flex items-center justify-center gap-3 mx-auto select-none ${className}`} aria-hidden="true">
    <span className="kerala-rule-left" />
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#B58A43] shrink-0" fill="currentColor">
      <ellipse cx="12" cy="12" rx="2.6" ry="10" transform="rotate(0 12 12)" />
      <ellipse cx="12" cy="12" rx="2.6" ry="10" transform="rotate(45 12 12)" />
      <ellipse cx="12" cy="12" rx="2.6" ry="10" transform="rotate(90 12 12)" />
      <ellipse cx="12" cy="12" rx="2.6" ry="10" transform="rotate(135 12 12)" />
      <circle cx="12" cy="12" r="3.1" fill="#FBF7EF" />
      <circle cx="12" cy="12" r="1.7" />
    </svg>
    <span className="kerala-rule-right" />
  </div>
);

export const AntiqueGoldStarDivider = ({ width = 130 }) => (
  <div className="flex items-center justify-center gap-2.5 my-2 select-none" aria-hidden="true">
    <span className="h-[1px] bg-gradient-to-r from-transparent to-[#B58A43]" style={{ width: `${width / 2}px` }} />
    <svg width="14" height="14" viewBox="0 0 24 24">
      <g transform="translate(12,12)" fill="#B58A43">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path key={deg} d="M0,-10 L1.8,-3 L0,0 L-1.8,-3 Z" transform={`rotate(${deg})`} />
        ))}
        <circle r="2.4" fill="#FBF7EF" />
        <circle r="1.3" fill="#B58A43" />
      </g>
    </svg>
    <span className="h-[1px] bg-gradient-to-l from-transparent to-[#B58A43]" style={{ width: `${width / 2}px` }} />
  </div>
);

export const FineHeartDivider = () => (
  <div className="flex items-center justify-center gap-2.5 my-4 select-none" aria-hidden="true">
    <span className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#D6B77A] to-[#861D2A]/75" />
    <Heart className="w-4 h-4 text-[#861D2A]" strokeWidth={1.5} />
    <span className="w-20 h-[1px] bg-gradient-to-l from-transparent via-[#D6B77A] to-[#861D2A]/75" />
  </div>
);

export const GoldenVineSectionArch = ({ withGarlands = false, withRibbon = false }) => (
  <svg viewBox="0 0 430 96" className="w-full h-auto overflow-visible select-none">
    <BrassGradientDefs />
    <path d="M-5,52 Q105,6 215,32 Q325,6 435,52" fill="none" stroke="#B58A43" strokeWidth="1.3" />
    <path d="M-5,57 Q105,12 215,37 Q325,12 435,57" fill="none" stroke="#D6B77A" strokeWidth="0.75" opacity="0.8" />
    {withRibbon && (
      <g transform="translate(215, 29)">
        <path d="M-8,8 C-2,2 4,-10 0,-14 C-4,-10 2,2 8,8" fill="none" stroke="#861D2A" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    )}
    {withGarlands && (
      <>
        <g transform="translate(18, 38) scale(0.75)">
          <BotanicalLeaf x={-6} y={0} rot={-22} scale={0.62} />
          <BotanicalLeaf x={6} y={-2} rot={-52} scale={0.58} light />
          <RealisticJasmineStrand x={2} startY={10} count={5} rosePositions={[4]} />
        </g>
        <g transform="translate(412, 38) scale(-0.75, 0.75)">
          <BotanicalLeaf x={-6} y={0} rot={-22} scale={0.62} />
          <BotanicalLeaf x={6} y={-2} rot={-52} scale={0.58} light />
          <RealisticJasmineStrand x={2} startY={10} count={5} rosePositions={[4]} />
        </g>
      </>
    )}
  </svg>
);

export const MaroonLotusEmblem = () => (
  <svg width="42" height="28" viewBox="0 0 60 40" className="mx-auto mb-1 select-none" aria-hidden="true">
    <g transform="translate(30, 32)" fill="none" stroke="#861D2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0,-26 C5,-16 5,-6 0,0 C-5,-6 -5,-16 0,-26 Z" />
      <path d="M0,0 C-5,-14 -14,-18 -14,-18 C-15,-9 -8,-2 0,0 Z" />
      <path d="M0,0 C5,-14 14,-18 14,-18 C15,-9 8,-2 0,0 Z" />
      <path d="M-3,0 C-12,-8 -22,-8 -23,-8 C-20,-1 -11,2 -3,0 Z" />
      <path d="M3,0 C12,-8 22,-8 23,-8 C20,-1 11,2 3,0 Z" />
      <path d="M-16,4 Q0,1 16,4" strokeWidth="1.25" stroke="#B58A43" />
    </g>
  </svg>
);

export const DesktopDoorwayBackdropFallback = () => (
  <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" className="w-full h-full select-none pointer-events-none">
    <BrassGradientDefs />
    <defs>
      <linearGradient id="parchmentSideGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EFE1C9" />
        <stop offset="50%" stopColor="#F5EAD6" />
        <stop offset="100%" stopColor="#E6D2B2" />
      </linearGradient>
      <linearGradient id="goldRailVertical" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#4F320B" />
        <stop offset="25%" stopColor="#B8862D" />
        <stop offset="52%" stopColor="#FCE29A" />
        <stop offset="78%" stopColor="#A6741E" />
        <stop offset="100%" stopColor="#3B2306" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="636" height="1080" fill="url(#parchmentSideGrad)" />
    <rect x="1284" y="0" width="636" height="1080" fill="url(#parchmentSideGrad)" />
    <rect x="636" y="0" width="648" height="1080" fill="#322116" />
    <path d="M0,0 L315,0 C295,62 245,95 190,104 C135,140 92,195 72,272 L0,310 Z" fill="#6D1219" stroke="url(#goldRailVertical)" strokeWidth="12" />
    <path d="M1920,0 L1605,0 C1625,62 1675,95 1730,104 C1785,140 1828,195 1848,272 L1920,310 Z" fill="#6D1219" stroke="url(#goldRailVertical)" strokeWidth="12" />
    {[208, 1712].map((lx, idx) => (
      <g key={lx} transform={`translate(${lx}, 68) scale(1.9)`}>
        {[6, 18, 30, 42, 54, 66, 78, 90, 102].map((cy, i) => (
          <ellipse key={cy} cx="0" cy={cy} rx={i % 2 === 0 ? 3.2 : 1.8} ry="5.5" fill="none" stroke="url(#realBrassCylinder)" strokeWidth="2.3" />
        ))}
        <path d="M-5,110 L5,110 L7,126 L-7,126 Z" fill="url(#realBrassCylinder)" />
        <path d="M-26,134 C-16,149 16,149 26,134 Z" fill="url(#realBrassCylinder)" />
        <ellipse cx="0" cy="134" rx="27" ry="5" fill="url(#realBrassDish)" />
        <circle cx="0" cy="150" r="3" fill="url(#realBrassCylinder)" />
        <RealisticFlame x={-22} y={132} scale={0.95} alt={idx === 1} />
        <RealisticFlame x={22} y={132} scale={0.95} alt={idx === 0} />
      </g>
    ))}
    <g transform="translate(35, 760) scale(1.42)" opacity="0.48">
      <FineKeralaHeritageEtching showLamp={false} showLotus={false} compact={true} />
    </g>
    <g transform="translate(1315, 760) scale(1.42)" opacity="0.48">
      <FineKeralaHeritageEtching showLamp={false} showLotus={false} compact={true} />
    </g>
    <g transform="translate(595, -10) scale(1.55)">
      <BotanicalLeaf x={0} y={10} rot={18} scale={1.1} />
      <BotanicalLeaf x={-22} y={5} rot={34} scale={1.0} light />
      <BotanicalLeaf x={12} y={52} rot={10} scale={0.95} light />
    </g>
    <g transform="translate(1325, -10) scale(-1.55, 1.55)">
      <BotanicalLeaf x={0} y={10} rot={18} scale={1.1} />
      <BotanicalLeaf x={-22} y={5} rot={34} scale={1.0} light />
      <BotanicalLeaf x={12} y={52} rot={10} scale={0.95} light />
    </g>
    <rect x="618" y="0" width="18" height="1080" fill="url(#goldRailVertical)" />
    <rect x="1284" y="0" width="18" height="1080" fill="url(#goldRailVertical)" />
  </svg>
);
