import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Navigation from "@/components/Navigation";
import Index from "./pages/Index";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Exhibitions from "./pages/Exhibitions";
import Media from "./pages/Media";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import Armenia2019 from "./pages/exhibitions/Armenia2019";
import Italy2020 from "./pages/exhibitions/Italy2020";
import Armenia2022 from "./pages/exhibitions/Armenia2022";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  { path: "/", element: <><Navigation /><Index /></> },
  { path: "/about", element: <><Navigation /><About /></> },
  { path: "/gallery", element: <><Navigation /><Gallery /></> },
  { path: "/exhibitions", element: <><Navigation /><Exhibitions /></> },
  { path: "/exhibitions/armenia-2019", element: <><Navigation /><Armenia2019 /></> },
  { path: "/exhibitions/italy-2020", element: <><Navigation /><Italy2020 /></> },
  { path: "/exhibitions/armenia-2022", element: <><Navigation /><Armenia2022 /></> },
  { path: "/media", element: <><Navigation /><Media /></> },
  { path: "/contact", element: <><Navigation /><Contact /></> },
  { path: "/admin-shant", element: <AdminLogin /> },
  { path: "/admin", element: <ProtectedRoute><Admin /></ProtectedRoute> },
  { path: "*", element: <><Navigation /><NotFound /></> },
], {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  }
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AdminAuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <RouterProvider router={router} />
        </TooltipProvider>
      </AdminAuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
