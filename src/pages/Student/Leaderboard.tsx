import { motion } from "framer-motion";
import { Award, Crown, Flame, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetLeaderboardQuery } from "@/store/api";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Leaderboard() {
  const { data } = useGetLeaderboardQuery();
  const students = data?.students ?? [];
  const currentUser = students.find((student) => student.isCurrentUser);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-4xl mx-auto"
    >
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">لوحة المتصدرين</h1>
        <p className="text-muted-foreground mt-1">
          ترتيب الطلاب حسب النقاط والإنجازات
        </p>
      </motion.div>

      {students.length >= 3 && (
        <motion.div variants={item}>
          <div className="grid grid-cols-3 gap-3 items-end">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-2 text-xl font-bold ring-4 ring-muted">
                {students[1].avatar}
              </div>
              <p className="text-sm font-semibold truncate">{students[1].name}</p>
              <Badge variant="secondary" className="mt-1">
                {students[1].points} نقطة
              </Badge>
              <div className="h-20 gradient-hero rounded-t-xl mt-3 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary-foreground/80">
                  2
                </span>
              </div>
            </div>

            <div className="text-center">
              <div className="relative">
                <Crown className="h-6 w-6 text-accent absolute -top-3 left-1/2 -translate-x-1/2" />
                <div className="w-20 h-20 rounded-full gradient-accent flex items-center justify-center mx-auto mb-2 text-2xl font-bold text-accent-foreground ring-4 ring-accent/30">
                  {students[0].avatar}
                </div>
              </div>
              <p className="text-sm font-bold truncate">{students[0].name}</p>
              <Badge className="gradient-accent text-accent-foreground mt-1">
                {students[0].points} نقطة
              </Badge>
              <div className="h-28 gradient-accent rounded-t-xl mt-3 flex items-center justify-center">
                <span className="text-4xl font-bold text-accent-foreground/80">
                  1
                </span>
              </div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-2 text-xl font-bold text-primary-foreground ring-4 ring-primary/30">
                {students[2].avatar}
              </div>
              <p className="text-sm font-semibold truncate">{students[2].name}</p>
              <Badge variant="secondary" className="mt-1">
                {students[2].points} نقطة
              </Badge>
              <div className="h-16 gradient-primary rounded-t-xl mt-3 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary-foreground/80">
                  3
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {currentUser && (
        <motion.div variants={item}>
          <Card className="shadow-card ring-2 ring-primary/50 bg-primary/5">
            <CardContent className="py-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                  {currentUser.rank}
                </div>
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                  {currentUser.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-semibold">
                    {currentUser.name} <Badge className="mr-1 text-xs">أنت</Badge>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {currentUser.points} نقطة • {currentUser.juzCompleted} أجزاء
                  </p>
                </div>
                <div className="flex items-center gap-1 text-accent">
                  <Flame className="h-5 w-5" />
                  <span className="font-bold">{currentUser.streak}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <motion.div variants={item}>
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Trophy className="h-5 w-5 text-accent" />
              الترتيب الكامل
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {students.slice(3).map((student) => (
              <motion.div
                key={`${student.rank}-${student.name}`}
                variants={item}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                  student.isCurrentUser
                    ? "bg-primary/10 ring-1 ring-primary/30"
                    : "hover:bg-muted/50"
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground">
                  {student.rank}
                </div>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    student.isCurrentUser
                      ? "gradient-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {student.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {student.name}
                    {student.isCurrentUser && (
                      <Badge className="mr-1 text-[10px]">أنت</Badge>
                    )}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{student.juzCompleted} أجزاء</span>
                    <span className="flex items-center gap-0.5">
                      <Flame className="h-3 w-3 text-accent" />
                      {student.streak} يوم
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Award className="h-3 w-3" />
                      {student.badges}
                    </span>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold">
                    {student.points.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-muted-foreground">نقطة</p>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
