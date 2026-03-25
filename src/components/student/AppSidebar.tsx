import {
  LayoutDashboard,
  TrendingUp,
  CalendarDays,
  Award,
  BookOpen,
  CreditCard,
  MessageCircle,
  Settings,
  Trophy,
  Calendar,
} from "lucide-react";
import { NavLink } from "@/components/student/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { MainMenuItems, OtherMenuItems, SocialMenuItems } from "@/constants";
import clsx from "clsx";

const iconMap = {
  LayoutDashboard,
  TrendingUp,
  CalendarDays,
  Award,
  BookOpen,
  CreditCard,
  MessageCircle,
  Settings,
  Trophy,
  Calendar,
} as const;

type IconName = keyof typeof iconMap;

export default function AppSidebar() {
  const sidebar = useSidebar();
  const collapsed = sidebar.state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar className="border-l-0" collapsible="icon" side="right">
      <div
        className={clsx(
          "py-4 flex items-center gap-3 transition-all duration-300",
          collapsed ? "px-2" : "px-4",
        )}
      >
        <div
          className={clsx(
            ` rounded-xl gradient-primary flex items-center justify-center shrink-0 transition-all duration-300`,
            collapsed ? "w-8 h-8" : "w-10 h-10",
          )}
        >
          <BookOpen className="h-5 w-5 text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <h2 className="font-bold text-sm text-sidebar-foreground truncate">
              واجهة الحفّاظ
            </h2>
            <p className="text-xs text-sidebar-foreground/60 truncate">
              بوابة الطالب
            </p>
          </div>
        )}
      </div>

      <SidebarContent>
        {[
          { label: "القائمة الرئيسية", items: MainMenuItems },
          { label: "التواصل", items: SocialMenuItems },
          { label: "أخرى", items: OtherMenuItems },
        ].map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="text-sidebar-foreground/50 text-xs">
              {!collapsed && group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((menuItem) => {
                  const isActive = location.pathname === menuItem.url;
                  const Icon = iconMap[menuItem.icon as IconName];

                  return (
                    <SidebarMenuItem key={menuItem.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={menuItem.title}
                      >
                        <NavLink
                          to={menuItem.url}
                          end={menuItem.url === "/dashboard"}
                          className="transition-all duration-200"
                          activeClassName="bg-sidebar-accent text-sidebar-primary font-semibold"
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{menuItem.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
