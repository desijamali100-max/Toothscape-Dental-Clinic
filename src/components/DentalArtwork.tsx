import type { TreatmentItem } from '../types/clinic';

export function HeroToothSplash() {
  return (
    <svg
      viewBox="0 0 420 420"
      className="w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px] h-auto select-none drop-shadow-[0_24px_38px_rgba(0,130,210,0.22)]"
      role="img"
      aria-label="3D porcelain tooth illustration with blue water splash"
    >
      <defs>
        <radialGradient id="splashGlow" cx="50%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#0094FF" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#00B4F1" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#00B4F1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="waterMain" x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="45%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#075985" />
        </linearGradient>
        <linearGradient id="waterBright" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="enamelGrad" x1="25%" y1="5%" x2="78%" y2="95%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F1F7FC" />
          <stop offset="85%" stopColor="#DCEAF7" />
          <stop offset="100%" stopColor="#C4DDF3" />
        </linearGradient>
        <linearGradient id="enamelShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Ambient cyan aura */}
      <circle cx="210" cy="225" r="180" fill="url(#splashGlow)" />

      {/* Back dynamic water splash ribbons */}
      <path
        d="M122 255 C74 220, 62 152, 92 108 C105 90, 118 112, 108 134 C96 164, 116 205, 148 220 Z"
        fill="url(#waterMain)"
      />
      <path
        d="M298 250 C346 210, 360 144, 330 98 C318 80, 304 102, 314 128 C324 156, 304 198, 272 216 Z"
        fill="url(#waterMain)"
      />
      <path
        d="M148 135 C135 88, 152 52, 175 44 C188 40, 184 62, 174 78 C162 96, 165 120, 175 138 Z"
        fill="url(#waterBright)"
      />
      <path
        d="M276 138 C294 94, 286 56, 265 44 C254 38, 252 60, 260 78 C268 96, 260 120, 248 136 Z"
        fill="url(#waterBright)"
      />

      {/* Base splashing wave ring behind roots */}
      <path
        d="M78 278 C108 232, 158 212, 212 216 C268 220, 314 238, 344 278 C326 322, 286 358, 210 358 C134 358, 96 324, 78 278 Z"
        fill="url(#waterMain)"
      />

      {/* 3D Glossy Porcelain Tooth Crown & Roots */}
      <path
        d="M142 108 C114 114, 100 146, 108 186 C116 226, 134 268, 148 332 C154 358, 176 356, 184 328 C192 298, 198 272, 210 272 C222 272, 228 298, 236 328 C244 356, 266 358, 272 332 C286 268, 304 226, 312 186 C320 146, 306 114, 278 108 C252 102, 230 116, 210 116 C190 116, 168 102, 142 108 Z"
        fill="url(#enamelGrad)"
        stroke="#FFFFFF"
        strokeWidth="3"
      />

      {/* Specular crown gloss highlights */}
      <path
        d="M138 124 C122 132, 118 158, 126 184 C132 204, 146 196, 144 176 C142 156, 152 134, 172 128 C184 124, 160 114, 138 124 Z"
        fill="url(#enamelShade)"
      />
      <ellipse cx="268" cy="146" rx="14" ry="26" transform="rotate(-14 268 146)" fill="#FFFFFF" opacity="0.65" />

      {/* Front wrapping blue water wave over the tooth lower third */}
      <path
        d="M95 258 C126 286, 174 260, 212 248 C252 236, 294 268, 330 242 C320 296, 292 346, 264 364 C244 376, 230 330, 210 318 C190 330, 178 376, 156 364 C126 348, 100 302, 95 258 Z"
        fill="url(#waterBright)"
        opacity="0.94"
      />

      {/* Crisp specular foam wave crest */}
      <path
        d="M108 266 C138 286, 176 266, 212 256 C250 246, 286 270, 318 250"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* Floating water droplets */}
      <circle cx="88" cy="96" r="7" fill="#38BDF8" />
      <circle cx="118" cy="70" r="4.5" fill="#0EA5E9" />
      <circle cx="338" cy="84" r="7.5" fill="#38BDF8" />
      <circle cx="304" cy="64" r="4" fill="#7DD3FC" />
      <circle cx="72" cy="196" r="5" fill="#0284C7" />
      <circle cx="354" cy="192" r="5.5" fill="#38BDF8" />
      <circle cx="132" cy="366" r="6" fill="#0EA5E9" />
      <circle cx="292" cy="364" r="5" fill="#38BDF8" />
    </svg>
  );
}

export function SunglassesTooth() {
  return (
    <svg
      viewBox="0 0 320 300"
      className="w-full max-w-[260px] md:max-w-[300px] h-auto select-none drop-shadow-[0_18px_28px_rgba(0,120,190,0.18)]"
      role="img"
      aria-label="Smiling tooth wearing orange sunglasses"
    >
      <defs>
        <linearGradient id="coolToothGrad" x1="20%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFF6FB" />
          <stop offset="100%" stopColor="#CEE4F5" />
        </linearGradient>
        <linearGradient id="lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="55%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* Tooth body */}
      <path
        d="M92 66 C60 72, 46 110, 56 154 C64 192, 82 232, 96 282 C102 302, 128 298, 136 270 C142 246, 150 226, 160 226 C170 226, 178 246, 184 270 C192 298, 218 302, 224 282 C238 232, 256 192, 264 154 C274 110, 260 72, 228 66 C200 60, 180 76, 160 76 C140 76, 120 60, 92 66 Z"
        fill="url(#coolToothGrad)"
        stroke="#FFFFFF"
        strokeWidth="3"
      />

      {/* Crown highlight */}
      <ellipse cx="102" cy="96" rx="18" ry="10" transform="rotate(-20 102 96)" fill="#FFFFFF" opacity="0.8" />

      {/* Vermilion-orange sunglasses matching CTA */}
      <g transform="translate(0, 6)">
        {/* Bridge & arms */}
        <path
          d="M52 112 L74 110 M246 110 L268 112"
          stroke="#F24E1E"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M144 116 Q160 108 176 116"
          fill="none"
          stroke="#F24E1E"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Left frame */}
        <rect
          x="68"
          y="96"
          width="80"
          height="52"
          rx="18"
          fill="url(#lensGrad)"
          stroke="#F24E1E"
          strokeWidth="8"
        />
        {/* Right frame */}
        <rect
          x="172"
          y="96"
          width="80"
          height="52"
          rx="18"
          fill="url(#lensGrad)"
          stroke="#F24E1E"
          strokeWidth="8"
        />
        {/* Lens reflections */}
        <path d="M84 108 L108 136" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.32" />
        <path d="M188 108 L212 136" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.32" />
      </g>

      {/* Cheerful smile */}
      <path
        d="M132 174 Q160 202 188 174 Z"
        fill="#1E293B"
      />
      <path
        d="M140 176 Q160 183 180 176"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function MonochromeInstruments() {
  return (
    <svg
      viewBox="0 0 360 440"
      className="w-full max-w-[300px] lg:max-w-[340px] h-auto select-none"
      role="img"
      aria-label="Monochrome clinical illustration of gloved hand holding dental instruments"
    >
      <defs>
        <linearGradient id="gloveGrad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="55%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="steelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="45%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* Dental Mirror (Right) */}
      <g transform="rotate(14 215 240)">
        <rect x="208" y="88" width="11" height="250" rx="5" fill="url(#steelGrad)" />
        <rect x="206" y="160" width="15" height="68" rx="3" fill="#94A3B8" opacity="0.7" />
        <circle cx="213.5" cy="70" r="24" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
        <circle cx="213.5" cy="70" r="18" fill="#F1F5F9" />
        <path d="M203 62 L221 79" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Dental Explorer / Probe (Center) */}
      <g transform="rotate(-2 178 220)">
        <rect x="172" y="102" width="10" height="240" rx="4" fill="url(#steelGrad)" />
        <path
          d="M177 104 L177 62 C177 44, 198 40, 192 56"
          fill="none"
          stroke="#64748B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Periodontal Scaler (Left) */}
      <g transform="rotate(-17 142 230)">
        <rect x="136" y="106" width="10" height="240" rx="4" fill="url(#steelGrad)" />
        <path
          d="M141 108 L131 64 C128 50, 114 48, 108 58"
          fill="none"
          stroke="#64748B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Gloved hand & wrist */}
      <path
        d="M124 440 L124 342 C108 316, 108 268, 128 248 C142 234, 162 246, 160 272 L162 240 C162 222, 186 220, 188 242 L192 246 C198 228, 222 232, 220 256 L224 264 C236 254, 254 268, 244 294 L228 348 L228 440 Z"
        fill="url(#gloveGrad)"
        stroke="#94A3B8"
        strokeWidth="2"
      />
      {/* Thumb wrapping across handles */}
      <path
        d="M126 312 C142 282, 196 270, 228 286 C244 294, 240 318, 218 320 C186 322, 158 332, 144 346"
        fill="url(#gloveGrad)"
        stroke="#94A3B8"
        strokeWidth="2"
      />
      {/* Subtle glove folds */}
      <path d="M150 370 Q180 364 208 372" fill="none" stroke="#94A3B8" strokeWidth="2" opacity="0.55" />
      <path d="M148 398 Q178 392 210 400" fill="none" stroke="#94A3B8" strokeWidth="2" opacity="0.45" />
    </svg>
  );
}

export function TreatmentIllustration({ type }: { type: TreatmentItem['illustrationType'] }) {
  switch (type) {
    case 'braces':
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 object-contain" aria-hidden="true">
          <g fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2">
            <rect x="24" y="34" width="38" height="54" rx="12" />
            <rect x="66" y="28" width="46" height="62" rx="14" />
            <rect x="116" y="28" width="46" height="62" rx="14" />
            <rect x="166" y="34" width="38" height="54" rx="12" />
          </g>
          {/* Orthodontic archwire */}
          <path d="M14 60 Q120 68 226 60" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          {/* Brackets */}
          {[43, 89, 139, 185].map((x) => (
            <g key={x}>
              <rect x={x - 9} y="51" width="18" height="18" rx="4" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
              <circle cx={x} cy="60" r="4" fill="#00B4F1" />
            </g>
          ))}
        </svg>
      );
    case 'aligners':
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 object-contain" aria-hidden="true">
          <path
            d="M42 84 C44 40, 84 22, 120 22 C156 22, 196 40, 198 84 C198 98, 184 106, 170 98 C156 88, 144 68, 120 68 C96 68, 84 88, 70 98 C56 106, 42 98, 42 84 Z"
            fill="#FFFFFF"
            fillOpacity="0.65"
            stroke="#6366F1"
            strokeWidth="3"
          />
          <path
            d="M54 78 C58 46, 88 32, 120 32 C152 32, 182 46, 186 78"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.9"
          />
          <line x1="88" y1="36" x2="92" y2="68" stroke="#A5B4FC" strokeWidth="2" />
          <line x1="120" y1="30" x2="120" y2="64" stroke="#A5B4FC" strokeWidth="2" />
          <line x1="152" y1="36" x2="148" y2="68" stroke="#A5B4FC" strokeWidth="2" />
        </svg>
      );
    case 'dentures':
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 object-contain" aria-hidden="true">
          {/* Gum base */}
          <path
            d="M44 82 C46 38, 84 22, 120 22 C156 22, 194 38, 196 82 C196 96, 180 100, 168 88 C156 76, 142 66, 120 66 C98 66, 84 76, 72 88 C60 100, 44 96, 44 82 Z"
            fill="#FDA4AF"
            stroke="#E11D48"
            strokeWidth="2"
          />
          {/* Prosthetic teeth */}
          <g fill="#FFFFFF" stroke="#FFE4E6" strokeWidth="1.5">
            <rect x="64" y="54" width="20" height="28" rx="7" />
            <rect x="86" y="44" width="22" height="32" rx="8" />
            <rect x="110" y="40" width="22" height="34" rx="8" />
            <rect x="134" y="44" width="22" height="32" rx="8" />
            <rect x="158" y="54" width="20" height="28" rx="7" />
          </g>
        </svg>
      );
    case 'implants':
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 object-contain" aria-hidden="true">
          {/* Crown */}
          <path
            d="M94 20 C84 22, 82 38, 88 54 C92 64, 104 66, 120 66 C136 66, 148 64, 152 54 C158 38, 156 22, 146 20 C134 18, 126 24, 120 24 C114 24, 106 18, 94 20 Z"
            fill="#FFFFFF"
            stroke="#99F6E4"
            strokeWidth="2"
          />
          {/* Abutment */}
          <rect x="108" y="66" width="24" height="10" rx="2" fill="#94A3B8" />
          {/* Titanium threaded post */}
          <path
            d="M104 76 L136 76 L130 116 C128 122, 112 122, 110 116 Z"
            fill="#64748B"
          />
          {[84, 93, 102, 111].map((y) => (
            <line key={y} x1="102" y1={y} x2="138" y2={y + 3} stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
          ))}
        </svg>
      );
    case 'whitening':
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 object-contain" aria-hidden="true">
          <path
            d="M92 28 C74 32, 68 54, 74 76 C80 98, 92 118, 102 118 C110 118, 114 96, 120 96 C126 96, 130 118, 138 118 C148 118, 160 98, 166 76 C172 54, 166 32, 148 28 C134 25, 128 32, 120 32 C112 32, 106 25, 92 28 Z"
            fill="#FFFFFF"
            stroke="#FDE68A"
            strokeWidth="2.5"
          />
          {/* Gleam rays */}
          <path d="M178 36 L182 48 L194 52 L182 56 L178 68 L174 56 L162 52 L174 48 Z" fill="#F59E0B" />
          <path d="M58 58 L60 66 L68 68 L60 70 L58 78 L56 70 L48 68 L56 66 Z" fill="#F59E0B" opacity="0.8" />
        </svg>
      );
    case 'cleaning':
      return (
        <svg viewBox="0 0 240 130" className="w-full h-32 object-contain" aria-hidden="true">
          <path
            d="M92 28 C74 32, 68 54, 74 76 C80 98, 92 118, 102 118 C110 118, 114 96, 120 96 C126 96, 130 118, 138 118 C148 118, 160 98, 166 76 C172 54, 166 32, 148 28 C134 25, 128 32, 120 32 C112 32, 106 25, 92 28 Z"
            fill="#FFFFFF"
            stroke="#7DD3FC"
            strokeWidth="2.5"
          />
          {/* Ultrasonic water stream */}
          <path d="M168 92 L198 46" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <path d="M150 70 Q160 62 168 72" fill="none" stroke="#0EA5E9" strokeWidth="3" strokeLinecap="round" />
          <circle cx="154" cy="54" r="4" fill="#38BDF8" />
          <circle cx="170" cy="58" r="3" fill="#0EA5E9" />
        </svg>
      );
  }
}
