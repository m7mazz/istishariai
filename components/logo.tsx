"use client";

interface LogoProps {
  isRTL: boolean;
}

export function Logo({ isRTL }: LogoProps) {
  return (
    <a
      href="#"
      aria-label="Istishari AI Hub Home"
      className={`flex items-center gap-3 no-underline focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
        isRTL ? "flex-row-reverse" : "flex-row"
      }`}
    >
      {/* Geometric Icon: Chat Bubble + Spark */}
      <svg
        className="h-8 w-8 flex-shrink-0 text-primary"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Chat bubble background */}
        <path
          d="M4 8C4 5.791 5.791 4 8 4h16c2.209 0 4 1.791 4 4v12c0 2.209-1.791 4-4 4h-3l-4 3v-3H8c-2.209 0-4-1.791-4-4V8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Spark/Star inside chat */}
        <g transform="translate(16, 12)">
          {/* Star points */}
          <path
            d="M0 -3 L1 -1 L3 0 L1 1 L0 3 L-1 1 L-3 0 L-1 -1 Z"
            fill="currentColor"
          />
        </g>
      </svg>

      {/* Text Container */}
      <div className="flex flex-col gap-0">
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-foreground">
            {isRTL ? "إستشاري" : "Istishari"}
          </span>
          <span className={`text-xs text-muted-foreground ${isRTL ? "mr-1" : "ml-1"}`}>
            {isRTL ? "|" : "|"}
          </span>
          <span className="text-lg font-bold text-primary">
            {isRTL ? "AI" : "AI"}
          </span>
          <span className="text-lg font-bold text-primary">
            {isRTL ? "Hub" : "Hub"}
          </span>
        </div>
      </div>
    </a>
  );
}
