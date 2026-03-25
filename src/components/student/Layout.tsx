import { ThemeToggle } from "@/components/ThemeToggle";
import AppSidebar from "@/components/student/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useGetSettingsQuery } from "@/store/api";
import { useAppSelector } from "@/store/hooks";
import { Menu } from "lucide-react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const session = useAppSelector((state) => state.auth.session);
  const { data: settings } = useGetSettingsQuery();

  const displayName =
    settings?.profile.name ?? session?.user.name ?? "طالب التحفيظ";
  const avatar = settings?.profile.avatar ?? session?.user.avatar ?? "ط";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full" dir="rtl">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          <header className="h-14 flex items-center border-b border-border/50 px-4 lg:px-6 bg-card/80 backdrop-blur-sm sticky top-0 z-30">
            <SidebarTrigger className="ml-2 cursor-pointer">
              <Menu className="h-5 w-5" />
            </SidebarTrigger>
            <div className="flex-1" />
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
                  {avatar}
                </div>
                <span className="text-sm font-medium hidden sm:block">
                  {displayName}
                </span>
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 lg:p-6 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Layout;
