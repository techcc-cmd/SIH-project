import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import Analytics from "./pages/Analytics";
import Timetable from "./pages/Timetable";
import Faculty from "./pages/Faculty";
import AISuggestions from "./pages/AISuggestions";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import MyClasses from "./pages/MyClasses";
import Department from "./pages/Department";
import Workload from "./pages/Workload";
import Schedule from "./pages/Schedule";
import Availability from "./pages/Availability";
import Preferences from "./pages/Preferences";
import LeaveManagement from "./pages/LeaveManagement";
import ODManagement from "./pages/ODManagement";
import MarkManagement from "./pages/MarkManagement";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/timetable" element={<Timetable />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/leaves" element={<LeaveManagement />} />
            <Route path="/od-requests" element={<ODManagement />} />
            <Route path="/marks" element={<MarkManagement />} />
            <Route path="/ai-suggestions" element={<AISuggestions />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/department" element={<Department />} />
            <Route path="/workload" element={<Workload />} />
            <Route path="/classes" element={<MyClasses />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/availability" element={<Availability />} />
            <Route path="/preferences" element={<Preferences />} />
            <Route path="/permissions" element={<Settings />} />
            <Route path="/reports" element={<Analytics />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
