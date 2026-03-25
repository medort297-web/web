import { BookOpen } from "lucide-react";

export default function LandingFooter  ()  {
  return (
    <footer className="border-t border-border/50 py-10 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-sm">أكاديمية التحفيظ</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} أكاديمية التحفيظ — جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
};


