import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import SplashScreen from "./components/SplashScreen";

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
    <Switch>
      {/* Full-screen routes without sidebar */}
      <Route path="/" component={Home} />
      <Route path="/es" component={HomeES} />
      
      {/* Routes with sidebar layout */}
      <Route path="/demos/coastal">
        <Layout><CoastalDemo /></Layout>
      </Route>
      <Route path="/demos/flood">
        <Layout><FloodDemo /></Layout>
      </Route>
      <Route path="/demos/crops">
        <Layout><CropDemo /></Layout>
      </Route>
      <Route path="/demos/membrane">
        <Layout><MembraneDemo /></Layout>
      </Route>
      <Route path="/resources">
        <Layout><Resources /></Layout>
      </Route>
      <Route path="/about">
        <Layout><About /></Layout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <SplashScreen />
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
