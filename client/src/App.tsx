import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import EmailVerification from "@/pages/EmailVerification";
import VerifyCode from "@/pages/VerifyCode";
import VerifySuccess from "@/pages/VerifySuccess";
import Dashboard from "@/pages/Dashboard";
import TrackCustomer from "@/pages/TrackCustomer";
import AllOrders from "@/pages/AllOrders";
import Wallet from "@/pages/Wallet";
import Settings from "@/pages/Settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/email-verification" component={EmailVerification} />
      <Route path="/verify-code" component={VerifyCode} />
      <Route path="/verify-success" component={VerifySuccess} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/track-customer/:id" component={TrackCustomer} />
      <Route path="/orders" component={AllOrders} />
      <Route path="/wallet" component={Wallet} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
