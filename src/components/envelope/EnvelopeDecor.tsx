/** Soft floral framing + SVG silk ribbon (no PNG / no checkerboard) */
export function EnvelopeDecor() {
  return (
    <div className="envelope-decor" aria-hidden="true">
      <img className="envelope-decor__photo envelope-decor__photo--tl" src="/decor/flower-cluster.jpg" alt="" />
      <img className="envelope-decor__photo envelope-decor__photo--tr" src="/decor/flower-cluster.jpg" alt="" />
      <img className="envelope-decor__photo envelope-decor__photo--bl" src="/decor/flower-cluster.jpg" alt="" />
      <img className="envelope-decor__photo envelope-decor__photo--br" src="/decor/flower-cluster.jpg" alt="" />

      <svg className="envelope-decor__silk envelope-decor__silk--tl" viewBox="0 0 420 110" overflow="visible">
        <defs>
          <linearGradient id="silkBody" x1="0" y1="0.2" x2="1" y2="0.5">
            <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
            <stop offset="10%" stopColor="#D8C097" stopOpacity="0.92" />
            <stop offset="35%" stopColor="#F8F0E0" stopOpacity="0.98" />
            <stop offset="55%" stopColor="#C9A76A" stopOpacity="0.88" />
            <stop offset="78%" stopColor="#EFE2C8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D4B98A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="silkShade" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFFBF4" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#C9A76A" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#8B6840" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        {/* Soft ground shadow — path only, no filter box */}
        <path
          fill="rgba(74,52,32,0.16)"
          transform="translate(2 5)"
          d="M14 64
             C 48 40 86 30 126 34
             C 160 38 186 54 218 60
             C 256 68 294 60 336 50
             C 364 42 390 38 410 44
             L 408 60
             C 388 54 362 58 334 66
             C 292 76 254 84 216 76
             C 184 70 158 54 124 50
             C 84 46 48 56 12 80
             Z"
        />
        <path
          fill="url(#silkBody)"
          d="M12 62
             C 46 38 84 28 124 32
             C 158 36 184 52 216 58
             C 254 66 292 58 334 48
             C 362 40 388 36 408 42
             L 406 58
             C 386 52 360 56 332 64
             C 290 74 252 82 214 74
             C 182 68 156 52 122 48
             C 82 44 46 54 10 78
             Z"
        />
        <path
          fill="url(#silkShade)"
          opacity="0.55"
          d="M22 54
             C 54 36 90 30 126 34
             C 158 38 182 50 212 56
             C 248 64 284 56 324 48
             C 350 42 376 38 400 42
             L 398 50
             C 374 46 348 50 322 58
             C 282 66 246 74 210 66
             C 180 60 156 48 124 44
             C 88 40 54 46 20 64
             Z"
        />
        <path
          d="M124 34 C158 40 184 54 216 60"
          fill="none"
          stroke="#8B6840"
          strokeWidth="0.7"
          opacity="0.2"
        />
        <path
          d="M216 58 C254 66 292 58 324 50"
          fill="none"
          stroke="#FFF8EE"
          strokeWidth="1.1"
          opacity="0.4"
        />
      </svg>

      <svg className="envelope-decor__silk envelope-decor__silk--br" viewBox="0 0 320 90" overflow="visible">
        <defs>
          <linearGradient id="silkBody2" x1="1" y1="0" x2="0" y2="0.2">
            <stop offset="0%" stopColor="#EAD9BC" stopOpacity="0" />
            <stop offset="22%" stopColor="#D4B98A" stopOpacity="0.82" />
            <stop offset="62%" stopColor="#F4E8D4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#C9A76A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          fill="rgba(74,52,32,0.12)"
          transform="translate(1 4)"
          d="M304 24
             C 266 40 216 54 164 56
             C 116 58 68 48 22 36
             L 26 52
             C 74 64 122 74 170 72
             C 222 70 272 56 308 40
             Z"
        />
        <path
          fill="url(#silkBody2)"
          d="M308 22
             C 270 38 220 52 168 54
             C 120 56 72 46 24 34
             L 28 50
             C 76 62 124 72 172 70
             C 224 68 274 54 312 38
             Z"
        />
        <path
          fill="#FFF8EE"
          opacity="0.28"
          d="M296 28
             C 260 42 216 52 168 54
             C 124 56 80 48 40 38
             L 42 46
             C 82 56 124 64 168 62
             C 216 60 260 50 298 36
             Z"
        />
      </svg>

      <div className="envelope-decor__cast envelope-decor__cast--tl" />
      <div className="envelope-decor__cast envelope-decor__cast--tr" />
    </div>
  );
}
