import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";

// Pages
import Home from "./pages/Home";
import HomeES from "./pages/HomeES";
import CoastalDemo from "./pages/CoastalDemo";
import FloodDemo from "./pages/FloodDemo";
import CropDemo from "./pages/CropDemo";
import MembraneDemo from "./pages/MembraneDemo";
import Resources from "./pages/Resources";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/es" component={HomeES} />
        <Route path="/demos/coastal" component={CoastalDemo} />
        <Route path="/demos/flood" component={FloodDemo} />
        <Route path="/demos/crops" component={CropDemo} />
        <Route path="/demos/membrane" component={MembraneDemo} />
        <Route path="/resources" component={Resources} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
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
