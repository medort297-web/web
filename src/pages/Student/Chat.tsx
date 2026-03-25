import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  MoreVertical,
  Paperclip,
  Phone,
  Search,
  Send,
  Smile,
  User,
  Users,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGetChatQuery, useSendMessageMutation } from "@/store/api";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Chat() {
  const [activeTab, setActiveTab] = useState<"teacher" | "group">("teacher");
  const [message, setMessage] = useState("");
  const { data } = useGetChatQuery();
  const [sendMessage, { isLoading }] = useSendMessageMutation();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentMessages = useMemo(
    () =>
      activeTab === "teacher"
        ? data?.channels.teacher ?? []
        : data?.channels.group ?? [],
    [activeTab, data?.channels.group, data?.channels.teacher],
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages]);

  const handleSend = async () => {
    if (!message.trim()) return;
    await sendMessage({ channel: activeTab, text: message.trim() }).unwrap();
    setMessage("");
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-6xl mx-auto h-[calc(100vh-8rem)]"
    >
      <motion.div variants={item} className="h-full">
        <Card className="shadow-card h-full flex flex-col overflow-hidden">
          <CardHeader className="pb-0 shrink-0">
            <div className="flex items-center justify-between mb-3">
              <CardTitle className="text-xl">المحادثات</CardTitle>
              <Button variant="ghost" size="icon" aria-label="بحث">
                <Search className="h-5 w-5" />
              </Button>
            </div>
            <Tabs
              value={activeTab}
              onValueChange={(value) => setActiveTab(value as "teacher" | "group")}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="teacher" className="gap-2">
                  <User className="h-4 w-4" />
                  المعلم
                </TabsTrigger>
                <TabsTrigger value="group" className="gap-2">
                  <Users className="h-4 w-4" />
                  المجموعة
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>

          <div className="px-6 py-3 border-b border-border/50 flex items-center justify-between bg-muted/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                {activeTab === "teacher" ? "أ" : "ح"}
              </div>
              <div>
                <p className="text-sm font-semibold">
                  {activeTab === "teacher" ? "الشيخ أحمد" : "مجموعة الحفّاظ"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {activeTab === "teacher"
                    ? "متصل الآن"
                    : "12 عضوًا • 5 متصلين"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" aria-label="مكالمة صوتية">
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="مكالمة فيديو">
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="المزيد">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/10">
            {currentMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 ${
                  msg.sender === "me" ? "flex-row-reverse" : ""
                }`}
              >
                {(activeTab === "group" || msg.sender === "other") && (
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                      msg.sender === "me"
                        ? "gradient-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {msg.avatar}
                  </div>
                )}
                <div
                  className={`max-w-[75%] ${
                    msg.sender === "me" ? "ml-auto" : ""
                  }`}
                >
                  {activeTab === "group" && msg.sender === "other" && (
                    <p className="text-xs text-muted-foreground mb-1">
                      {msg.senderName}
                    </p>
                  )}
                  <div
                    className={`rounded-2xl px-4 py-2.5 ${
                      msg.sender === "me"
                        ? "gradient-primary text-primary-foreground rounded-tl-sm"
                        : "bg-card shadow-card rounded-tr-sm"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                  <p
                    className={`text-[10px] text-muted-foreground mt-1 ${
                      msg.sender === "me" ? "text-left" : "text-right"
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </motion.div>
            ))}
            <div ref={messagesEndRef} />
          </CardContent>

          <div className="p-4 border-t border-border/50 shrink-0 bg-card">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0"
                aria-label="إرفاق ملف"
              >
                <Paperclip className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0"
                aria-label="رموز تعبيرية"
              >
                <Smile className="h-5 w-5" />
              </Button>
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                    handleSend();
                  }
                }}
                aria-label="اكتب رسالتك"
                placeholder="اكتب رسالتك..."
                className="flex h-10 w-full rounded-full border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button
                variant="glow"
                size="icon"
                className="rounded-full shrink-0"
                onClick={handleSend}
                disabled={!message.trim() || isLoading}
                aria-label="إرسال"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
