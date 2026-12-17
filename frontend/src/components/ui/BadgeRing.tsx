import { cn } from "@/lib/utils";

interface BadgeRingProps {
  name: string;
  color: string;
  svgUrl: string;
  currentLevel: number;
  maxLevel: number;
  animated?: boolean;
}

const RING_SIZE_PX = 36;
const STROKE_WIDTH_PX = 3;
const SEGMENT_GAP_PX = 3;

const COLOR_TOKEN_TO_STROKE_CLASS: Record<string, string> = {
  blue: "stroke-logo-blue",
  red: "stroke-logo-red",
  yellow: "stroke-logo-yellow",
  green: "stroke-logo-green",
  development: "stroke-section-development",
  marketing: "stroke-section-marketing",
  management: "stroke-section-management",
  action: "stroke-action",
};

function resolveStrokeClass(rawColor: string): string {
  const normalized = rawColor.trim().toLowerCase();
  if (normalized in COLOR_TOKEN_TO_STROKE_CLASS) {
    return COLOR_TOKEN_TO_STROKE_CLASS[normalized];
  }
  if (normalized.includes("4285f4") || normalized.includes("2359c5")) {
    //normalized?
    return "stroke-logo-blue";
  }
  if (normalized.includes("e74639") || normalized.includes("c52a28")) {
    return "stroke-logo-red";
  }
  if (
    normalized.includes("fbbc04") ||
    normalized.includes("e69100") ||
    normalized.includes("ffd527")
  ) {
    return "stroke-logo-yellow";
  }
  if (
    normalized.includes("34a853") ||
    normalized.includes("25824b") ||
    normalized.includes("5cde6d")
  ) {
    return "stroke-logo-green";
  }
  return "stroke-action";
}

export function BadgeRing({
  name,
  color,
  svgUrl,
  currentLevel,
  maxLevel,
  animated = false,
}: BadgeRingProps) {
  const radiusPx = (RING_SIZE_PX - STROKE_WIDTH_PX) / 2;
  const circumferencePx = 2 * Math.PI * radiusPx;
  const gapPx = maxLevel > 1 ? SEGMENT_GAP_PX : 0;
  const segmentLengthPx = Math.max(
    0,
    (circumferencePx - gapPx * maxLevel) / maxLevel,
  );
  const completedStrokeClass = resolveStrokeClass(color);

  return (
    <div
      title={`${name} - poziom ${currentLevel}/${maxLevel}`}
      className={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center transition-transform duration-150 hover:scale-110",
        animated && "animate-pulse",
      )}
    >
      <svg
        viewBox={`0 0 ${RING_SIZE_PX} ${RING_SIZE_PX}`}
        className="size-full -rotate-90"
      >
        {Array.from({ length: maxLevel }).map((_, segmentIndex) => {
          const isCompleted = segmentIndex < currentLevel;
          const offsetPx = segmentIndex * (segmentLengthPx + gapPx);

          return (
            <circle
              key={segmentIndex}
              cx={RING_SIZE_PX / 2}
              cy={RING_SIZE_PX / 2}
              r={radiusPx}
              fill="transparent"
              strokeWidth={STROKE_WIDTH_PX}
              strokeDasharray={`${segmentLengthPx} ${circumferencePx - segmentLengthPx}`}
              strokeDashoffset={-offsetPx}
              strokeLinecap="butt"
              className={isCompleted ? completedStrokeClass : "stroke-muted"}
            />
          );
        })}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        {/* static export serves dynamic badge svgs directly without next image optimization */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgUrl} alt={name} className="size-4 object-contain" />
      </div>
    </div>
  );
}
