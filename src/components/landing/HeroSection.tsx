import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { BookOpen, ChevronLeft, Mic, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import WhatsAppWaveform from "./WhatsAppWaveform";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-24">
      {/* Animated background elements */}
      <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
      <div className="absolute top-10 left-[10%] w-80 h-80 rounded-full bg-primary/5 blur-3xl animate-pulse" />
      <div
        className="absolute bottom-10 right-[10%] w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-primary/3 blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20">
              <Sparkles className="h-4 w-4" />
              منظومة تعليمية متكاملة لحفظ القرآن
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight  mb-8"
          >
            رحلتك لإتقان{" "}
            <span className="relative">
              <span className="text-primary font-display ">القرآن الكريم</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            نظام رقمي حديث وتفاعلي لإدارة حلقات التحفيظ، متابعة الحضور، وتقييم
            الأداء بدقة عالية، بإشراف نخبة من المشايخ.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/signup">
              <Button
                variant="glow"
                size="lg"
                className="text-base gap-2 px-10 h-12 cursor-pointer transition-all duration-300"
              >
                <span>ابدأ رحلتك الآن</span>
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#groups">
              <Button
                variant="outline"
                size="lg"
                className="text-base px-10 h-12 cursor-pointer  transition-colors duration-300"
              >
                استعراض الحلقات
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Floating Cards */}
        <div className="mt-20 max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Card 1: تلاوة وتصحيح */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Card className="relative overflow-hidden border border-primary/15 bg-card/60 backdrop-blur-xl shadow-elevated hover:-translate-y-1 hover:shadow-[0_18px_60px_hsl(var(--primary)/0.18)] transition-all duration-300">
              {/* glow */}
              <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

              <CardContent className="relative p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center ring-1 ring-primary/25">
                      <Mic className="h-5 w-5 text-primary-foreground" />
                    </div>
                    {/* pulse dot */}
                    <span className="absolute -top-1 -left-1 h-3 w-3 rounded-full bg-success ring-2 ring-background animate-pulse" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm">تلاوة وتصحيح</p>
                      <span className="text-[10px] px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                        مباشر
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      متابعة صوتية دقيقة لحظيًا
                    </p>
                  </div>
                </div>

                {/* Equalizer bars (ثابتة + أنيميشن ناعم بدون random) */}
                <WhatsAppWaveform
                  active={true}
                  tone="primary"
                  className="mt-3"
                />

                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/60" />
                    جودة عالية
                  </span>
                  <span>تقييم فوري</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 2: تتبع الحفظ */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Card className="relative overflow-hidden border border-accent/15 bg-card/60 backdrop-blur-xl shadow-elevated hover:-translate-y-1 hover:shadow-[0_18px_60px_hsl(var(--accent)/0.16)] transition-all duration-300">
              {/* glow */}
              <div className="pointer-events-none absolute -top-24 -right-24 h-full w-64 rounded-full bg-accent/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-full w-64 rounded-full bg-primary/10 blur-3xl" />

              <CardContent className="relative p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center ring-1 ring-accent/25">
                    <BookOpen className="h-5 w-5 text-accent-foreground" />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-sm">تتبع الحفظ</p>
                    <p className="text-xs text-muted-foreground">
                      30+ جزء محفوظ
                    </p>
                  </div>

                  {/* mini progress badge */}
                  <div className="text-[10px] px-2 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                    +12%
                  </div>
                </div>

                {/* progress bar */}
                <div className="mt-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                    <span>التقدم</span>
                    <span className="text-foreground font-medium">72%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted/60 overflow-hidden border border-border/40">
                    <div className="h-full w-[72%] bg-linear-to-r from-accent/90 to-accent/50 rounded-full" />
                  </div>
                </div>

                <p className="text-xl text-muted-foreground font-display text-center pt-5 border-t border-border/50">
                  "وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا"
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
