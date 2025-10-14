import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import ChatReport from "./pages/ChatReport";
import CallReport from "./pages/CallReport";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/reports/chat" element={<ChatReport />} />
          <Route path="/reports/incoming-call" element={<CallReport />} />
          <Route path="/reports/balance-recharge" element={<Dashboard />} />
          <Route path="/reports/outgoing-call" element={<Dashboard />} />
          <Route path="/reports/agent-chat-summary" element={<Dashboard />} />
          <Route path="/reports/callify" element={<Dashboard />} />
          <Route path="/reports/campaign-summary" element={<Dashboard />} />
          <Route path="/calls" element={<Dashboard />} />
          <Route path="/trunk-master" element={<Dashboard />} />
          <Route path="/msisdn-block" element={<Dashboard />} />
          <Route path="/logout" element={<SignIn />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
