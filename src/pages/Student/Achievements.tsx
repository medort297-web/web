import { motion } from "framer-motion";
import {
  Award,
  Star,
  BookOpen,
  Calendar,
  Users,
  Zap,
  Target,
  Crown,
  Shield,
  Heart,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useGetAchievementsQuery } from "@/store/api";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const iconMap = {
  Award,
  Star,
  BookOpen,
  Calendar,
  Users,
  Zap,
  Target,
  Crown,
  Shield,
  Heart,
} as const;

type IconName = keyof typeof iconMap;

export default function Achievements() {
  const { data } = useGetAchievementsQuery();
  const badges = data?.badges ?? [];
  const earnedCount = badges.filter((badge) => badge.earned).length;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-6xl mx-auto"
    >
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">الأوسمة والإنجازات</h1>
        <p className="text-muted-foreground mt-1">
          تتبع إنجازاتك واحصل على أوسمة جديدة
        </p>
      </motion.div>

      <motion.div variants={item}>
        <Card className="shadow-card gradient-primary text-primary-foreground">
          <CardContent className="py-6">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center">
                <Award className="h-8 w-8 text-accent-foreground" />
              </div>
              <div>
                <p className="text-3xl font-bold">
                  {earnedCount} / {badges.length}
                </p>
                <p className="text-sm opacity-80 mt-1">أوسمة تم الحصول عليها</p>
              </div>
              <div className="flex-1">
                <Progress
                  value={badges.length ? (earnedCount / badges.length) * 100 : 0}
                  className="h-2 bg-primary-foreground/20"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-success" />
          الأوسمة المكتسبة
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges
            .filter((badge) => badge.earned)
            .map((badge, idx) => {
              const Icon = iconMap[badge.icon as IconName] ?? Star;

              return (
                <motion.div key={`${badge.title}-${idx}`} variants={item}>
                  <Card className="shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-0.5 border-primary/10">
                    <CardContent className="pt-6 flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                        <Icon className={`h-6 w-6 ${badge.color}`} />
                      </div>
                      <div>
                        <p className="font-semibold">{badge.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {badge.description}
                        </p>
                        <div className="flex items-center gap-1 mt-2 text-success text-xs font-medium">
                          <Star className="h-3 w-3 fill-current" />
                          تم الحصول عليها
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
        </div>
      </motion.div>

      <motion.div variants={item}>
        <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-warning" />
          قيد التقدم
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges
            .filter((badge) => !badge.earned)
            .map((badge, idx) => {
              const Icon = iconMap[badge.icon as IconName] ?? Star;

              return (
                <motion.div key={`${badge.title}-${idx}`} variants={item}>
                  <Card className="shadow-card hover:shadow-elevated transition-all duration-300 border-dashed">
                    <CardContent className="pt-6 flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0 opacity-60">
                        <Icon className={`h-6 w-6 ${badge.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{badge.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {badge.description}
                        </p>
                        <div className="mt-3 space-y-1">
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>التقدم</span>
                            <span>{badge.progress ?? 0}%</span>
                          </div>
                          <Progress value={badge.progress ?? 0} className="h-1.5" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
        </div>
      </motion.div>
    </motion.div>
  );
}
