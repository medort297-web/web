interface QuoteCardProps {
  text?: string;
  source?: string;
}

const QuoteCard = ({ text, source }: QuoteCardProps) => {
  return (
    <div className="gradient-hero rounded-2xl p-6 md:p-8 text-primary-foreground relative overflow-hidden">
      <div
        className="absolute top-3 right-6 text-5xl opacity-20 font-display"
        aria-hidden="true"
      >
        "
      </div>
      <div
        className="absolute bottom-3 left-6 text-5xl opacity-20 font-display rotate-180"
        aria-hidden="true"
      >
        "
      </div>
      <div
        className="absolute -top-8 -left-8 w-32 h-32 rounded-full border border-primary-foreground/10"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full border border-primary-foreground/5"
        aria-hidden="true"
      />

      <div className="relative z-10 text-center space-y-3">
        <p className="text-xl md:text-3xl font-display leading-relaxed">
          {text ?? "«خيركم من تعلّم القرآن وعلّمه»"}
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
          <span className="text-xs font-medium opacity-90">
            {source ?? "حديث شريف"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default QuoteCard;
