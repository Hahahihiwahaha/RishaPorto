/**
 * Pure-CSS, GPU-composited background shooting stars (0 KB client JS, 0% main-thread CPU):
 * Streaking diagonally upper-right -> lower-left with tapered iridescent trails
 * and subtle 4-point cross-flare heads.
 */

interface ShootingStarSpec {
  top: string;
  left: string;
  width: number;
  duration: string;
  delay: string;
  tint: string;
  flare?: boolean;
  mobileHidden?: boolean;
}

const SHOOTING_STARS: ShootingStarSpec[] = [
  { top: "8%", left: "80%", width: 165, duration: "8.2s", delay: "-1.4s", tint: "#eb9eff", flare: true },
  { top: "22%", left: "95%", width: 130, duration: "10.5s", delay: "-5.2s", tint: "#9cfce8" },
  { top: "2%", left: "56%", width: 150, duration: "12.0s", delay: "-8.1s", tint: "#8fa7ff", flare: true },
  { top: "38%", left: "98%", width: 175, duration: "9.4s", delay: "-3.3s", tint: "#ffd6a5", flare: true },
  { top: "54%", left: "90%", width: 125, duration: "13.6s", delay: "-10.2s", tint: "#eb9eff", mobileHidden: true },
];

export function CosmicAmbience() {
  return (
    <div
      aria-hidden="true"
      className="cosmic-layer pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {SHOOTING_STARS.map((star, idx) => (
        <span
          key={idx}
          className={`shooting-star ${star.flare ? "shooting-star--flare" : ""} ${
            star.mobileHidden ? "hidden sm:block" : "block"
          }`}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.width}px`,
            animationDuration: star.duration,
            animationDelay: star.delay,
            ["--star-tint" as string]: star.tint,
          }}
        />
      ))}
    </div>
  );
}
