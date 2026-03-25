import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
import GuestRoute from "./components/auth/GuestRoute";
import ProtectedRoute from "./components/auth/ProtectedRoute";

import Landing from "./pages/Landing/Landing";
import NotFound from "./pages/NotFound";
import SignUp from "./pages/Auth/SignUp";
import Login from "./pages/Auth/Login";
import Layout from "./components/student/Layout";
import Dashboard from "./pages/Student/Dashboard";
import Progress from "./pages/Student/Progress";
import Quran from "./pages/Student/Quran";
import Sessions from "./pages/Student/Sessions";
import CalendarPage from "./pages/Student/CalendarPage";
import Chat from "./pages/Student/Chat";
import Leaderboard from "./pages/Student/Leaderboard";
import Achievements from "./pages/Student/Achievements";
import Payments from "./pages/Student/Payments";
import Settings from "./pages/Student/Settings";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />

            <Route element={<GuestRoute />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/quran" element={<Quran />} />
                <Route path="/progress" element={<Progress />} />
                <Route path="/sessions" element={<Sessions />} />
                <Route path="/calendar" element={<CalendarPage />} />

                <Route path="/chat" element={<Chat />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/achievements" element={<Achievements />} />

                <Route path="/payments" element={<Payments />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  );
}
