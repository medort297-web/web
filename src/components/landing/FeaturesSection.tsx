import { motion } from "framer-motion";
import {
  BookOpen,
  Mic,
  TrendingUp,
  Calendar,
  Award,
  MessageCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Features } from "@/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const iconMap = {
  BookOpen,
  Mic,
  TrendingUp,
  Calendar,
  Award,
  MessageCircle,
} as const;

type IconName = keyof typeof iconMap;

export default function FeaturesSection ()  {
  return (
    <section id="features" className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold mb-3 block">
            المميزات
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            كل ما تحتاجه في مكان واحد
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            أدوات متقدمة صُممت خصيصاً لدعم رحلتك في حفظ القرآن الكريم
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Features.map((feature, i) => {
            const Icon = iconMap[feature.icon as IconName];

            return (
              <motion.div
                key={feature.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Card className="h-full shadow-card  border border-primary/15 bg-card/60 backdrop-blur-xl shadow-elevated hover:-translate-y-1 hover:shadow-[0_18px_60px_hsl(var(--primary)/0.18)] hover:scale-102 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

