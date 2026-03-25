import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Clock,
  CalendarDays,
  BookOpen,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProgressRing from "@/components/student/ProgressRing";
import QuoteCard from "@/components/student/QuoteCard";
import {
  useGetDashboardQuery,
  useRespondToSessionMutation,
} from "@/store/api";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Dashboard() {
  const { data } = useGetDashboardQuery();
  const [respondToSession, { isLoading }] = useRespondToSessionMutation();

  const studentName = data?.studentName ?? "الطالب";
  const firstName = studentName.split(" ")[0] ?? studentName;
  const sessionStatus = data?.nextSession.status ?? "pending";

  const handleResponse = async (status: "confirmed" | "excused") => {
    await respondToSession({ status }).unwrap();
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-6xl mx-auto"
    >
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">أهلًا {firstName} 👋</h1>
        <p className="text-muted-foreground mt-1">
          مرحبًا بك في واجهة الحفّاظ، رحلتك مع القرآن تبدأ هنا
        </p>
      </motion.div>

      <motion.div variants={item}>
        <QuoteCard
          text={data?.quote.text}
          source={data?.quote.source}
        />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div variants={item}>
          <Card className="shadow-card hover:shadow-elevated transition-shadow duration-300 h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-primary" />
                الجلسة القادمة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center">
                <p className="text-4xl font-bold tracking-tight">
                  {data?.nextSession.time ?? "17:00"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {data?.nextSession.dateLabel ?? "السبت، 28 مارس 2026"}
                </p>
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  variant="glow"
                  className="flex-1 gap-2"
                  onClick={() => handleResponse("confirmed")}
                  disabled={isLoading || sessionStatus === "confirmed"}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {sessionStatus === "confirmed" ? "تم الحجز" : "تأكيد الحضور"}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 gap-2 text-muted-foreground"
                  onClick={() => handleResponse("excused")}
                  disabled={isLoading || sessionStatus === "excused"}
                >
                  <XCircle className="h-4 w-4" />
                  {sessionStatus === "excused" ? "تم الاعتذار" : "لا أستطيع"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="shadow-card hover:shadow-elevated transition-shadow duration-300 h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                مسار الحفظ
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-3">
              <ProgressRing
                value={data?.memorization.percent ?? 14.4}
                size={120}
                strokeWidth={10}
                color="primary"
              />
              <div className="text-center">
                <p className="text-sm font-medium">
                  {data?.memorization.subtitle ?? "إنجاز المصحف"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {data?.memorization.partsLabel ?? "خاتم من ٧ أجزاء"}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="shadow-card hover:shadow-elevated transition-shadow duration-300 h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                مسار المراجعة
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-3">
              <ProgressRing
                value={data?.review.percent ?? 0}
                size={120}
                strokeWidth={10}
                color="accent"
              />
              <div className="text-center">
                <p className="text-sm font-medium">
                  {data?.review.title ?? "جاري المتابعة"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {data?.review.subtitle ?? "لم يتم تفعيل تسميع الماضي لك بعد"}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card className="shadow-card">
          <CardContent className="py-4">
            <div className="flex flex-wrap gap-3 justify-center">
              <Button asChild variant="soft" className="gap-2">
                <Link to="/quran">
                  <BookOpen className="h-4 w-4" />
                  المصحف
                </Link>
              </Button>
              <Button asChild variant="soft" className="gap-2">
                <Link to="/sessions">
                  <Clock className="h-4 w-4" />
                  سجل الماضي
                </Link>
              </Button>
              <Button asChild variant="soft" className="gap-2">
                <Link to="/progress">
                  <CalendarDays className="h-4 w-4" />
                  متابعة التقدم
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
