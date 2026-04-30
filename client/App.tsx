import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DoctorDiscovery from "./pages/DoctorDiscovery";
import BookAppointment from "./pages/BookAppointment";
import HospitalCheckin from "./pages/HospitalCheckin";
import WaitingRoom from "./pages/WaitingRoom";
import PostVisitSummary from "./pages/PostVisitSummary";
import MedicationReminder from "./pages/MedicationReminder";
import Appointments from "./pages/Appointments";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/doctors" element={<DoctorDiscovery />} />
          <Route path="/book/:doctorId" element={<BookAppointment />} />
          <Route path="/check-in" element={<HospitalCheckin />} />
          <Route path="/waiting" element={<WaitingRoom />} />
          <Route path="/visit-summary" element={<PostVisitSummary />} />
          <Route path="/medications" element={<MedicationReminder />} />
          <Route path="/appointments" element={<Appointments />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
