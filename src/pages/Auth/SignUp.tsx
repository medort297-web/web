import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { BookOpen, Mail, Lock, Eye, EyeOff, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectItem,
  SelectContent,
  SelectValue,
  SelectTrigger,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useGetPublicGroupsQuery, useSignUpMutation } from "@/store/api";
import { useAppDispatch } from "@/store/hooks";
import { setSession } from "@/store/authSlice";

const SignUp = () => {
  const { toast } = useToast();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const groupFromUrl = searchParams.get("group") || "";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    group: groupFromUrl,
  });
  const { data: groups = [] } = useGetPublicGroupsQuery();
  const [signUp, { isLoading }] = useSignUpMutation();

  const availableGroups = useMemo(
    () => groups.filter((group) => group.status !== "full"),
    [groups],
  );

  const selectedGroup = form.group || availableGroups[0]?.id || "";

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast({
        title: "خطأ",
        description: "كلمتا المرور غير متطابقتين",
        variant: "destructive",
      });
      return;
    }

    try {
      const session = await signUp({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        group: selectedGroup,
      }).unwrap();

      dispatch(setSession(session));
      toast({
        title: "تم إنشاء الحساب بنجاح",
        description: "مرحبًا بك في أكاديمية التحفيظ",
      });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      const message =
        typeof error === "object" &&
        error &&
        "data" in error &&
        typeof (error as { data?: { message?: string } }).data?.message ===
          "string"
          ? (error as { data: { message: string } }).data.message
          : "تعذر إنشاء الحساب الآن، حاول مرة أخرى.";

      toast({
        title: "تعذر إنشاء الحساب",
        description: message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex" dir="rtl">
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative overflow-hidden items-center justify-center p-12">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-8 shadow-lg">
            <BookOpen className="h-10 w-10 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            انضم إلينا اليوم
          </h2>
          <p className="text-primary-foreground/70 text-lg leading-relaxed mb-8">
            ابدأ رحلتك في حفظ كتاب الله مع نخبة من المشايخ والمحفظين
          </p>

          <div className="space-y-4">
            {[
              "متابعة يومية مع محفظ متخصص",
              "نظام نقاط وإنجازات تحفيزي",
              "مجتمع داعم من الطلاب والمعلمين",
              "تقارير تفصيلية لأدائك",
            ].map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="w-6 h-6 rounded-full gradient-accent flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-accent-foreground">
                    ✓
                  </span>
                </div>
                <span className="text-primary-foreground/90 text-sm">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 bg-background overflow-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-3 justify-center mb-8">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">أكاديمية التحفيظ</span>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">إنشاء حساب جديد</h1>
            <p className="text-muted-foreground">
              أكمل البيانات للبدء في رحلتك
            </p>
          </div>

          <Card className="shadow-elevated border-border/50">
            <CardContent className="p-6">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    الاسم الكامل
                  </Label>
                  <Input
                    id="name"
                    placeholder="أدخل اسمك الكامل"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="signup-email"
                    className="flex items-center gap-1.5"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    البريد الإلكتروني
                  </Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="example@mail.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                    className="text-left"
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" />
                    رقم الهاتف
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+966 50 000 0000"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="text-left"
                    dir="ltr"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>اختر الحلقة</Label>
                  <Select
                    value={selectedGroup}
                    onValueChange={(value) => setForm({ ...form, group: value })}
                  >
                    <SelectTrigger className="cursor-pointer">
                      <SelectValue placeholder="اختر الحلقة المناسبة" />
                    </SelectTrigger>
                    <SelectContent className="cursor-pointer">
                      {availableGroups.map((group) => (
                        <SelectItem key={group.id} value={group.id}>
                          {group.name} - {group.teacher}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="signup-password"
                    className="flex items-center gap-1.5"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    كلمة المرور
                  </Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={form.password}
                      onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                      }
                      required
                      className="text-left"
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="confirm-password"
                    className="flex items-center gap-1.5"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    تأكيد كلمة المرور
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={form.confirmPassword}
                      onChange={(e) =>
                        setForm({ ...form, confirmPassword: e.target.value })
                      }
                      required
                      className="text-left"
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="glow"
                  className="w-full mt-2 cursor-pointer"
                  disabled={isLoading || !selectedGroup}
                >
                  {isLoading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
                </Button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-card px-3 text-muted-foreground">أو</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full gap-2 cursor-pointer"
                onClick={() =>
                  toast({
                    title: "قريبًا",
                    description: "سيتم تفعيل التسجيل عبر Google قريبًا.",
                  })
                }
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                التسجيل عبر Google
              </Button>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground mt-6">
            لديك حساب بالفعل؟{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              تسجيل الدخول
            </Link>
          </p>

          <p className="text-center mt-4">
            <Link
              to="/"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              العودة للصفحة الرئيسية
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SignUp;
