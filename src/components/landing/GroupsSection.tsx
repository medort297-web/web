/* eslint-disable @typescript-eslint/no-explicit-any */
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Users, MapPin, ChevronLeft, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Groups } from "@/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.65, ease: "easeOut" as const },
  }),
};

type GroupMode = "online" | "onsite";
type GroupStatus = "available" | "full";

const tone = {
  online: {
    badge: "bg-primary/10 text-primary border-primary/20",
    dot: "bg-primary",
    icon: "text-primary",
    glow: "bg-primary/12",
    timeText: "text-primary",
  },
  onsite: {
    badge: "bg-success/10 text-success border-success/20",
    dot: "bg-success",
    icon: "text-success",
    glow: "bg-success/12",
    timeText: "text-success",
  },
} as const;

const statusTone = {
  available: {
    label: "متاحة",
    badge: "bg-success/10 text-success border-success/20",
    dot: "bg-success",
  },
  full: {
    label: "مغلقة",
    badge: "bg-red-500/10 text-red-600 border-red-500/20 ",
    dot: "bg-red-600",
  },
} as const;

export default function GroupsSection() {
  return (
    <section id="groups" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold mb-3 block">
            الحلقات
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            اختر الحلقة المناسبة وابدأ رحلتك
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            حلقات متنوعة تناسب جميع المستويات والأوقات
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8  items-stretch">
          {Groups.map((group, i) => {
            const groupMode: GroupMode =
              (group as any).mode ?? (group?.location === "حضوري" ? "onsite" : "online");

            const groupStatus: GroupStatus = group.status ?? "available";

            const t = tone[groupMode];
            const st = statusTone[groupStatus];

            return (
              <motion.div
                key={group.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="h-full"
              >
                <Card
                  className={[
                    "h-full overflow-hidden group relative",
                    "border border-border/50 bg-card/55 backdrop-blur-xl",
                    "shadow-card hover:shadow-elevated transition-all duration-500",
                    "hover:-translate-y-2",
                  ].join(" ")}
                >
                  {/* Glow */}
                  <div
                    className={[
                      "pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-3xl",
                      "opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                      t.glow,
                    ].join(" ")}
                  />

                  <CardContent className="p-6 h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-5">
                      <div className="min-w-0">
                        <h3 className="text-xl font-bold mb-1 truncate">
                          {group.name}
                        </h3>
                        <p className="text-sm text-muted-foreground truncate">
                          {group.teacher}
                        </p>
                      </div>
                      <span
                        className={[
                          "text-xs font-medium px-3 py-1.5 rounded-full border inline-flex items-center gap-2",
                          st.badge,
                        ].join(" ")}
                      >
                        <span className={`h-2 w-2 rounded-full ${st.dot}`} />
                        {st.label}
                      </span>
                    </div>

                    {/* Pills */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/20 border border-border/40 px-3 py-1.5 rounded-full backdrop-blur-md">
                        <Users className={`h-3.5 w-3.5 ${t.icon}`} />
                        {group.students} طالب
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/20 border border-border/40 px-3 py-1.5 rounded-full backdrop-blur-md">
                        <MapPin className={`h-3.5 w-3.5 ${t.icon}`} />
                        {group.location}
                      </div>
                    </div>

                    {/* ✅ Schedule like الصورة */}
                    <div className="mb-7 rounded-2xl bg-muted/10 border border-border/50 overflow-hidden">
                      {/* header */}
                      <div className="px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-9 h-9 rounded-xl bg-muted/20 border border-border/40 flex items-center justify-center">
                            <Calendar className={`h-4 w-4 ${t.icon}`} />
                          </span>
                          <span className="text-sm font-semibold">
                            المواعيد:
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-border/35" />

                      {/* rows */}
                      <div className="px-4 py-2">
                        {group.times.map((time, idx) => (
                          <div key={`${time.day}-${idx}`}>
                            <div className="flex items-center justify-between py-2.5">
                              {/* day pill (يمين) */}
                              <span className=" px-2.5 py-1 rounded-md bg-muted/20 border border-border/40 text-muted-foreground font-medium">
                                {time.day}
                              </span>

                              {/* times (يسار) */}
                              <div
                                className={`flex items-center gap-2 font-semibold ${t.timeText}`}
                              >
                                <span className="tabular-nums">
                                  {time.from}
                                </span>
                                <ChevronLeft
                                  className={`h-4 w-4 ${t.timeText}/60`}
                                />
                                <span className="tabular-nums">{time.to}</span>
                              </div>
                            </div>

                            {/* divider between rows */}
                            {idx !== group.times.length - 1 && (
                              <div className="border-t border-border/25" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    {groupStatus === "full" ? (
                      <Button
                        variant="outline"
                        className="w-full gap-2 cursor-not-allowed  bg-muted border-border/50 text-muted-foreground"
                        disabled
                      >
                        التسجيل مغلق
                        <Lock className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Link
                        to={`/signup?group=${group.id}`}
                        className="mt-auto"
                      >
                        <Button
                          variant="glow"
                          className="w-full gap-2 cursor-pointer"
                        >
                          تفاصيل وحجز
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
