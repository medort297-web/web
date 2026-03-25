
import { motion } from 'framer-motion';
type WhatsAppWaveformProps = {
  active?: boolean;                 // يتحرك وقت التسجيل فقط
  tone?: "primary" | "accent";      // لون الموجة
  className?: string;
};

const WA_BARS = [
  0.10,0.12,0.14,0.18,0.22,0.28,0.36,0.48,0.62,0.78,0.92,1.00,
  0.92,0.78,0.62,0.48,0.36,0.68,0.52,0.58,0.74,0.42,0.55,
  0.62,0.74,0.58,0.74,0.32,0.74,0.68,0.82,0.86,0.96,
  0.86,0.72,0.58,0.44,0.32,0.24,0.18,0.14,0.12
];

export default function WhatsAppWaveform({
  active = false,
  tone = "primary",
  className = "",
}: WhatsAppWaveformProps) {
  const bar = tone === "primary" ? "bg-primary/80" : "bg-accent/80";

  return (
    <div className={`w-full ${className}`}>
      <div className="relative w-full overflow-hidden rounded-lg bg-muted/10 px-2 py-3">
        {/* shine خفيف */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)",
          }}
          animate={active ? { x: ["-120%", "120%"] } : { x: "0%" }}
          transition={
            active
              ? { duration: 1.8, repeat: Infinity, ease: "linear" }
              : { duration: 0 }
          }
        />

        {/* bars - FULL WIDTH */}
        <div className="flex items-center w-full gap-1">
          {WA_BARS.map((h, i) => (
            <motion.span
              key={i}
              className={`${bar} rounded-full flex-1 min-w-0.5 max-w-1.5`}
              style={{
                height: `${Math.round(6 + h * 22)}px`,
                transformOrigin: "center",
              }}
              animate={
                active
                  ? { scaleY: [0.85, 1.25, 0.95, 1.15, 0.9] }
                  : { scaleY: 1 }
              }
              transition={{
                duration: 1.2 + (i % 7) * 0.08,
                repeat: active ? Infinity : 0,
                repeatType: "mirror",
                ease: "easeInOut",
                delay: i * 0.02,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}