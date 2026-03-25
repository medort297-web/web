import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CreditCard,
  Crown,
  Sparkles,
  Heart,
  CheckCircle2,
  Clock,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useGetPaymentsQuery,
  usePurchasePlanMutation,
  usePurchaseSessionPackageMutation,
  useSubmitDonationMutation,
} from "@/store/api";
import { useToast } from "@/hooks/use-toast";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const iconMap = {
  Star,
  Crown,
  Sparkles,
  CreditCard,
} as const;

type IconName = keyof typeof iconMap;

const Payments = () => {
  const { toast } = useToast();
  const { data } = useGetPaymentsQuery();
  const [purchasePlan, { isLoading: isPurchasingPlan }] =
    usePurchasePlanMutation();
  const [purchaseSessionPackage, { isLoading: isPurchasingPackage }] =
    usePurchaseSessionPackageMutation();
  const [submitDonation, { isLoading: isDonating }] = useSubmitDonationMutation();
  const [selectedPlanDraft, setSelectedPlanDraft] = useState<string | null>(null);
  const [donationAmountDraft, setDonationAmountDraft] = useState<number | null>(
    null,
  );

  const plans = data?.plans ?? [];
  const sessionPackages = data?.sessionPackages ?? [];
  const history = data?.history ?? [];
  const selectedPlan = selectedPlanDraft ?? data?.selectedPlan ?? "premium";
  const donationAmount = donationAmountDraft ?? data?.donationAmount ?? null;

  const handlePlanPurchase = async (planId: string) => {
    try {
      await purchasePlan(planId).unwrap();
      setSelectedPlanDraft(planId);
      toast({
        title: "تم تحديث الباقة",
        description: "تم حفظ اشتراكك بنجاح.",
      });
    } catch {
      toast({
        title: "تعذر إتمام العملية",
        description: "حاول مرة أخرى بعد قليل.",
        variant: "destructive",
      });
    }
  };

  const handlePackagePurchase = async (sessions: number) => {
    try {
      await purchaseSessionPackage(sessions).unwrap();
      toast({
        title: "تم شراء الجلسات",
        description: `تم إضافة باقة ${sessions} جلسات إلى سجلك.`,
      });
    } catch {
      toast({
        title: "تعذر شراء الباقة",
        description: "حاول مرة أخرى بعد قليل.",
        variant: "destructive",
      });
    }
  };

  const handleDonation = async () => {
    if (!donationAmount) return;

    try {
      await submitDonation(donationAmount).unwrap();
      setDonationAmountDraft(donationAmount);
      toast({
        title: "جزاك الله خيرًا",
        description: "تم تسجيل التبرع بنجاح.",
      });
    } catch {
      toast({
        title: "تعذر تسجيل التبرع",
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
      className="space-y-6 max-w-6xl mx-auto"
    >
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold">المدفوعات</h1>
        <p className="text-muted-foreground mt-1">
          اختر الخطة المناسبة لرحلتك في حفظ القرآن
        </p>
      </motion.div>

      <Tabs defaultValue="plans" className="w-full">
        <motion.div variants={item}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="plans">الباقات الشهرية</TabsTrigger>
            <TabsTrigger value="sessions">جلسات مفردة</TabsTrigger>
            <TabsTrigger value="donate">التبرعات</TabsTrigger>
          </TabsList>
        </motion.div>

        <TabsContent value="plans">
          <AnimatePresence mode="wait">
            <motion.div
              key="plans"
              variants={container}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {plans.map((plan) => {
                const Icon = iconMap[plan.icon as IconName] ?? Star;

                return (
                  <motion.div key={plan.id} variants={item}>
                    <Card
                      className={`relative shadow-card hover:shadow-elevated transition-all duration-300 h-full cursor-pointer ${
                        selectedPlan === plan.id ? "ring-2 ring-primary" : ""
                      } ${plan.popular ? "scale-[1.02]" : ""}`}
                      onClick={() => setSelectedPlanDraft(plan.id)}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <Badge className="gradient-primary text-primary-foreground px-4 py-1">
                            الأكثر طلبًا
                          </Badge>
                        </div>
                      )}
                      <CardHeader className="text-center pt-8">
                        <div
                          className={`w-14 h-14 rounded-2xl ${
                            plan.popular
                              ? "gradient-primary"
                              : plan.id === "vip"
                                ? "gradient-accent"
                                : "bg-muted"
                          } flex items-center justify-center mx-auto mb-3`}
                        >
                          <Icon
                            className={`h-7 w-7 ${
                              plan.popular || plan.id === "vip"
                                ? "text-primary-foreground"
                                : "text-foreground"
                            }`}
                          />
                        </div>
                        <CardTitle className="text-xl">{plan.name}</CardTitle>
                        <div className="mt-2">
                          <span className="text-4xl font-bold">{plan.price}</span>
                          {plan.period && (
                            <span className="text-muted-foreground text-sm mr-1">
                              ر.س / {plan.period}
                            </span>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {plan.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-sm"
                          >
                            <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                        {plan.missing.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <Clock className="h-4 w-4 shrink-0 opacity-40" />
                            <span className="line-through">{feature}</span>
                          </div>
                        ))}
                      </CardContent>
                      <CardFooter>
                        <Button
                          variant={plan.popular ? "glow" : "outline"}
                          className="w-full"
                          disabled={isPurchasingPlan}
                          onClick={(event) => {
                            event.stopPropagation();
                            handlePlanPurchase(plan.id);
                          }}
                        >
                          {selectedPlan === plan.id
                            ? "الباقة الحالية"
                            : plan.price === "مجاني"
                              ? "البدء مجانًا"
                              : "اشترك الآن"}
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </TabsContent>

        <TabsContent value="sessions">
          <AnimatePresence mode="wait">
            <motion.div
              key="sessions"
              variants={container}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {sessionPackages.map((pkg) => (
                <motion.div key={pkg.sessions} variants={item}>
                  <Card className="relative shadow-card hover:shadow-elevated transition-all duration-300 h-full">
                    {pkg.savings && (
                      <Badge
                        variant="secondary"
                        className="absolute top-4 right-4 z-10 w-fit px-3 py-1 text-xs font-semibold rounded-full"
                      >
                        {pkg.savings}
                      </Badge>
                    )}

                    <CardHeader className="text-center">
                      <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-2">
                        <CreditCard className="h-7 w-7 text-secondary-foreground" />
                      </div>

                      <CardTitle className="text-lg">
                        {pkg.sessions} {pkg.sessions === 1 ? "جلسة" : "جلسات"}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-2">
                      <p className="text-3xl font-bold">
                        {pkg.price}{" "}
                        <span className="text-sm text-muted-foreground">
                          ر.س
                        </span>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {pkg.perSession} ر.س / جلسة
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Button
                        variant="soft"
                        className="w-full"
                        disabled={isPurchasingPackage}
                        onClick={() => handlePackagePurchase(pkg.sessions)}
                      >
                        شراء
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </TabsContent>

        <TabsContent value="donate">
          <AnimatePresence mode="wait">
            <motion.div
              key="donate"
              variants={item}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              <Card className="shadow-card max-w-lg mx-auto">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-3">
                    <Heart className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <CardTitle>ادعم حلقات التحفيظ</CardTitle>
                  <CardDescription>
                    ساهم في نشر تعلم القرآن الكريم ودعم الطلاب المحتاجين
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[10, 50, 100].map((amount) => (
                      <Button
                        key={amount}
                        variant={donationAmount === amount ? "glow" : "outline"}
                        className="text-lg font-bold py-6"
                        onClick={() => setDonationAmountDraft(amount)}
                      >
                        {amount} ر.س
                      </Button>
                    ))}
                  </div>
                  <div className="text-center text-sm text-muted-foreground">
                    أو أدخل مبلغًا مخصصًا
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="مبلغ مخصص"
                      min="1"
                      value={donationAmount ?? ""}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      onChange={(e) => {
                        const value = e.target.value;
                        setDonationAmountDraft(
                          value === "" ? null : Math.max(1, Number(value)) || null,
                        );
                      }}
                    />
                    <span className="flex items-center text-muted-foreground text-sm">
                      ر.س
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="gold"
                    className="w-full gap-2"
                    disabled={!donationAmount || isDonating}
                    onClick={handleDonation}
                  >
                    <Heart className="h-4 w-4" />
                    تبرع الآن
                    {donationAmount ? ` (${donationAmount} ر.س)` : ""}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </AnimatePresence>
        </TabsContent>
      </Tabs>

      <motion.div variants={item}>
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              سجل المدفوعات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {history.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="text-sm font-medium">{payment.desc}</p>
                    <p className="text-xs text-muted-foreground">
                      {payment.date}
                    </p>
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold">{payment.amount}</p>
                    <Badge variant="secondary" className="text-xs">
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Payments;
