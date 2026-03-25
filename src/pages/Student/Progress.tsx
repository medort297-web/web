import { motion } from "framer-motion";
import { TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProgressRing from "@/components/student/ProgressRing";
import PerformanceChart from "@/components/student/PerformanceChart";
import { useGetProgressQuery } from "@/store/api";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Progress() {
  const { data } = useGetProgressQuery();
  const memorization = data?.memorization;
  const review = data?.review;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-6xl mx-auto"
    >
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">التقدم والأداء</h1>
        <p className="text-muted-foreground mt-1">
          تتبع تقدمك في الحفظ والمراجعة
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div variants={item}>
          <Card className="shadow-card hover:shadow-elevated transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <div className="w-2 h-2 rounded-full bg-primary" />
                مسار الحفظ
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <ProgressRing
                value={memorization?.percent ?? 14.4}
                size={160}
                strokeWidth={14}
                color="primary"
              />
              <div className="text-center space-y-1">
                <p className="text-lg font-semibold">
                  {(memorization?.percent ?? 14.4).toFixed(1)}% من المصحف
                </p>
                <p className="text-sm text-muted-foreground">
                  {memorization?.summary ?? "أنجزت حفظ 4.3 أجزاء من أصل 30"}
                </p>
              </div>
              <div className="w-full grid grid-cols-3 gap-3 mt-2">
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-lg font-bold text-secondary-foreground">
                    {memorization?.parts ?? 4.3}
                  </p>
                  <p className="text-xs text-muted-foreground">أجزاء محفوظة</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-lg font-bold text-secondary-foreground">
                    {memorization?.pages ?? 86}
                  </p>
                  <p className="text-xs text-muted-foreground">صفحات</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-lg font-bold text-secondary-foreground">
                    {memorization?.surahsOrSessions ?? 7}
                  </p>
                  <p className="text-xs text-muted-foreground">سور</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="shadow-card hover:shadow-elevated transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <div className="w-2 h-2 rounded-full bg-accent" />
                مسار المراجعة
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <ProgressRing
                value={review?.percent ?? 0}
                size={160}
                strokeWidth={14}
                color="accent"
              />
              <div className="text-center space-y-1">
                <p className="text-lg font-semibold">
                  {(review?.percent ?? 0).toFixed(0)}% من المراجعة
                </p>
                <p className="text-sm text-muted-foreground">
                  {review?.summary ?? "لم يتم تفعيل تسميع الماضي لك بعد"}
                </p>
              </div>
              <div className="w-full grid grid-cols-3 gap-3 mt-2">
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-lg font-bold text-secondary-foreground">
                    {review?.parts ?? 0}
                  </p>
                  <p className="text-xs text-muted-foreground">أجزاء مراجَعة</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-lg font-bold text-secondary-foreground">
                    {review?.pages ?? 0}
                  </p>
                  <p className="text-xs text-muted-foreground">صفحات</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-lg font-bold text-secondary-foreground">
                    {review?.surahsOrSessions ?? 0}
                  </p>
                  <p className="text-xs text-muted-foreground">جلسات</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-4 w-4 text-primary" />
              مؤشر الأداء
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PerformanceChart data={data?.chart} />
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <h2 className="text-lg font-semibold mb-3">المقارنة الشهرية</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(data?.monthlyStats ?? []).map((stat, idx) => (
            <Card
              key={`${stat.label}-${idx}`}
              className="shadow-card hover:shadow-elevated transition-shadow"
            >
              <CardContent className="pt-6 text-center space-y-2">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold">
                  {stat.pages.toLocaleString("ar-SA")}
                </p>
                <div
                  className={`flex items-center justify-center gap-1 text-sm ${
                    stat.trend === "up" ? "text-success" : "text-destructive"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  <span>صفحة</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
