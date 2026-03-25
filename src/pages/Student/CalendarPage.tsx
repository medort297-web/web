import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  ChevronRight,
  ChevronLeft,
  Bell,
  CheckCircle2,
  XCircle,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  useGetCalendarQuery,
  useRespondToSessionMutation,
} from "@/store/api";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const daysOfWeek = [
  "الأحد",
  "الإثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
];

const monthNames = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

const typeConfig = {
  session: {
    label: "حفظ",
    color: "bg-primary/10 text-primary border-primary/20",
  },
  review: {
    label: "مراجعة",
    color: "bg-accent/10 text-accent border-accent/20",
  },
  exam: {
    label: "اختبار",
    color: "bg-destructive/10 text-destructive border-destructive/20",
  },
} as const;

export default function CalendarPage() {
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState({
    month: now.getMonth(),
    year: now.getFullYear(),
  });
  const [selectedDate, setSelectedDate] = useState<number | null>(now.getDate());
  const { data } = useGetCalendarQuery(currentMonth);
  const [respondToSession, { isLoading }] = useRespondToSessionMutation();

  const today = new Date();
  const isCurrentMonth =
    today.getMonth() === currentMonth.month &&
    today.getFullYear() === currentMonth.year;
  const todayDate = isCurrentMonth ? today.getDate() : null;

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth((prev) => {
      let nextMonth = direction === "next" ? prev.month + 1 : prev.month - 1;
      let nextYear = prev.year;

      if (nextMonth > 11) {
        nextMonth = 0;
        nextYear += 1;
      } else if (nextMonth < 0) {
        nextMonth = 11;
        nextYear -= 1;
      }

      setSelectedDate(
        today.getMonth() === nextMonth && today.getFullYear() === nextYear
          ? today.getDate()
          : null,
      );

      return { month: nextMonth, year: nextYear };
    });
  };

  const monthEvents = useMemo(() => data?.events ?? [], [data?.events]);
  const activeSelectedDate = selectedDate ?? todayDate;
  const selectedEvents = useMemo(
    () =>
      monthEvents.filter(
        (event) => new Date(event.date).getDate() === activeSelectedDate,
      ),
    [activeSelectedDate, monthEvents],
  );

  const daysInMonth = new Date(
    currentMonth.year,
    currentMonth.month + 1,
    0,
  ).getDate();
  const firstDay = new Date(currentMonth.year, currentMonth.month, 1).getDay();

  const calendarDays = [];
  for (let index = 0; index < firstDay; index += 1) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    calendarDays.push(day);
  }

  const getArabicDaysText = (days: number): string => {
    if (days === 1) return "يوم واحد";
    if (days === 2) return "يومان";
    if (days >= 3 && days <= 10) return `${days} أيام`;
    return `${days} يومًا`;
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-6xl mx-auto"
    >
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">التقويم</h1>
        <p className="text-muted-foreground mt-1">
          جدول الجلسات والمراجعات والتذكيرات
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigateMonth("next")}
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
                <CardTitle className="text-lg">
                  {monthNames[currentMonth.month]} {currentMonth.year}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigateMonth("prev")}
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {daysOfWeek.map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs text-muted-foreground font-medium py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                  if (day === null) return <div key={`empty-${index}`} />;

                  const dayEvents = monthEvents.filter(
                    (event) => new Date(event.date).getDate() === day,
                  );
                  const isSelected = day === activeSelectedDate;
                  const isToday = day === todayDate;

                  return (
                    <button
                      key={day}
                      aria-label={`${day} ${monthNames[currentMonth.month]}`}
                      aria-pressed={isSelected}
                      className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all text-sm relative cursor-pointer ${
                        isSelected
                          ? "gradient-primary text-primary-foreground shadow-md"
                          : isToday
                            ? "ring-2 ring-primary bg-primary/10"
                            : "hover:bg-muted"
                      }`}
                      onClick={() => setSelectedDate(day)}
                    >
                      <span className="font-medium">{day}</span>
                      {dayEvents.length > 0 && (
                        <div className="flex gap-0.5">
                          {dayEvents.map((event) => (
                            <div
                              key={event.id}
                              className={`w-1.5 h-1.5 rounded-full ${
                                isSelected
                                  ? "bg-primary-foreground/70"
                                  : event.type === "session"
                                    ? "bg-primary"
                                    : event.type === "review"
                                      ? "bg-accent"
                                      : "bg-destructive"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  <span>حفظ</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                  <span>مراجعة</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive" />
                  <span>اختبار</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {activeSelectedDate && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              <Card className="shadow-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">
                    أحداث يوم {activeSelectedDate} {monthNames[currentMonth.month]}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedEvents.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      لا توجد أحداث في هذا اليوم
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {selectedEvents.map((event) => (
                        <div
                          key={event.id}
                          className={`p-3 rounded-xl border ${typeConfig[event.type].color}`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-medium text-sm">{event.title}</p>
                            <Badge variant="outline" className="text-[10px]">
                              {typeConfig[event.type].label}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-3 text-xs opacity-80">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {event.time}
                            </span>
                            {event.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {event.location}
                              </span>
                            )}
                          </div>
                          {event.type !== "review" && (
                            <div className="flex gap-2 mt-2">
                              <Button
                                variant="glow"
                                size="sm"
                                className="text-xs gap-1 h-7"
                                onClick={() =>
                                  respondToSession({
                                    status: "confirmed",
                                    eventId: event.id,
                                  }).unwrap()
                                }
                                disabled={
                                  isLoading || event.responseStatus === "confirmed"
                                }
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                {event.responseStatus === "confirmed"
                                  ? "تم التأكيد"
                                  : "تأكيد الحضور"}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs gap-1 h-7"
                                onClick={() =>
                                  respondToSession({
                                    status: "excused",
                                    eventId: event.id,
                                  }).unwrap()
                                }
                                disabled={
                                  isLoading || event.responseStatus === "excused"
                                }
                              >
                                <XCircle className="h-3 w-3" />
                                {event.responseStatus === "excused"
                                  ? "تم الاعتذار"
                                  : "اعتذار"}
                              </Button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>

        <motion.div variants={item}>
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Bell className="h-5 w-5 text-accent" />
                التذكيرات القادمة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(data?.reminders ?? []).map((reminder) => (
                <div
                  key={reminder.id}
                  className={`p-3 rounded-xl border ${typeConfig[reminder.type].color}`}
                >
                  <p className="font-medium text-sm">{reminder.title}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-xs opacity-80 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {reminder.time}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      بعد {getArabicDaysText(reminder.daysLeft)}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-card mt-4">
            <CardHeader>
              <CardTitle className="text-base">إحصائيات الشهر</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                {
                  label: "جلسات محجوزة",
                  value: data?.stats.bookedSessions ?? "0",
                  icon: CalendarDays,
                },
                {
                  label: "جلسات مكتملة",
                  value: data?.stats.completedSessions ?? "0",
                  icon: CheckCircle2,
                },
                {
                  label: "مراجعات",
                  value: data?.stats.reviews ?? "0",
                  icon: Clock,
                },
                {
                  label: "نسبة الحضور",
                  value: data?.stats.attendanceRate ?? "0%",
                  icon: Bell,
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between p-2 rounded-lg bg-muted/30"
                >
                  <div className="flex items-center gap-2">
                    <stat.icon className="h-4 w-4 text-primary" />
                    <span className="text-sm">{stat.label}</span>
                  </div>
                  <span className="font-bold text-sm">{stat.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
