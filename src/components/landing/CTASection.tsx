import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTASection  ()  {
  return (
    <section id="cta" className="py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">ابدأ رحلتك اليوم</h2>
          <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
            انضم لمئات الطلاب الذين يحفظون القرآن الكريم بطريقة منظمة وممتعة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button variant="glow" size="lg" className="text-base gap-2 px-10 h-12 cursor-pointer transition-all duration-300">
                سجّل الآن مجاناً
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="text-base px-10 h-12 cursor-pointer transition-colors duration-300">
                لديك حساب؟ ادخل
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

