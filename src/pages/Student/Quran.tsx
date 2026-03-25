import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Eye,
  Lock,
  LayoutGrid,
  List as ListIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useGetQuranQuery } from "@/store/api";
import type { QuranJuz } from "@/lib/mock-api";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const statusConfig = {
  completed: { icon: CheckCircle2, label: "مكتمل", className: "text-success" },
  "in-progress": { icon: Eye, label: "جاري الحفظ", className: "text-primary" },
  locked: { icon: Lock, label: "لم يبدأ", className: "text-muted-foreground" },
};

export default function Quran() {
  const { data } = useGetQuranQuery();
  const juzData = useMemo(() => data?.juzData ?? [], [data?.juzData]);
  const [selectedJuz, setSelectedJuz] = useState<QuranJuz | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const pendingScrollBackRef = useRef<number | null>(null);

  const summary = useMemo(() => {
    const totalPages = juzData.reduce((total, juz) => total + juz.totalPages, 0);
    const memorizedPages = juzData.reduce(
      (total, juz) => total + juz.pagesMemorized,
      0,
    );

    return {
      totalPages,
      memorizedPages,
      overallProgress:
        totalPages > 0 ? Math.round((memorizedPages / totalPages) * 100) : 0,
      completedCount: juzData.filter((juz) => juz.status === "completed").length,
    };
  }, [juzData]);

  const onSelect = (juz: QuranJuz) => {
    if (juz.status === "locked") return;
    setSelectedJuz(juz);
  };

  useEffect(() => {
    if (!selectedJuz) return;
    requestAnimationFrame(() => {
      detailsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [selectedJuz]);

  useEffect(() => {
    if (selectedJuz) return;
    const target = pendingScrollBackRef.current;
    if (!target) return;

    pendingScrollBackRef.current = null;
    requestAnimationFrame(() => {
      cardRefs.current[target]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }, [selectedJuz]);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-6xl mx-auto"
    >
      <motion.div
        variants={item}
        className="flex items-start justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold">المصحف الإلكتروني</h1>
          <p className="text-muted-foreground mt-1">
            تتبع تقدمك في حفظ القرآن الكريم
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={viewMode === "grid" ? "default" : "outline"}
            onClick={() => setViewMode("grid")}
            className="gap-2"
          >
            <LayoutGrid className="h-4 w-4" />
            شبكة
          </Button>

          <Button
            type="button"
            size="sm"
            variant={viewMode === "list" ? "default" : "outline"}
            onClick={() => setViewMode("list")}
            className="gap-2"
          >
            <ListIcon className="h-4 w-4" />
            قائمة
          </Button>
        </div>
      </motion.div>

      <motion.div variants={item}>
        <Card className="shadow-card gradient-hero text-primary-foreground overflow-hidden">
          <CardContent className="py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-3xl font-bold">{summary.memorizedPages}</p>
                <p className="text-sm opacity-80">صفحة محفوظة</p>
              </div>
              <div>
                <p className="text-3xl font-bold">
                  {summary.totalPages - summary.memorizedPages}
                </p>
                <p className="text-sm opacity-80">صفحة متبقية</p>
              </div>
              <div>
                <p className="text-3xl font-bold">{summary.completedCount}</p>
                <p className="text-sm opacity-80">جزء مكتمل</p>
              </div>
              <div>
                <p className="text-3xl font-bold">{summary.overallProgress}%</p>
                <p className="text-sm opacity-80">نسبة الإنجاز</p>
              </div>
            </div>
            <div className="mt-4">
              <Progress
                value={summary.overallProgress}
                className="h-3 bg-primary-foreground/20"
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {juzData.map((juz) => {
            const StatusIcon = statusConfig[juz.status].icon;

            return (
              <motion.div
                key={juz.number}
                variants={item}
                ref={(element) => {
                  cardRefs.current[juz.number] = element;
                }}
                className="scroll-mt-24"
              >
                <Card
                  className={`shadow-card hover:shadow-elevated transition-all duration-300 ${
                    juz.status === "locked"
                      ? "opacity-60 cursor-not-allowed"
                      : "cursor-pointer"
                  } ${
                    selectedJuz?.number === juz.number ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => onSelect(juz)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center font-display text-lg font-bold ${
                            juz.status === "completed"
                              ? "gradient-primary text-primary-foreground"
                              : juz.status === "in-progress"
                                ? "bg-secondary text-secondary-foreground"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {juz.number}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{juz.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {juz.surahs[0]}
                          </p>
                        </div>
                      </div>

                      <StatusIcon
                        className={`h-5 w-5 ${statusConfig[juz.status].className}`}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {juz.pagesMemorized} / {juz.totalPages} صفحة
                        </span>
                        <Badge
                          variant={
                            juz.status === "completed" ? "default" : "secondary"
                          }
                          className="text-[10px]"
                        >
                          {statusConfig[juz.status].label}
                        </Badge>
                      </div>
                      <Progress value={juz.progress} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {juzData.map((juz) => {
            const StatusIcon = statusConfig[juz.status].icon;

            return (
              <motion.div
                key={juz.number}
                variants={item}
                ref={(element) => {
                  cardRefs.current[juz.number] = element;
                }}
                className="scroll-mt-24"
              >
                <Card
                  className={`shadow-card hover:shadow-elevated transition-all duration-300 ${
                    juz.status === "locked"
                      ? "opacity-60 cursor-not-allowed"
                      : "cursor-pointer"
                  } ${
                    selectedJuz?.number === juz.number ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => onSelect(juz)}
                >
                  <CardContent className="px-4 py-3 flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-display text-base font-bold shrink-0 ${
                        juz.status === "completed"
                          ? "gradient-primary text-primary-foreground"
                          : juz.status === "in-progress"
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {juz.number}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-sm truncate">
                            {juz.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {juz.surahs[0]}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <Badge
                            variant={
                              juz.status === "completed" ? "default" : "secondary"
                            }
                            className="text-[10px] px-2 py-0.5"
                          >
                            {statusConfig[juz.status].label}
                          </Badge>
                          <StatusIcon
                            className={`h-4 w-4 ${statusConfig[juz.status].className}`}
                          />
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">
                          {juz.pagesMemorized} / {juz.totalPages} صفحة
                        </span>
                        <span className="font-semibold tabular-nums text-foreground">
                          {juz.progress}%
                        </span>
                      </div>

                      <Progress value={juz.progress} className="h-1.5 mt-2" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {selectedJuz && (
        <motion.div
          ref={detailsRef}
          className="scroll-mt-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="shadow-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>
                    الجزء {selectedJuz.number} — {selectedJuz.name}
                  </CardTitle>
                  <CardDescription>{selectedJuz.surahs[0]}</CardDescription>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    pendingScrollBackRef.current = selectedJuz.number;
                    setSelectedJuz(null);
                  }}
                >
                  ×
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {Array.from({ length: selectedJuz.totalPages }, (_, index) => {
                  const isMemorized = index < selectedJuz.pagesMemorized;

                  return (
                    <div
                      key={index}
                      className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all cursor-pointer hover:scale-105 ${
                        isMemorized
                          ? "gradient-primary text-primary-foreground shadow-sm"
                          : "bg-muted text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      {index + 1}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded gradient-primary" />
                  <span>محفوظة</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-muted" />
                  <span>لم تُحفظ بعد</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
