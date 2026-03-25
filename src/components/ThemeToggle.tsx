import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  

  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="h-9 w-9 rounded-full cursor-pointer dark:text-accent dark:hover:text-accent-foreground "
      aria-label={isDark ? "التبديل للوضع الفاتح" : "التبديل للوضع الداكن"}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-current transition-transform duration-300 rotate-0 " />
      ) : (
        <Moon className="h-4 w-4  transition-transform duration-300 rotate-0 " />
      )}
    </Button>
  );
}
