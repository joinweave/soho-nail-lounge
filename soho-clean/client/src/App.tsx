import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Welcome from "./pages/Welcome";
import Pedicure from "./pages/Pedicure";
import Manicure from "./pages/Manicure";
import NailsSpecialty from "./pages/NailsSpecialty";
import Waxing from "./pages/Waxing";
import FacialsEyelashes from "./pages/FacialsEyelashes";
import KidsServices from "./pages/KidsServices";
import ContactUs from "./pages/ContactUs";
import QuickSpaMenu from "./pages/QuickSpaMenu";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/welcome" component={Welcome} />
      <Route path="/pedicure" component={Pedicure} />
      <Route path="/manicure" component={Manicure} />
      <Route path="/nails" component={NailsSpecialty} />
      <Route path="/waxing" component={Waxing} />
      <Route path="/skin-care-and-more" component={FacialsEyelashes} />
      <Route path="/kids-services" component={KidsServices} />
      <Route path="/locations" component={ContactUs} />
      <Route path="/new-page-2" component={QuickSpaMenu} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
