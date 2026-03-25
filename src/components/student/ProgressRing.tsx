interface ProgressRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: "primary" | "accent" | "success";
}

const colorMap = {
  primary: "hsl(162, 55%, 32%)",
  accent: "hsl(38, 90%, 52%)",
  success: "hsl(152, 60%, 42%)",
};

const bgColorMap = {
  primary: "hsl(162, 55%, 32%, 0.12)",
  accent: "hsl(38, 90%, 52%, 0.12)",
  success: "hsl(152, 60%, 42%, 0.12)",
};

const ProgressRing = ({
  value,
  size = 120,
  strokeWidth = 10,
  color = "primary",
}: ProgressRingProps) => {
 const clampedValue = Math.min(100, Math.max(0, value));

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (clampedValue / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColorMap[color]}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colorMap[color]}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xl font-bold">{clampedValue}%</span>
      </div>
    </div>
  );
};

export default ProgressRing;
