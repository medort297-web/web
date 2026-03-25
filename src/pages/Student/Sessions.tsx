import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  useGetSessionsQuery,
  useRespondToSessionMutation,
} from "@/store/api";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const statusColor: Record<string, string> = {
  حاضر: "bg-success/15 text-success border-success/20",
  غائب: "bg-destructive/15 text-destructive border-destructive/20",
  معذرة: "bg-warning/15 text-warning border-warning/20",
};

export default function Sessions() {
  const { data } = useGetSessionsQuery();
  const [respondToSession, { isLoading }] = useRespondToSessionMutation();
  const attendanceByMonth = data?.attendanceByMonth ?? [];
  const defaultMonth = attendanceByMonth[0]?.month ?? "";
  const [expandedMonth, setExpandedMonth] = useState<string>(defaultMonth);
  const activeMonth = expandedMonth || defaultMonth;
  const monthRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!activeMonth) return;

    const timer = window.setTimeout(() => {
      monthRefs.current[activeMonth]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [activeMonth]);

  const sessionStatus = data?.upcomingSession.status ?? "pending";
  const stats = useMemo(
    () => [
      {
        label: "إجمالي الجلسات",
        value: String(data?.stats.totalSessions ?? 0),
        icon: CalendarDays,
      },
      {
        label: "حاضر",
        value: String(data?.stats.presentCount ?? 0),
        icon: CheckCircle2,
      },
      {
        label: "غائب",
        value: String(data?.stats.absentCount ?? 0),
        icon: XCircle,
      },
      {
        label: "معذرة",
        value: String(data?.stats.excusedCount ?? 0),
        icon: Clock,
      },
    ],
    [data],
  );

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-6xl mx-auto"
    >
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">الجلسات والحضور</h1>
        <p className="text-muted-foreground mt-1">إدارة جلساتك وسجل الحضور</p>
      </motion.div>

      <motion.div variants={item}>
        <Card className="shadow-card gradient-hero text-primary-foreground overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-4 left-4 w-32 h-32 rounded-full border-2 border-primary-foreground/30" />
            <div className="absolute bottom-4 right-4 w-24 h-24 rounded-full border border-primary-foreground/20" />
          </div>
          <CardContent className="py-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-right space-y-2">
                <p className="text-sm opacity-80">الجلسة القادمة</p>
                <p className="text-5xl font-bold">
                  {data?.upcomingSession.time ?? "17:00"}
                </p>
                <p className="text-sm opacity-80">
                  {data?.upcomingSession.dateLabel ?? "السبت، 28 مارس 2026"}
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="glow"
                  size="lg"
                  className="gap-2"
                  onClick={() =>
                    respondToSession({ status: "confirmed" }).unwrap()
                  }
                  disabled={isLoading || sessionStatus === "confirmed"}
                >
                  <CheckCircle2 className="h-5 w-5" />
                  {sessionStatus === "confirmed"
                    ? "تم تأكيد الحضور"
                    : "تأكيد الحضور"}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1 gap-2 text-muted-foreground"
                  onClick={() => respondToSession({ status: "excused" }).unwrap()}
                  disabled={isLoading || sessionStatus === "excused"}
                >
                  <XCircle className="h-5 w-5" />
                  {sessionStatus === "excused" ? "تم الاعتذار" : "اعتذار"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <Card key={idx} className="shadow-card">
              <CardContent className="pt-6 flex flex-col items-center gap-2">
                <stat.icon className="h-5 w-5 text-primary" />
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      <motion.div variants={item}>
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-base">سجل المتابعة والتقييم</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {attendanceByMonth.map((monthData) => (
              <div
                key={monthData.month}
                ref={(element) => {
                  monthRefs.current[monthData.month] = element;
                }}
                className="border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedMonth(
                      activeMonth === monthData.month ? "" : monthData.month,
                    )
                  }
                  className="w-full flex items-center justify-between p-3 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-primary" />
                    <span className="font-medium">{monthData.month}</span>
                    <Badge variant="secondary" className="text-xs">
                      {monthData.records.length} جلسة
                    </Badge>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                      activeMonth === monthData.month ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {activeMonth === monthData.month && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="border-t">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-muted/30">
                            <th className="p-3 text-right font-medium text-muted-foreground">
                              التاريخ
                            </th>
                            <th className="p-3 text-right font-medium text-muted-foreground">
                              الحالة
                            </th>
                            <th className="p-3 text-right font-medium text-muted-foreground">
                              التقييم
                            </th>
                            <th className="p-3 text-right font-medium text-muted-foreground">
                              ملاحظات
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {monthData.records.map((record, idx) => (
                            <tr
                              key={`${record.date}-${idx}`}
                              className="border-t hover:bg-muted/20 transition-colors"
                            >
                              <td className="p-3">{record.date}</td>
                              <td className="p-3">
                                <span
                                  className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${statusColor[record.status]}`}
                                >
                                  {record.status}
                                </span>
                              </td>
                              <td className="p-3">
                                {record.evaluation && (
                                  <Badge variant="outline" className="text-xs">
                                    {record.evaluation}
                                  </Badge>
                                )}
                              </td>
                              <td className="p-3 text-muted-foreground">
                                {record.notes || "—"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
