export function HeroStudioCurveGraphic() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 620"
      fill="none"
      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-50"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="heroArcGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.18" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="heroArcGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#9333EA" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Flowing 1px bezier studio pen paths */}
      <path
        d="M -60 470 C 180 390, 360 540, 620 410 C 860 290, 990 120, 1240 160"
        stroke="url(#heroArcGrad1)"
        strokeWidth="1"
        vectorEffect="nonScalingStroke"
      />
      <path
        d="M -40 520 C 210 440, 390 570, 670 430 C 900 315, 1020 175, 1250 220"
        stroke="url(#heroArcGrad1)"
        strokeWidth="1"
        vectorEffect="nonScalingStroke"
        strokeDasharray="4 6"
      />

      {/* Concentric editorial orbital rings around portrait zone */}
      <circle
        cx="960"
        cy="260"
        r="240"
        stroke="url(#heroArcGrad2)"
        strokeWidth="1"
        vectorEffect="nonScalingStroke"
      />
      <circle
        cx="960"
        cy="260"
        r="310"
        stroke="url(#heroArcGrad2)"
        strokeWidth="1"
        vectorEffect="nonScalingStroke"
        strokeDasharray="3 7"
      />

      {/* Crisp 4-point editorial star accents (alternating sapphire blue & purple) */}
      <path
        d="M 730 92 L 733 102 L 743 105 L 733 108 L 730 118 L 727 108 L 717 105 L 727 102 Z"
        fill="#2563EB"
        fillOpacity="0.34"
      />
      <path
        d="M 1118 452 L 1120 459 L 1127 461 L 1120 463 L 1118 470 L 1116 463 L 1109 461 L 1116 459 Z"
        fill="#7E22CE"
        fillOpacity="0.30"
      />
      <path
        d="M 112 110 L 113.5 115.5 L 119 117 L 113.5 118.5 L 112 124 L 110.5 118.5 L 105 117 L 110.5 115.5 Z"
        fill="#3B82F6"
        fillOpacity="0.30"
      />

      {/* Subtle drafting anchor nodes on curve */}
      <circle
        cx="620"
        cy="410"
        r="3"
        fill="#EFF6FF"
        stroke="#2563EB"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      <circle cx="960" cy="18" r="2.5" fill="#9333EA" fillOpacity="0.32" />
    </svg>
  );
}

export function SectionCurvedLineBackdrop({
  variant = 'wave',
}: {
  variant?: 'wave' | 'sweep' | 'arc';
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
    >
      <defs>
        <linearGradient id={`secCurve-${variant}-a`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
          <stop offset="30%" stopColor="#2563EB" stopOpacity="0.13" />
          <stop offset="68%" stopColor="#7C3AED" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`secCurve-${variant}-b`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
          <stop offset="38%" stopColor="#7C3AED" stopOpacity="0.10" />
          <stop offset="72%" stopColor="#2563EB" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {variant === 'wave' && (
        <>
          <path
            d="M -80 120 C 240 20, 480 230, 820 130 C 1110 45, 1290 155, 1520 95"
            stroke={`url(#secCurve-${variant}-a)`}
            strokeWidth="1"
            vectorEffect="nonScalingStroke"
          />
          <path
            d="M -60 330 C 280 250, 560 390, 920 285 C 1180 210, 1340 270, 1520 245"
            stroke={`url(#secCurve-${variant}-b)`}
            strokeWidth="1"
            vectorEffect="nonScalingStroke"
            strokeDasharray="4 6"
          />
        </>
      )}

      {variant === 'sweep' && (
        <>
          <path
            d="M -80 340 C 260 290, 520 75, 890 125 C 1170 165, 1320 60, 1520 80"
            stroke={`url(#secCurve-${variant}-a)`}
            strokeWidth="1"
            vectorEffect="nonScalingStroke"
          />
          <path
            d="M -40 375 C 310 325, 570 115, 930 165 C 1200 202, 1350 110, 1520 125"
            stroke={`url(#secCurve-${variant}-b)`}
            strokeWidth="1"
            vectorEffect="nonScalingStroke"
          />
        </>
      )}

      {variant === 'arc' && (
        <>
          <path
            d="M -60 70 C 310 190, 620 15, 980 135 C 1210 212, 1360 155, 1510 175"
            stroke={`url(#secCurve-${variant}-a)`}
            strokeWidth="1"
            vectorEffect="nonScalingStroke"
          />
          <path
            d="M -40 290 C 350 385, 680 220, 1050 315 C 1250 365, 1380 315, 1510 330"
            stroke={`url(#secCurve-${variant}-b)`}
            strokeWidth="1"
            vectorEffect="nonScalingStroke"
            strokeDasharray="3 6"
          />
        </>
      )}
    </svg>
  );
}

export function PortraitCornerReticles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -inset-2 z-10">
      {/* Top-left bracket (Purple) */}
      <span className="absolute top-0 left-0 w-5 h-5 border-t-[1.5px] border-l-[1.5px] border-purple-500/65 rounded-tl-md" />
      {/* Top-right bracket (Blue) */}
      <span className="absolute top-0 right-0 w-5 h-5 border-t-[1.5px] border-r-[1.5px] border-blue-500/70 rounded-tr-md" />
      {/* Bottom-left bracket (Blue) */}
      <span className="absolute bottom-0 left-0 w-5 h-5 border-b-[1.5px] border-l-[1.5px] border-blue-500/70 rounded-bl-md" />
      {/* Bottom-right bracket (Purple) */}
      <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[1.5px] border-r-[1.5px] border-purple-500/65 rounded-br-md" />
    </div>
  );
}

export function SectionCrestDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative max-w-[1200px] mx-auto px-6 md:px-10 flex items-center justify-center"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-300/70 to-blue-300/80" />
      <div className="px-4 flex items-center gap-2.5 text-blue-600/80">
        <span className="w-1 h-1 rounded-full bg-purple-400/85" />
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
          <path
            d="M12 2L14.1 9.9L22 12L14.1 14.1L12 22L9.9 14.1L2 12L9.9 9.9L12 2Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </svg>
        <span className="w-1 h-1 rounded-full bg-blue-400/85" />
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-blue-300/70 to-purple-300/80" />
    </div>
  );
}

export function GalleryHeaderOrnament() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 120"
      fill="none"
      className="pointer-events-none hidden md:block w-64 h-24 shrink-0 opacity-60"
    >
      <defs>
        <linearGradient id="galOrnGrad" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#9333EA" stopOpacity="0" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <path
        d="M 10 88 C 90 88, 120 26, 200 26 C 250 26, 280 54, 310 54"
        stroke="url(#galOrnGrad)"
        strokeWidth="1"
        vectorEffect="nonScalingStroke"
      />
      <path
        d="M 40 102 C 110 102, 145 48, 220 48 C 265 48, 285 68, 312 68"
        stroke="url(#galOrnGrad)"
        strokeWidth="1"
        vectorEffect="nonScalingStroke"
        strokeDasharray="3 5"
      />
      <circle
        cx="200"
        cy="26"
        r="3"
        fill="#EFF6FF"
        stroke="#2563EB"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <path
        d="M 272 14 L 273.8 20.2 L 280 22 L 273.8 23.8 L 272 30 L 270.2 23.8 L 264 22 L 270.2 20.2 Z"
        fill="#2563EB"
        fillOpacity="0.26"
      />
    </svg>
  );
}

export function ContactInvitationGraphic() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 260"
      fill="none"
      className="pointer-events-none absolute top-0 right-0 w-[340px] md:w-[420px] h-auto opacity-55"
    >
      <defs>
        <linearGradient id="contactArcGrad" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.20" />
          <stop offset="55%" stopColor="#7E22CE" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="380" cy="20" r="145" stroke="url(#contactArcGrad)" strokeWidth="1" />
      <circle cx="380" cy="20" r="195" stroke="url(#contactArcGrad)" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="380" cy="20" r="245" stroke="url(#contactArcGrad)" strokeWidth="1" />
      <path
        d="M 218 46 L 220.2 53.8 L 228 56 L 220.2 58.2 L 218 66 L 215.8 58.2 L 208 56 L 215.8 53.8 Z"
        fill="#2563EB"
        fillOpacity="0.34"
      />
      <path
        d="M 326 122 L 327.5 127.5 L 333 129 L 327.5 130.5 L 326 136 L 324.5 130.5 L 319 129 L 324.5 127.5 Z"
        fill="#7E22CE"
        fillOpacity="0.28"
      />
    </svg>
  );
}

export function SkillCardCornerArc({ tone = 'purple' }: { tone?: 'purple' | 'blue' }) {
  const strokeClass =
    tone === 'blue'
      ? 'text-blue-300/70 group-hover:text-blue-400/85'
      : 'text-purple-300/65 group-hover:text-purple-400/85';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none absolute top-0 right-0 w-16 h-16 transition-colors duration-200 ${strokeClass}`}
    >
      <path
        d="M 16 0 C 16 26.5, 37.5 48, 64 48"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M 34 0 C 34 16.5, 47.5 30, 64 30"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeDasharray="2 3"
      />
    </svg>
  );
}
