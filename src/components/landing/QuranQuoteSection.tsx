import { motion } from "framer-motion";

export default function QuranQuoteSection() {
  return (
    <section className="py-20 gradient-hero text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-accent blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
      </div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-4">
            "إِنَّ الَّذِينَ يَتْلُونَ كِتَابَ اللَّهِ وَأَقَامُوا الصَّلَاةَ
            وَأَنفَقُوا مِمَّا رَزَقْنَاهُمْ سِرًّا وَعَلَانِيَةً يَرْجُونَ
            تِجَارَةً لَّن تَبُورَ"
          </p>
          <p className="text-primary-foreground/70 text-sm">
            سورة فاطر - الآية 29
          </p>
        </motion.div>
      </div>
    </section>
  );
}
