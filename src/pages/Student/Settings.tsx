import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Camera,
  Mail,
  MapPin,
  Palette,
  Phone,
  Save,
  Target,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useGetSettingsQuery, useSaveSettingsMutation } from "@/store/api";
import { setSession } from "@/store/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const defaultProfile = {
  name: "يوسف شوالي",
  email: "student@quran.app",
  phone: "+966 50 123 4567",
  city: "الرياض",
  bio: "طالب في حلقة تحفيظ القرآن الكريم، أسعى لإتمام الحفظ بإذن الله.",
  avatar: "ي",
};

const defaultGoals = {
  dailyPages: [2],
  weeklyReview: [5],
  monthlyJuz: [1],
  targetCompletion: "2027-06",
};

const defaultNotifications = {
  sessionReminder: true,
  dailyReminder: true,
  progressUpdate: true,
  chatMessages: true,
  achievements: true,
  reminderTime: "07:00",
};

const defaultAppearance: {
  fontSize: string;
  language: string;
  theme: "light" | "dark";
} = {
  fontSize: "medium",
  language: "ar",
  theme: "light",
};

export default function Settings() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const dispatch = useAppDispatch();
  const session = useAppSelector((state) => state.auth.session);
  const { data } = useGetSettingsQuery();
  const [saveSettings, { isLoading }] = useSaveSettingsMutation();

  const [profileDraft, setProfileDraft] = useState<typeof defaultProfile | null>(
    null,
  );
  const [goalsDraft, setGoalsDraft] = useState<typeof defaultGoals | null>(null);
  const [notificationsDraft, setNotificationsDraft] = useState<
    typeof defaultNotifications | null
  >(null);
  const [appearanceDraft, setAppearanceDraft] = useState<
    typeof defaultAppearance | null
  >(null);

  const profile = profileDraft ?? data?.profile ?? defaultProfile;
  const goals = goalsDraft ?? data?.goals ?? defaultGoals;
  const notifications =
    notificationsDraft ?? data?.notifications ?? defaultNotifications;
  const appearance = appearanceDraft ?? data?.appearance ?? defaultAppearance;

  useEffect(() => {
    document.documentElement.dataset.fontSize = appearance.fontSize;
    localStorage.setItem("fontSize", appearance.fontSize);
  }, [appearance.fontSize]);

  useEffect(() => {
    if (data?.appearance.theme) {
      setTheme(data.appearance.theme);
    }
  }, [data?.appearance.theme, setTheme]);

  function getArabicPlural(
    count: number,
    singular: string,
    dual: string,
    plural: string,
  ): string {
    if (count === 1) return singular;
    if (count === 2) return dual;
    return plural;
  }

  const handleSave = async (
    section: "profile" | "goals" | "notifications" | "appearance",
  ) => {
    const sectionData =
      section === "profile"
        ? profile
        : section === "goals"
          ? goals
          : section === "notifications"
            ? notifications
            : appearance;

    try {
      const updated = await saveSettings({
        section,
        data: sectionData,
      }).unwrap();

      if (section === "profile" && session) {
        dispatch(
          setSession({
            ...session,
            user: {
              ...session.user,
              name: updated.profile.name,
              email: updated.profile.email,
              phone: updated.profile.phone,
              avatar: updated.profile.avatar,
            },
          }),
        );
      }

      if (section === "appearance") {
        setTheme(appearance.theme);
      }

      toast({
        title: "تم الحفظ بنجاح",
        description: "تم تحديث الإعدادات المطلوبة.",
      });
    } catch {
      toast({
        title: "تعذر حفظ التغييرات",
        description: "حاول مرة أخرى بعد قليل.",
        variant: "destructive",
      });
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-4xl mx-auto"
    >
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">الإعدادات</h1>
        <p className="text-muted-foreground mt-1">إدارة حسابك وتفضيلاتك</p>
      </motion.div>

      <Tabs defaultValue="profile" className="w-full">
        <motion.div variants={item}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="profile" className="gap-1.5 text-xs sm:text-sm">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">الملف الشخصي</span>
              <span className="sm:hidden">الملف</span>
            </TabsTrigger>
            <TabsTrigger value="goals" className="gap-1.5 text-xs sm:text-sm">
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">الأهداف</span>
              <span className="sm:hidden">أهداف</span>
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="gap-1.5 text-xs sm:text-sm"
            >
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">الإشعارات</span>
              <span className="sm:hidden">تنبيهات</span>
            </TabsTrigger>
            <TabsTrigger
              value="appearance"
              className="gap-1.5 text-xs sm:text-sm"
            >
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">المظهر</span>
              <span className="sm:hidden">مظهر</span>
            </TabsTrigger>
          </TabsList>
        </motion.div>

        <TabsContent value="profile">
          <AnimatePresence mode="wait">
            <motion.div
              key="profile"
              variants={item}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg">الملف الشخصي</CardTitle>
                  <CardDescription>
                    معلوماتك الشخصية وبيانات الاتصال
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
                        {profile.avatar}
                      </div>
                      <button
                        className="absolute -bottom-1 -left-1 w-7 h-7 rounded-full bg-accent flex items-center justify-center shadow-md"
                        onClick={() =>
                          toast({
                            title: "قريبًا",
                            description: "سيتم دعم رفع الصورة الشخصية قريبًا.",
                          })
                        }
                        aria-label="تغيير الصورة الشخصية"
                      >
                        <Camera className="h-3.5 w-3.5 text-accent-foreground" />
                      </button>
                    </div>
                    <div>
                      <p className="font-semibold">{profile.name}</p>
                      <p className="text-sm text-muted-foreground">طالب حفظ</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="name">الاسم الكامل</Label>
                      <Input
                        id="name"
                        value={profile.name}
                        onChange={(e) =>
                          setProfileDraft({ ...profile, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="email" className="flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5" />
                        البريد الإلكتروني
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) =>
                          setProfileDraft({ ...profile, email: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5" />
                        رقم الهاتف
                      </Label>
                      <Input
                        id="phone"
                        value={profile.phone}
                        onChange={(e) =>
                          setProfileDraft({ ...profile, phone: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city" className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        المدينة
                      </Label>
                      <Input
                        id="city"
                        value={profile.city}
                        onChange={(e) =>
                          setProfileDraft({ ...profile, city: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="bio">نبذة عنك</Label>
                    <Textarea
                      id="bio"
                      value={profile.bio}
                      onChange={(e) =>
                        setProfileDraft({ ...profile, bio: e.target.value })
                      }
                      rows={3}
                    />
                  </div>
                  <Button
                    variant="glow"
                    className="gap-2"
                    disabled={isLoading}
                    onClick={() => handleSave("profile")}
                  >
                    <Save className="h-4 w-4" />
                    حفظ التغييرات
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </TabsContent>

        <TabsContent value="goals">
          <AnimatePresence mode="wait">
            <motion.div
              key="goals"
              variants={item}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg">أهداف الحفظ</CardTitle>
                  <CardDescription>
                    حدد أهدافك اليومية والأسبوعية والشهرية
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-base">صفحات الحفظ اليومية</Label>
                      <span className="text-xl font-bold text-primary">
                        {goals.dailyPages[0]}{" "}
                        {getArabicPlural(
                          goals.dailyPages[0],
                          "صفحة",
                          "صفحتان",
                          "صفحات",
                        )}
                      </span>
                    </div>
                    <Slider
                      value={goals.dailyPages}
                      onValueChange={(value) =>
                        setGoalsDraft({ ...goals, dailyPages: value })
                      }
                      max={10}
                      min={1}
                      step={1}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-base">
                        صفحات المراجعة الأسبوعية
                      </Label>
                      <span className="text-xl font-bold text-primary">
                        {goals.weeklyReview[0]}{" "}
                        {getArabicPlural(
                          goals.weeklyReview[0],
                          "صفحة",
                          "صفحتان",
                          "صفحات",
                        )}
                      </span>
                    </div>
                    <Slider
                      value={goals.weeklyReview}
                      onValueChange={(value) =>
                        setGoalsDraft({ ...goals, weeklyReview: value })
                      }
                      max={30}
                      min={1}
                      step={1}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-base">أجزاء جديدة شهريًا</Label>
                      <span className="text-xl font-bold text-primary">
                        {goals.monthlyJuz[0]}{" "}
                        {getArabicPlural(
                          goals.monthlyJuz[0],
                          "جزء",
                          "جزءان",
                          "أجزاء",
                        )}
                      </span>
                    </div>
                    <Slider
                      value={goals.monthlyJuz}
                      onValueChange={(value) =>
                        setGoalsDraft({ ...goals, monthlyJuz: value })
                      }
                      max={4}
                      min={1}
                      step={1}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label>تاريخ الإتمام المستهدف</Label>
                    <Input
                      type="month"
                      value={goals.targetCompletion}
                      onChange={(e) =>
                        setGoalsDraft({
                          ...goals,
                          targetCompletion: e.target.value,
                        })
                      }
                    />
                  </div>

                  <Button
                    variant="glow"
                    className="gap-2"
                    disabled={isLoading}
                    onClick={() => handleSave("goals")}
                  >
                    <Save className="h-4 w-4" />
                    حفظ الأهداف
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </TabsContent>

        <TabsContent value="notifications">
          <AnimatePresence mode="wait">
            <motion.div
              key="notifications"
              variants={item}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg">الإشعارات</CardTitle>
                  <CardDescription>
                    تحكم في الإشعارات والتنبيهات
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {[
                    {
                      key: "sessionReminder" as const,
                      label: "تذكير الجلسات",
                      desc: "تنبيه قبل موعد الجلسة بساعة",
                    },
                    {
                      key: "dailyReminder" as const,
                      label: "تذكير يومي",
                      desc: "تذكير بالورد اليومي",
                    },
                    {
                      key: "progressUpdate" as const,
                      label: "تحديثات التقدم",
                      desc: "إشعارات عند تحقيق إنجاز جديد",
                    },
                    {
                      key: "chatMessages" as const,
                      label: "رسائل الدردشة",
                      desc: "تنبيه عند وصول رسائل جديدة",
                    },
                    {
                      key: "achievements" as const,
                      label: "الإنجازات",
                      desc: "إشعار عند فتح شارة جديدة",
                    },
                  ].map((setting) => (
                    <div
                      key={setting.key}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                    >
                      <div>
                        <p className="text-sm font-medium">{setting.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {setting.desc}
                        </p>
                      </div>
                      <Switch
                        checked={notifications[setting.key]}
                        onCheckedChange={(value) =>
                          setNotificationsDraft({
                            ...notifications,
                            [setting.key]: value,
                          })
                        }
                      />
                    </div>
                  ))}
                  <div className="flex flex-col gap-2">
                    <Label>وقت التذكير اليومي</Label>
                    <Input
                      type="time"
                      value={notifications.reminderTime}
                      onChange={(e) =>
                        setNotificationsDraft({
                          ...notifications,
                          reminderTime: e.target.value,
                        })
                      }
                      className="max-w-50"
                    />
                  </div>
                  <Button
                    variant="glow"
                    className="gap-2"
                    disabled={isLoading}
                    onClick={() => handleSave("notifications")}
                  >
                    <Save className="h-4 w-4" />
                    حفظ الإعدادات
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </TabsContent>

        <TabsContent value="appearance">
          <AnimatePresence mode="wait">
            <motion.div
              key="appearance"
              variants={item}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="text-lg">المظهر</CardTitle>
                  <CardDescription>تخصيص مظهر التطبيق</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col gap-2">
                    <Label>المظهر</Label>
                    <Select
                      value={appearance.theme || theme || "light"}
                      onValueChange={(value) =>
                        setAppearanceDraft({
                          ...appearance,
                          theme: value as "light" | "dark",
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">فاتح</SelectItem>
                        <SelectItem value="dark">داكن</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label>حجم الخط</Label>
                    <Select
                      value={appearance.fontSize}
                      onValueChange={(value) =>
                        setAppearanceDraft({ ...appearance, fontSize: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">صغير</SelectItem>
                        <SelectItem value="medium">متوسط</SelectItem>
                        <SelectItem value="large">كبير</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label>اللغة</Label>
                    <Select
                      value={appearance.language}
                      onValueChange={(value) =>
                        setAppearanceDraft({ ...appearance, language: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ar">العربية</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    variant="glow"
                    className="gap-2"
                    disabled={isLoading}
                    onClick={() => handleSave("appearance")}
                  >
                    <Save className="h-4 w-4" />
                    حفظ الإعدادات
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
