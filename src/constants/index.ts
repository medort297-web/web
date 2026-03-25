export const NavLinks = [
  { href: "#features", label: "المميزات" },
  { href: "#leaderboard", label: "لوحة الشرف" },
  { href: "#groups", label: "الحلقات" },
  { href: "#cta", label: "انضم إلينا" },
];

export const Stats = [
  { number: "64+", label: "طالب وطالبة", icon: "Users" },
  { number: "14", label: "حلقة نشطة", icon: "BookOpen" },
  { number: "2", label: "محفظ ومشرف", icon: "Shield" },
  { number: "30+", label: "جزء محفوظ", icon: "Star" },
];

export const Features = [
  {
    icon: "BookOpen",
    title: "المصحف الإلكتروني",
    description: "تتبع حفظك صفحة بصفحة مع نظام متابعة ذكي ومراجعة دورية",
  },
  {
    icon: "Mic",
    title: "تلاوة وتصحيح",
    description: "متابعة صوتية مباشرة مع المحفظ وتقييم دقيق للأداء",
  },
  {
    icon: "TrendingUp",
    title: "متابعة التقدم",
    description: "إحصائيات تفصيلية ورسوم بيانية لمتابعة رحلتك في الحفظ",
  },
  {
    icon: "Calendar",
    title: "جدولة الجلسات",
    description: "تقويم تفاعلي لحجز الجلسات وتذكيرات تلقائية بالمواعيد",
  },
  {
    icon: "Award",
    title: "الإنجازات والشارات",
    description: "نظام مكافآت تحفيزي مع شارات وإنجازات لكل مرحلة",
  },
  {
    icon: "MessageCircle",
    title: "دردشة مباشرة",
    description: "تواصل مع معلمك وزملائك في مجموعات خاصة وعامة",
  },
];


export const MonthlyStudents = [
  { name: "أحمد نبيل", juz: "جزء 3", points: 40, group: "مجموعة يوسف", rank: 1 },
  { name: "عبد الرحمن أسامة", juz: "جزء 1", points: 40, group: "مجموعة يوسف", rank: 2 },
  { name: "عبدالرحمن أحمد عبده الهيبان", juz: "جزء 1", points: 40, group: "مجموعة يوسف", rank: 3 },
  { name: "يوسف طه", juz: "جزء 4", points: 30, group: "مجموعة مهند", rank: 4 },
  { name: "يوسف شوالي", juz: "جزء 4", points: 30, group: "مجموعة مهند", rank: 5 },
  { name: "محمد وحيد (م ش)", juz: "جزء 1", points: 30, group: "مجموعة مهند", rank: 6 },
  { name: "خالد جمعة", juz: "جزء 4", points: 30, group: "مجموعة يوسف", rank: 7 },
  { name: "يوسف أحمد (م ش)", juz: "جزء 1", points: 29, group: "مجموعة يوسف", rank: 8 },
  { name: "علي بدراوي", juz: "جزء 3", points: 29, group: "مجموعة مهند", rank: 9 },
  { name: "باسم عماد", juz: "جزء 3", points: 28, group: "مجموعة عبد المقصود", rank: 10 },
];

export const AllTimeStudents = [
  { name: "يوسف شوالي", juz: "جزء 4", points: 729, group: "مجموعة مهند", rank: 1 },
  { name: "يوسف شعبان", juz: "جزء 17", points: 720, group: "مجموعة يوسف", rank: 2 },
  { name: "عادل محمود", juz: "جزء 3", points: 620, group: "مجموعة يوسف", rank: 3 },
  { name: "أحمد نبيل", juz: "جزء 3", points: 580, group: "مجموعة يوسف", rank: 4 },
  { name: "محمد وحيد (م ش)", juz: "جزء 1", points: 540, group: "مجموعة مهند", rank: 5 },
  { name: "عبد الرحمن أسامة", juz: "جزء 1", points: 510, group: "مجموعة يوسف", rank: 6 },
  { name: "خالد جمعة", juz: "جزء 4", points: 490, group: "مجموعة يوسف", rank: 7 },
  { name: "علي بدراوي", juz: "جزء 3", points: 470, group: "مجموعة مهند", rank: 8 },
];

// constants.ts
export const Groups = [
  {
    id: "youssef",
    name: "مجموعة يوسف",
    teacher: "الشيخ محمود جمال",
    students: 22,
    location: "أونلاين",
    status: "full",
    mode: "online",
    times: [
      { day: "الأحد", from: "8:00 مساءً", to: "9:00 مساءً" },
      { day: "الثلاثاء", from: "8:00 مساءً", to: "9:00 مساءً" },
      { day: "الخميس", from: "8:00 مساءً", to: "9:00 مساءً" },
    ],
  },
  {
    id: "mohanad",
    name: "مجموعة مهند",
    teacher: "الشيخ محمود جمال",
    students: 24,
    location: "أونلاين",
    status: "available",
    mode: "online",
    times: [
      { day: "السبت", from: "5:00 مساءً", to: "8:30 مساءً" },
      { day: "الاثنين", from: "5:00 مساءً", to: "8:30 مساءً" },
      { day: "الأربعاء", from: "5:00 مساءً", to: "8:30 مساءً" },
    ],
  },
  {
    id: "mosque",
    name: "مسجد أبو حلاوة",
    teacher: "الشيخ عبد الله الجنايني",
    students: 18,
    location: "حضوري",
    status: "available",
    mode: "onsite",
    times: [
      { day: "السبت", from: "7:00 مساءً", to: "9:00 مساءً" },
      { day: "الاثنين", from: "7:00 مساءً", to: "9:00 مساءً" },
      { day: "الأربعاء", from: "7:00 مساءً", to: "9:00 مساءً" },
    ],
  },
] as const;


export const MainMenuItems = [
  { title: "الرئيسية", url: "/dashboard", icon: "LayoutDashboard" },
  { title: "المصحف", url: "/quran", icon: "BookOpen" },
  { title: "التقدم", url: "/progress", icon: "TrendingUp" },
  { title: "الجلسات", url: "/sessions", icon: "CalendarDays" },
  { title: "التقويم", url: "/calendar", icon: "Calendar" },
];

export const SocialMenuItems = [
  { title: "الدردشة", url: "/chat", icon: "MessageCircle" },
  { title: "المتصدرين", url: "/leaderboard", icon: "Trophy" },
  { title: "الإنجازات", url: "/achievements", icon: "Award" },
];

export const OtherMenuItems = [
  { title: "المدفوعات", url: "/payments", icon: "CreditCard" },
  { title: "الإعدادات", url: "/settings", icon: "Settings" },
];

export const MonthlyStats = [
  { label: "الشهر السابق", pages: 3800, trend: "up" as const },
  { label: "الشهر الحالي", pages: 4200, trend: "up" as const },
  { label: "الشهر القادم", pages: 4500, trend: "up" as const },
];