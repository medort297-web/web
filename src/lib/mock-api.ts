import {
  AllTimeStudents,
  Features,
  Groups,
  MonthlyStats,
  MonthlyStudents,
  Stats,
} from "@/constants";

const STORAGE_KEY = "quran-app/mock-db/v1";
const NETWORK_DELAY_MS = 180;
const MS_IN_DAY = 24 * 60 * 60 * 1000;

export type SessionResponseStatus = "confirmed" | "excused" | "pending";
export type ChatChannel = "teacher" | "group";
export type CalendarEventType = "session" | "review" | "exam";
export type SettingsSection =
  | "profile"
  | "goals"
  | "notifications"
  | "appearance";

export interface GroupScheduleItem {
  day: string;
  from: string;
  to: string;
}

export interface PublicGroup {
  id: string;
  name: string;
  teacher: string;
  students: number;
  location: string;
  status: "available" | "full";
  mode: "online" | "onsite";
  times: GroupScheduleItem[];
}

export interface LandingStat {
  number: string;
  label: string;
  icon: string;
}

export interface LandingFeature {
  icon: string;
  title: string;
  description: string;
}

export interface LandingStudent {
  name: string;
  juz: string;
  points: number;
  group: string;
  rank: number;
}

export interface LandingContent {
  stats: LandingStat[];
  features: LandingFeature[];
  groups: PublicGroup[];
  monthlyStudents: LandingStudent[];
  allTimeStudents: LandingStudent[];
}

export interface SessionUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  groupId: string;
  avatar: string;
}

export interface AuthSession {
  token: string;
  user: SessionUser;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignUpRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  group: string;
}

export interface QuoteData {
  text: string;
  source: string;
}

export interface DashboardData {
  studentName: string;
  quote: QuoteData;
  nextSession: {
    id: number;
    time: string;
    dateLabel: string;
    status: SessionResponseStatus;
  };
  memorization: {
    percent: number;
    partsLabel: string;
    subtitle: string;
  };
  review: {
    percent: number;
    title: string;
    subtitle: string;
  };
}

export interface ProgressSummary {
  percent: number;
  summary: string;
  parts: number;
  pages: number;
  surahsOrSessions: number;
}

export interface ProgressChartPoint {
  date: string;
  value: number;
}

export interface ProgressPageData {
  memorization: ProgressSummary;
  review: ProgressSummary;
  chart: ProgressChartPoint[];
  monthlyStats: Array<{
    label: string;
    pages: number;
    trend: "up" | "down";
  }>;
}

export interface QuranJuz {
  number: number;
  name: string;
  surahs: string[];
  status: "completed" | "in-progress" | "locked";
  progress: number;
  pagesMemorized: number;
  totalPages: number;
}

export interface QuranPageData {
  juzData: QuranJuz[];
}

export interface SessionRecord {
  date: string;
  status: "حاضر" | "غائب" | "معذرة";
  notes: string;
  evaluation: string;
}

export interface AttendanceMonth {
  month: string;
  records: SessionRecord[];
}

export interface SessionsData {
  upcomingSession: {
    id: number;
    date: string;
    time: string;
    dateLabel: string;
    status: SessionResponseStatus;
  };
  stats: {
    totalSessions: number;
    presentCount: number;
    absentCount: number;
    excusedCount: number;
  };
  attendanceByMonth: AttendanceMonth[];
}

export interface CalendarEvent {
  id: number;
  date: string;
  type: CalendarEventType;
  title: string;
  time: string;
  location?: string;
  responseStatus?: SessionResponseStatus;
}

export interface CalendarReminder {
  id: number;
  title: string;
  time: string;
  type: CalendarEventType;
  daysLeft: number;
}

export interface CalendarMonthData {
  events: CalendarEvent[];
  reminders: CalendarReminder[];
  stats: {
    bookedSessions: string;
    completedSessions: string;
    reviews: string;
    attendanceRate: string;
  };
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: "me" | "other";
  senderName: string;
  time: string;
  avatar: string;
}

export interface ChatData {
  channels: {
    teacher: ChatMessage[];
    group: ChatMessage[];
  };
}

export interface LeaderboardStudent {
  userId?: number;
  rank: number;
  name: string;
  avatar: string;
  points: number;
  juzCompleted: number;
  streak: number;
  badges: number;
}

export interface LeaderboardPageData {
  students: Array<LeaderboardStudent & { isCurrentUser?: boolean }>;
}

export interface AchievementBadge {
  icon: string;
  title: string;
  description: string;
  earned: boolean;
  progress?: number;
  color: string;
}

export interface AchievementsData {
  badges: AchievementBadge[];
}

export interface PaymentPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  icon: string;
  features: string[];
  missing: string[];
  popular: boolean;
  color: string;
}

export interface SessionPackage {
  sessions: number;
  price: string;
  perSession: string;
  savings: string;
}

export interface PaymentHistoryItem {
  id: number;
  date: string;
  desc: string;
  amount: string;
  status: string;
}

export interface PaymentsData {
  plans: PaymentPlan[];
  sessionPackages: SessionPackage[];
  selectedPlan: string;
  donationAmount: number | null;
  history: PaymentHistoryItem[];
}

export interface ProfileSettings {
  name: string;
  email: string;
  phone: string;
  city: string;
  bio: string;
  avatar: string;
}

export interface GoalsSettings {
  dailyPages: number[];
  weeklyReview: number[];
  monthlyJuz: number[];
  targetCompletion: string;
}

export interface NotificationSettings {
  sessionReminder: boolean;
  dailyReminder: boolean;
  progressUpdate: boolean;
  chatMessages: boolean;
  achievements: boolean;
  reminderTime: string;
}

export interface AppearanceSettings {
  fontSize: string;
  language: string;
  theme: "light" | "dark";
}

export interface SettingsData {
  profile: ProfileSettings;
  goals: GoalsSettings;
  notifications: NotificationSettings;
  appearance: AppearanceSettings;
}

export interface SaveSettingsPayload {
  section: SettingsSection;
  data:
    | ProfileSettings
    | GoalsSettings
    | NotificationSettings
    | AppearanceSettings;
}

interface StoredAccount {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  groupId: string;
  city: string;
  bio: string;
}

interface StudentRecord {
  progress: ProgressPageData;
  quran: QuranPageData;
  sessions: SessionsData;
  calendar: {
    events: CalendarEvent[];
  };
  achievements: AchievementsData;
  payments: {
    selectedPlan: string;
    donationAmount: number | null;
    history: PaymentHistoryItem[];
  };
  settings: SettingsData;
}

interface MockDatabase {
  activeUserId: number | null;
  accounts: StoredAccount[];
  students: Record<string, StudentRecord>;
  leaderboard: LeaderboardStudent[];
  chats: {
    teacher: Omit<ChatMessage, "sender">[];
    group: Omit<ChatMessage, "sender">[];
  };
}

const DEFAULT_QUOTE: QuoteData = {
  text: "«خَيْرُكُمْ مَنْ تَعَلَّمَ القُرْآنَ وَعَلَّمَهُ»",
  source: "حديث شريف",
};

const DEFAULT_QURAN_DATA: QuranJuz[] = [
  { number: 30, name: "جزء عمّ", surahs: ["النبأ - الناس"], status: "completed", progress: 100, pagesMemorized: 20, totalPages: 20 },
  { number: 29, name: "جزء تبارك", surahs: ["الملك - المرسلات"], status: "completed", progress: 100, pagesMemorized: 20, totalPages: 20 },
  { number: 28, name: "قد سمع", surahs: ["المجادلة - التحريم"], status: "completed", progress: 100, pagesMemorized: 20, totalPages: 20 },
  { number: 27, name: "الذاريات", surahs: ["الذاريات - الحديد"], status: "completed", progress: 100, pagesMemorized: 20, totalPages: 20 },
  { number: 26, name: "حم", surahs: ["الأحقاف - الحجرات"], status: "completed", progress: 100, pagesMemorized: 20, totalPages: 20 },
  { number: 25, name: "إليه يردّ", surahs: ["فصلت - الجاثية"], status: "completed", progress: 100, pagesMemorized: 20, totalPages: 20 },
  { number: 24, name: "فمن أظلم", surahs: ["الزمر - غافر"], status: "in-progress", progress: 65, pagesMemorized: 13, totalPages: 20 },
  { number: 23, name: "وما لي", surahs: ["يس - الصافات"], status: "in-progress", progress: 30, pagesMemorized: 6, totalPages: 20 },
  { number: 22, name: "ومن يقنت", surahs: ["الأحزاب - سبأ"], status: "locked", progress: 0, pagesMemorized: 0, totalPages: 20 },
  { number: 21, name: "اتل ما أوحي", surahs: ["العنكبوت - لقمان"], status: "locked", progress: 0, pagesMemorized: 0, totalPages: 20 },
];

const DEFAULT_PROGRESS_DATA: ProgressPageData = {
  memorization: {
    percent: 14.4,
    summary: "أنجزت حفظ 4.3 أجزاء من أصل 30",
    parts: 4.3,
    pages: 86,
    surahsOrSessions: 7,
  },
  review: {
    percent: 0,
    summary: "لم يتم تفعيل تسميع الماضي لك بعد",
    parts: 0,
    pages: 0,
    surahsOrSessions: 0,
  },
  chart: [
    { date: "03/05", value: 3 },
    { date: "03/07", value: 5 },
    { date: "03/10", value: 4 },
    { date: "03/13", value: 6 },
    { date: "03/16", value: 5 },
    { date: "03/18", value: 7 },
    { date: "03/20", value: 6 },
    { date: "03/22", value: 8 },
    { date: "03/24", value: 7 },
    { date: "03/25", value: 9 },
  ],
  monthlyStats: deepClone(MonthlyStats) as ProgressPageData["monthlyStats"],
};

const DEFAULT_SESSIONS_DATA: SessionsData = {
  upcomingSession: {
    id: 301,
    date: "2026-03-28",
    time: "17:00",
    dateLabel: "السبت، 28 مارس 2026",
    status: "confirmed",
  },
  stats: {
    totalSessions: 48,
    presentCount: 42,
    absentCount: 3,
    excusedCount: 3,
  },
  attendanceByMonth: [
    {
      month: "مارس 2026",
      records: [
        { date: "2026-03-21", status: "حاضر", notes: "ممتاز", evaluation: "مراجعة١" },
        { date: "2026-03-18", status: "حاضر", notes: "", evaluation: "تسميع" },
        { date: "2026-03-14", status: "معذرة", notes: "ظرف عائلي", evaluation: "" },
      ],
    },
    {
      month: "فبراير 2026",
      records: [
        { date: "2026-02-28", status: "حاضر", notes: "جيد جدًا", evaluation: "مراجعة١" },
        { date: "2026-02-24", status: "حاضر", notes: "", evaluation: "تسميع" },
        { date: "2026-02-21", status: "غائب", notes: "", evaluation: "" },
      ],
    },
    {
      month: "يناير 2026",
      records: [
        { date: "2026-01-31", status: "حاضر", notes: "ممتاز", evaluation: "مراجعة١" },
        { date: "2026-01-28", status: "حاضر", notes: "", evaluation: "تسميع" },
        { date: "2026-01-24", status: "معذرة", notes: "مرض", evaluation: "" },
      ],
    },
  ],
};

const DEFAULT_CALENDAR_EVENTS: CalendarEvent[] = [
  { id: 301, date: "2026-03-28", type: "session", title: "جلسة حفظ", time: "17:00 - 18:30", location: "المسجد الكبير", responseStatus: "confirmed" },
  { id: 302, date: "2026-03-25", type: "review", title: "مراجعة جزء عمّ", time: "16:00 - 17:00" },
  { id: 303, date: "2026-03-30", type: "session", title: "جلسة حفظ", time: "17:00 - 18:30", location: "المسجد الكبير", responseStatus: "pending" },
  { id: 304, date: "2026-04-02", type: "review", title: "مراجعة جزء تبارك", time: "16:00 - 17:00" },
  { id: 305, date: "2026-04-04", type: "exam", title: "اختبار تسميع", time: "10:00 - 11:00", location: "مكتب الشيخ", responseStatus: "pending" },
  { id: 306, date: "2026-04-06", type: "session", title: "جلسة حفظ", time: "17:00 - 18:30", location: "المسجد الكبير", responseStatus: "pending" },
];

const DEFAULT_TEACHER_CHAT: Array<Omit<ChatMessage, "sender">> = [
  { id: 1, text: "السلام عليكم يوسف، كيف حالك اليوم؟", senderName: "الشيخ أحمد", time: "09:00", avatar: "أ" },
  { id: 2, text: "وعليكم السلام شيخي، الحمد لله بخير", senderName: "يوسف", time: "09:02", avatar: "ي" },
  { id: 3, text: "ما شاء الله، هل راجعت سورة الملك؟", senderName: "الشيخ أحمد", time: "09:03", avatar: "أ" },
  { id: 4, text: "نعم شيخي، راجعتها مرتين هذا الأسبوع", senderName: "يوسف", time: "09:05", avatar: "ي" },
  { id: 5, text: "بارك الله فيك، في الجلسة القادمة سنبدأ بسورة القلم إن شاء الله", senderName: "الشيخ أحمد", time: "09:06", avatar: "أ" },
];

const DEFAULT_GROUP_CHAT: Array<Omit<ChatMessage, "sender">> = [
  { id: 11, text: "السلام عليكم جميعًا", senderName: "عمر", time: "14:00", avatar: "ع" },
  { id: 12, text: "وعليكم السلام ورحمة الله", senderName: "خالد", time: "14:01", avatar: "خ" },
  { id: 13, text: "وعليكم السلام!", senderName: "يوسف", time: "14:02", avatar: "ي" },
  { id: 14, text: "هل أحد منكم أتم مراجعة جزء عمّ؟", senderName: "عمر", time: "14:03", avatar: "ع" },
  { id: 15, text: "أنا أتممته أمس الحمد لله", senderName: "سعد", time: "14:05", avatar: "س" },
  { id: 16, text: "ما شاء الله تبارك الله! أنا بقي لي سورتان", senderName: "يوسف", time: "14:06", avatar: "ي" },
];

const DEFAULT_ACHIEVEMENTS: AchievementsData = {
  badges: [
    { icon: "Star", title: "المبتدئ", description: "أكمل أول جلسة حفظ", earned: true, color: "text-warning" },
    { icon: "Calendar", title: "منتظم", description: "حضر 10 جلسات متتالية", earned: true, color: "text-primary" },
    { icon: "BookOpen", title: "حافظ الجزء", description: "أكمل حفظ جزء كامل", earned: true, color: "text-success" },
    { icon: "Target", title: "دقة عالية", description: "حصل على تقييم ممتاز 5 مرات", earned: true, color: "text-info" },
    { icon: "Zap", title: "سريع التعلم", description: "حفظ صفحة في جلسة واحدة", earned: true, color: "text-warning" },
    { icon: "Users", title: "روح الفريق", description: "شارك في حلقة جماعية", earned: true, color: "text-primary" },
    { icon: "Crown", title: "بداية شهرية", description: "أكمل هدف الشهر", earned: false, progress: 65, color: "text-warning" },
    { icon: "Shield", title: "المراجع", description: "أكمل مراجعة جزء كامل", earned: false, progress: 0, color: "text-primary" },
    { icon: "Heart", title: "المثابر", description: "حضر 50 جلسة إجمالية", earned: false, progress: 84, color: "text-destructive" },
    { icon: "Award", title: "وسام التفوق", description: "أكمل حفظ 5 أجزاء", earned: false, progress: 30, color: "text-warning" },
  ],
};

const PAYMENT_PLANS: PaymentPlan[] = [
  {
    id: "basic",
    name: "الأساسي",
    price: "مجاني",
    period: "",
    icon: "Star",
    features: ["جلسة واحدة أسبوعيًا", "تتبع التقدم الأساسي", "الوصول للمصحف الإلكتروني"],
    missing: ["دردشة مع المعلم", "تقارير مفصلة", "أولوية الحجز"],
    popular: false,
    color: "bg-muted",
  },
  {
    id: "premium",
    name: "المتميّز",
    price: "49",
    period: "شهريًا",
    icon: "Crown",
    features: ["3 جلسات أسبوعيًا", "دردشة مع المعلم", "تقارير مفصلة", "أولوية الحجز", "شهادات إنجاز"],
    missing: ["جلسات غير محدودة"],
    popular: true,
    color: "gradient-primary",
  },
  {
    id: "vip",
    name: "VIP",
    price: "99",
    period: "شهريًا",
    icon: "Sparkles",
    features: ["جلسات غير محدودة", "معلم خاص", "دردشة على مدار الساعة", "تقارير وتحليلات متقدمة", "شهادات معتمدة", "أولوية قصوى"],
    missing: [],
    popular: false,
    color: "gradient-accent",
  },
];

const SESSION_PACKAGES: SessionPackage[] = [
  { sessions: 1, price: "20", perSession: "20", savings: "" },
  { sessions: 5, price: "85", perSession: "17", savings: "وفّر 15%" },
  { sessions: 10, price: "150", perSession: "15", savings: "وفّر 25%" },
];

const DEFAULT_PAYMENT_HISTORY: PaymentHistoryItem[] = [
  { id: 701, date: "01 مارس 2026", desc: "اشتراك شهري - المتميّز", amount: "49 ر.س", status: "مدفوع" },
  { id: 702, date: "15 فبراير 2026", desc: "جلسة إضافية", amount: "20 ر.س", status: "مدفوع" },
  { id: 703, date: "01 فبراير 2026", desc: "اشتراك شهري - المتميّز", amount: "49 ر.س", status: "مدفوع" },
];

const DEFAULT_PROFILE: ProfileSettings = {
  name: "يوسف شوالي",
  email: "student@quran.app",
  phone: "+966 50 123 4567",
  city: "الرياض",
  bio: "طالب في حلقة تحفيظ القرآن الكريم، أسعى لإتمام الحفظ بإذن الله.",
  avatar: "ي",
};

const DEFAULT_SETTINGS: SettingsData = {
  profile: DEFAULT_PROFILE,
  goals: {
    dailyPages: [2],
    weeklyReview: [5],
    monthlyJuz: [1],
    targetCompletion: "2027-06",
  },
  notifications: {
    sessionReminder: true,
    dailyReminder: true,
    progressUpdate: true,
    chatMessages: true,
    achievements: true,
    reminderTime: "07:00",
  },
  appearance: {
    fontSize: "medium",
    language: "ar",
    theme: "light",
  },
};

const DEFAULT_LEADERBOARD: LeaderboardStudent[] = [
  { rank: 1, name: "عبدالله المحمدي", avatar: "ع", points: 2850, juzCompleted: 15, streak: 45, badges: 12 },
  { rank: 2, name: "خالد العمري", avatar: "خ", points: 2640, juzCompleted: 12, streak: 38, badges: 10 },
  { rank: 3, name: "سعد الحربي", avatar: "س", points: 2310, juzCompleted: 10, streak: 30, badges: 9 },
  { rank: 4, name: "محمد الشهري", avatar: "م", points: 1980, juzCompleted: 9, streak: 25, badges: 7 },
  { rank: 5, userId: 1, name: "يوسف شوالي", avatar: "ي", points: 1750, juzCompleted: 7, streak: 20, badges: 6 },
  { rank: 6, name: "عمر الدوسري", avatar: "ع", points: 1620, juzCompleted: 7, streak: 18, badges: 5 },
  { rank: 7, name: "فهد القحطاني", avatar: "ف", points: 1480, juzCompleted: 6, streak: 15, badges: 5 },
  { rank: 8, name: "أحمد الزهراني", avatar: "أ", points: 1350, juzCompleted: 5, streak: 12, badges: 4 },
  { rank: 9, name: "إبراهيم العتيبي", avatar: "إ", points: 1200, juzCompleted: 5, streak: 10, badges: 3 },
  { rank: 10, name: "ناصر الغامدي", avatar: "ن", points: 1050, juzCompleted: 4, streak: 8, badges: 3 },
];

const DEFAULT_ACCOUNT: StoredAccount = {
  id: 1,
  name: DEFAULT_PROFILE.name,
  email: DEFAULT_PROFILE.email,
  phone: DEFAULT_PROFILE.phone,
  password: "12345678",
  groupId: "mohanad",
  city: DEFAULT_PROFILE.city,
  bio: DEFAULT_PROFILE.bio,
};

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(value), NETWORK_DELAY_MS);
  });
}

function startOfDay(date: Date): Date {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

function getAvatar(name: string): string {
  const trimmed = name.trim();
  return trimmed ? trimmed[0] : "ط";
}

function formatTimeLabel(date: Date): string {
  return date.toLocaleTimeString("ar-EG", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function formatPaymentDate(date: Date): string {
  return date.toLocaleDateString("ar-EG", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function computeDaysLeft(targetDate: string): number {
  const today = startOfDay(new Date());
  const target = startOfDay(new Date(targetDate));
  return Math.max(0, Math.ceil((target.getTime() - today.getTime()) / MS_IN_DAY));
}

function createLeaderboardEntry(
  account: StoredAccount,
  rank: number,
): LeaderboardStudent {
  return {
    userId: account.id,
    rank,
    name: account.name,
    avatar: getAvatar(account.name),
    points: 980,
    juzCompleted: 1,
    streak: 4,
    badges: 2,
  };
}

function buildStudentRecord(account: StoredAccount): StudentRecord {
  const settings = deepClone(DEFAULT_SETTINGS);
  settings.profile = {
    name: account.name,
    email: account.email,
    phone: account.phone,
    city: account.city,
    bio: account.bio,
    avatar: getAvatar(account.name),
  };

  return {
    progress: deepClone(DEFAULT_PROGRESS_DATA),
    quran: { juzData: deepClone(DEFAULT_QURAN_DATA) },
    sessions: deepClone(DEFAULT_SESSIONS_DATA),
    calendar: { events: deepClone(DEFAULT_CALENDAR_EVENTS) },
    achievements: deepClone(DEFAULT_ACHIEVEMENTS),
    payments: {
      selectedPlan: "premium",
      donationAmount: null,
      history: deepClone(DEFAULT_PAYMENT_HISTORY),
    },
    settings,
  };
}

function createInitialDatabase(): MockDatabase {
  return {
    activeUserId: null,
    accounts: [deepClone(DEFAULT_ACCOUNT)],
    students: {
      [String(DEFAULT_ACCOUNT.id)]: buildStudentRecord(DEFAULT_ACCOUNT),
    },
    leaderboard: deepClone(DEFAULT_LEADERBOARD),
    chats: {
      teacher: deepClone(DEFAULT_TEACHER_CHAT),
      group: deepClone(DEFAULT_GROUP_CHAT),
    },
  };
}

function readDatabase(): MockDatabase {
  if (typeof window === "undefined") {
    return createInitialDatabase();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seed = createInitialDatabase();
    writeDatabase(seed);
    return seed;
  }

  try {
    return JSON.parse(raw) as MockDatabase;
  } catch {
    const seed = createInitialDatabase();
    writeDatabase(seed);
    return seed;
  }
}

function writeDatabase(database: MockDatabase): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
}

function commit<T>(updater: (database: MockDatabase) => T): T {
  const database = readDatabase();
  const result = updater(database);
  writeDatabase(database);
  return result;
}

function createError(status: number, message: string): never {
  throw { status, message };
}

function getPublicGroupList(): PublicGroup[] {
  return deepClone(Groups) as unknown as PublicGroup[];
}

function buildSessionUser(
  account: StoredAccount,
  student: StudentRecord,
): SessionUser {
  return {
    id: account.id,
    name: student.settings.profile.name,
    email: student.settings.profile.email,
    phone: student.settings.profile.phone,
    groupId: account.groupId,
    avatar: student.settings.profile.avatar,
  };
}

function requireActive(database: MockDatabase): {
  account: StoredAccount;
  student: StudentRecord;
} {
  if (!database.activeUserId) {
    createError(401, "يجب تسجيل الدخول أولًا");
  }

  const account = database.accounts.find(
    (item) => item.id === database.activeUserId,
  );
  if (!account) {
    createError(401, "تعذر العثور على المستخدم الحالي");
  }

  const student = database.students[String(account.id)];
  if (!student) {
    createError(404, "تعذر العثور على بيانات الطالب");
  }

  return { account, student };
}

function deriveDashboard(student: StudentRecord): DashboardData {
  const memorizedPages = student.quran.juzData.reduce(
    (total, juz) => total + juz.pagesMemorized,
    0,
  );
  const totalPages = student.quran.juzData.reduce(
    (total, juz) => total + juz.totalPages,
    0,
  );
  const memorizationPercent = Number(
    ((memorizedPages / totalPages) * 100).toFixed(1),
  );

  return {
    studentName: student.settings.profile.name,
    quote: DEFAULT_QUOTE,
    nextSession: {
      id: student.sessions.upcomingSession.id,
      time: student.sessions.upcomingSession.time,
      dateLabel: student.sessions.upcomingSession.dateLabel,
      status: student.sessions.upcomingSession.status,
    },
    memorization: {
      percent: memorizationPercent,
      partsLabel: "خاتم من ٧ أجزاء",
      subtitle: "إنجاز المصحف",
    },
    review: {
      percent: student.progress.review.percent,
      title: "جاري المتابعة",
      subtitle: student.progress.review.summary,
    },
  };
}

function deriveLeaderboard(database: MockDatabase): LeaderboardPageData {
  const activeUserId = database.activeUserId;

  return {
    students: database.leaderboard.map((student) => ({
      ...student,
      isCurrentUser: student.userId === activeUserId,
    })),
  };
}

function deriveChat(database: MockDatabase): ChatData {
  const { account } = requireActive(database);

  const mapMessages = (
    messages: Array<Omit<ChatMessage, "sender">>,
  ): ChatMessage[] =>
    messages.map((message) => ({
      ...message,
      sender:
        message.senderName === account.name || message.senderName === "يوسف"
          ? "me"
          : "other",
    }));

  return {
    channels: {
      teacher: mapMessages(database.chats.teacher),
      group: mapMessages(database.chats.group),
    },
  };
}

function deriveCalendar(
  student: StudentRecord,
  month: number,
  year: number,
): CalendarMonthData {
  const events = student.calendar.events.filter((event) => {
    const date = new Date(event.date);
    return date.getMonth() === month && date.getFullYear() === year;
  });

  const reminders = student.calendar.events
    .filter(
      (event) =>
        startOfDay(new Date(event.date)).getTime() >=
        startOfDay(new Date()).getTime(),
    )
    .sort((left, right) => left.date.localeCompare(right.date))
    .slice(0, 3)
    .map((event) => ({
      id: event.id,
      title: event.title,
      time:
        new Date(event.date).toLocaleDateString("ar-EG", {
          weekday: "long",
        }) + ` ${event.time.split(" - ")[0]}`,
      type: event.type,
      daysLeft: computeDaysLeft(event.date),
    }));

  const monthlyEvents = student.calendar.events.filter((event) => {
    const date = new Date(event.date);
    return date.getMonth() === month && date.getFullYear() === year;
  });

  return {
    events,
    reminders,
    stats: {
      bookedSessions: String(
        monthlyEvents.filter((event) => event.type === "session").length,
      ),
      completedSessions: "4",
      reviews: String(
        monthlyEvents.filter((event) => event.type === "review").length,
      ),
      attendanceRate: "92%",
    },
  };
}

function upsertLeaderboardForUser(
  database: MockDatabase,
  account: StoredAccount,
): void {
  const existing = database.leaderboard.find(
    (entry) => entry.userId === account.id,
  );
  if (existing) {
    existing.name = account.name;
    existing.avatar = getAvatar(account.name);
    return;
  }

  database.leaderboard.push(
    createLeaderboardEntry(account, database.leaderboard.length + 1),
  );
}

export const mockApi = {
  async getLandingContent(): Promise<LandingContent> {
    return delay({
      stats: deepClone(Stats) as LandingStat[],
      features: deepClone(Features) as LandingFeature[],
      groups: getPublicGroupList(),
      monthlyStudents: deepClone(MonthlyStudents) as LandingStudent[],
      allTimeStudents: deepClone(AllTimeStudents) as LandingStudent[],
    });
  },

  async getPublicGroups(): Promise<PublicGroup[]> {
    return delay(getPublicGroupList());
  },

  async login(payload: LoginRequest): Promise<AuthSession> {
    const session = commit((database) => {
      const account = database.accounts.find(
        (item) => item.email.toLowerCase() === payload.email.trim().toLowerCase(),
      );

      if (!account || account.password !== payload.password) {
        createError(401, "بيانات تسجيل الدخول غير صحيحة");
      }

      database.activeUserId = account.id;
      const student = database.students[String(account.id)];

      return {
        token: `demo-session-${account.id}`,
        user: buildSessionUser(account, student),
      };
    });

    return delay(session);
  },

  async signUp(payload: SignUpRequest): Promise<AuthSession> {
    const session = commit((database) => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      if (
        database.accounts.some(
          (account) => account.email.toLowerCase() === normalizedEmail,
        )
      ) {
        createError(409, "هذا البريد مسجل بالفعل");
      }

      const selectedGroup = getPublicGroupList().find(
        (group) => group.id === payload.group,
      );
      if (!selectedGroup) {
        createError(400, "الحلقة المختارة غير موجودة");
      }
      if (selectedGroup.status === "full") {
        createError(400, "التسجيل في هذه الحلقة مغلق حاليًا");
      }

      const id =
        database.accounts.reduce((max, account) => Math.max(max, account.id), 0) +
        1;
      const account: StoredAccount = {
        id,
        name: payload.name.trim(),
        email: normalizedEmail,
        phone: payload.phone.trim(),
        password: payload.password,
        groupId: payload.group,
        city: "الرياض",
        bio: "طالب جديد في أكاديمية التحفيظ، أسأل الله التوفيق والإعانة.",
      };

      database.accounts.push(account);
      database.students[String(id)] = buildStudentRecord(account);
      upsertLeaderboardForUser(database, account);
      database.activeUserId = id;

      return {
        token: `demo-session-${id}`,
        user: buildSessionUser(account, database.students[String(id)]),
      };
    });

    return delay(session);
  },

  async logout(): Promise<{ ok: true }> {
    commit((database) => {
      database.activeUserId = null;
      return null;
    });

    return delay({ ok: true as const });
  },

  async getDashboard(): Promise<DashboardData> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      return deriveDashboard(student);
    });

    return delay(data);
  },

  async getProgress(): Promise<ProgressPageData> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      return deepClone(student.progress);
    });

    return delay(data);
  },

  async getQuran(): Promise<QuranPageData> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      return deepClone(student.quran);
    });

    return delay(data);
  },

  async getSessions(): Promise<SessionsData> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      return deepClone(student.sessions);
    });

    return delay(data);
  },

  async respondToSession(
    status: SessionResponseStatus,
    eventId?: number,
  ): Promise<{ status: SessionResponseStatus }> {
    const data = commit((database) => {
      const { student } = requireActive(database);

      student.sessions.upcomingSession.status = status;

      const targetId = eventId ?? student.sessions.upcomingSession.id;
      const event = student.calendar.events.find((item) => item.id === targetId);
      if (event) {
        event.responseStatus = status;
      }

      return { status };
    });

    return delay(data);
  },

  async getCalendar(month: number, year: number): Promise<CalendarMonthData> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      return deriveCalendar(student, month, year);
    });

    return delay(data);
  },

  async getChat(): Promise<ChatData> {
    const data = commit((database) => deriveChat(database));
    return delay(data);
  },

  async sendMessage(channel: ChatChannel, text: string): Promise<{ ok: true }> {
    commit((database) => {
      const { account, student } = requireActive(database);
      const avatar = student.settings.profile.avatar;
      const time = formatTimeLabel(new Date());
      const target = database.chats[channel];
      const baseId = target.length ? target[target.length - 1].id + 1 : Date.now();

      target.push({
        id: baseId,
        text,
        senderName: account.name,
        time,
        avatar,
      });

      if (channel === "teacher") {
        target.push({
          id: baseId + 1,
          text: "وصلت رسالتك، بارك الله فيك. سأراجعها معك في أقرب جلسة.",
          senderName: "الشيخ أحمد",
          time,
          avatar: "أ",
        });
      }

      return null;
    });

    return delay({ ok: true as const });
  },

  async getLeaderboard(): Promise<LeaderboardPageData> {
    const data = commit((database) => deriveLeaderboard(database));
    return delay(data);
  },

  async getAchievements(): Promise<AchievementsData> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      return deepClone(student.achievements);
    });

    return delay(data);
  },

  async getPayments(): Promise<PaymentsData> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      return {
        plans: deepClone(PAYMENT_PLANS),
        sessionPackages: deepClone(SESSION_PACKAGES),
        selectedPlan: student.payments.selectedPlan,
        donationAmount: student.payments.donationAmount,
        history: deepClone(student.payments.history),
      };
    });

    return delay(data);
  },

  async purchasePlan(planId: string): Promise<{ selectedPlan: string }> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      const plan = PAYMENT_PLANS.find((item) => item.id === planId);
      if (!plan) {
        createError(404, "الباقة المطلوبة غير موجودة");
      }

      student.payments.selectedPlan = planId;
      student.payments.history.unshift({
        id: Date.now(),
        date: formatPaymentDate(new Date()),
        desc: `اشتراك شهري - ${plan.name}`,
        amount: plan.price === "مجاني" ? "0 ر.س" : `${plan.price} ر.س`,
        status: "مدفوع",
      });

      return { selectedPlan: planId };
    });

    return delay(data);
  },

  async purchaseSessionPackage(sessions: number): Promise<{ ok: true }> {
    commit((database) => {
      const { student } = requireActive(database);
      const pkg = SESSION_PACKAGES.find((item) => item.sessions === sessions);
      if (!pkg) {
        createError(404, "الباقة المطلوبة غير موجودة");
      }

      student.payments.history.unshift({
        id: Date.now(),
        date: formatPaymentDate(new Date()),
        desc: `شراء ${sessions} ${sessions === 1 ? "جلسة" : "جلسات"}`,
        amount: `${pkg.price} ر.س`,
        status: "مدفوع",
      });

      return null;
    });

    return delay({ ok: true as const });
  },

  async submitDonation(amount: number): Promise<{ amount: number }> {
    if (!Number.isFinite(amount) || amount <= 0) {
      createError(400, "يرجى إدخال مبلغ تبرع صحيح");
    }

    const data = commit((database) => {
      const { student } = requireActive(database);
      student.payments.donationAmount = amount;
      student.payments.history.unshift({
        id: Date.now(),
        date: formatPaymentDate(new Date()),
        desc: "تبرع لدعم حلقات التحفيظ",
        amount: `${amount} ر.س`,
        status: "مدفوع",
      });

      return { amount };
    });

    return delay(data);
  },

  async getSettings(): Promise<SettingsData> {
    const data = commit((database) => {
      const { student } = requireActive(database);
      return deepClone(student.settings);
    });

    return delay(data);
  },

  async saveSettings(payload: SaveSettingsPayload): Promise<SettingsData> {
    const data = commit((database) => {
      const { account, student } = requireActive(database);

      if (payload.section === "profile") {
        const profile = payload.data as ProfileSettings;
        student.settings.profile = {
          ...profile,
          avatar: getAvatar(profile.name),
        };
        account.name = profile.name;
        account.email = profile.email;
        account.phone = profile.phone;
        account.city = profile.city;
        account.bio = profile.bio;
        upsertLeaderboardForUser(database, account);
      }

      if (payload.section === "goals") {
        student.settings.goals = payload.data as GoalsSettings;
      }

      if (payload.section === "notifications") {
        student.settings.notifications = payload.data as NotificationSettings;
      }

      if (payload.section === "appearance") {
        student.settings.appearance = payload.data as AppearanceSettings;
      }

      return deepClone(student.settings);
    });

    return delay(data);
  },
};
