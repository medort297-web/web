import { motion } from "framer-motion";
import { useState } from "react";
import { Star, Trophy, Medal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AllTimeStudents, MonthlyStudents } from "@/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.5, ease: "easeOut" as const },
  }),
};

const getRankIcon = (rank: number) => {
  if (rank === 1) return <Trophy className="h-5 w-5" />;
  if (rank === 2) return <Medal className="h-5 w-5" />;
  if (rank === 3) return <Medal className="h-5 w-5" />;
  return <Star className="h-4 w-4" />;
};

const getRankStyle = (rank: number) => {
  if (rank === 1) return "gradient-accent text-accent-foreground";
  if (rank === 2) return "bg-muted-foreground/20 text-muted-foreground";
  if (rank === 3) return "bg-accent/30 text-accent-foreground";
  return "bg-muted text-muted-foreground";
};

const LeaderboardSection = () => {
  const [activeTab, setActiveTab] = useState<"monthly" | "alltime">("monthly");
  const students = activeTab === "monthly" ? MonthlyStudents : AllTimeStudents;

  return (
    <section
      id="leaderboard"
      className="py-24 bg-muted/30 border-y border-border/50"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-primary text-sm font-semibold mb-3 block">
            المتميزون
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">لوحة الشرف</h2>
          <p className="text-muted-foreground">
            نحتفي بالأكثر تميزاً واجتهاداً
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-xl bg-card border border-border/50 p-1 shadow-card">
            <button
              onClick={() => setActiveTab("monthly")}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeTab === "monthly"
                  ? "gradient-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              أوائل هذا الشهر
            </button>
            <button
              onClick={() => setActiveTab("alltime")}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer  ${
                activeTab === "alltime"
                  ? "gradient-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              أوائل الأكاديمية (عام)
            </button>
          </div>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {students.map((student, i) => (
            <motion.div
              key={`${activeTab}-${student.name}`}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Card
                className={`shadow-card border-border/50 overflow-hidden transition-all duration-300 hover:shadow-elevated ${
                  student.rank <= 3
                    ? "hover:border-accent/30"
                    : "hover:border-primary/20"
                }`}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  {/* Rank Badge */}
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${getRankStyle(student.rank)}`}
                  >
                    {student.rank <= 3
                      ? getRankIcon(student.rank)
                      : student.rank}
                  </div>

                  {/* Student Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{student.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-muted-foreground">
                        {student.group}
                      </span>
                    </div>
                  </div>

                  {/* Juz Badge */}
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary shrink-0">
                    {student.juz}
                  </span>

                  {/* Points */}
                  <div className="text-left shrink-0 min-w-15">
                    <p className="text-lg font-bold text-primary">
                      {student.points}
                    </p>
                    <p className="text-xs text-muted-foreground">نقطة</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeaderboardSection;
