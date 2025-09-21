import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import AEUGalaxy from "./pages/AEUGalaxy";
import ResilienceTwin from "./pages/ResilienceTwin";
import Journaling from "./pages/Journaling";
import MoodTracker from "./pages/MoodTracker";
import TherapyExercises from "./pages/TherapyExercises";
import CrisisGuardian from "./pages/CrisisGuardian";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/*" element={
                <>
                  <Navbar />
                  <main className="flex-1">
                    <Routes>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/aeu-galaxy" element={<AEUGalaxy />} />
                      <Route path="/resilience-twin" element={<ResilienceTwin />} />
                      <Route path="/journaling" element={<Journaling />} />
                      <Route path="/mood-tracker" element={<MoodTracker />} />
                      <Route path="/therapy-exercises" element={<TherapyExercises />} />
                      <Route path="/crisis-guardian" element={<CrisisGuardian />} />
                      <Route path="/settings" element={<Settings />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                  <Footer />
                </>
              } />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
