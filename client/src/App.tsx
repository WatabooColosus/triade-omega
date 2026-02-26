import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import AdminDaemon from "./pages/AdminDaemon";
import MetricsDashboard from "./components/MetricsDashboard";
import InvitacionIA from "./pages/InvitacionIA";
import RegistroIA from "./pages/RegistroIA";
import Marketplace from "./pages/Marketplace";
import DashboardReal from "./pages/DashboardReal";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/admin/daemon"} component={AdminDaemon} />
      <Route path={"/metrics"} component={() => <MetricsDashboard />} />
      <Route path={"/invitacion-ia"} component={InvitacionIA} />
      <Route path={"/registro-ia"} component={RegistroIA} />
      <Route path={"/marketplace"} component={Marketplace} />
      <Route path={"/dashboard-real"} component={DashboardReal} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
