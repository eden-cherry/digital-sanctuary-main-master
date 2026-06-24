import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Index from "./pages/Index";
import About from "./pages/About";
import Sermons from "./pages/Sermons";
import Events from "./pages/Events";
import Give from "./pages/Give";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Testimony from "./pages/Testimony";
import PrayerRequest from "./pages/PrayerRequest";
import NotFound from "./pages/NotFound";
import MoreSermons from "./pages/MoreSermons";
import SermonDetails from "./pages/SermonDetails";
import EventDetails from "./pages/EventDetails";
import AllArticles from "./pages/AllArticles";
import ReadArticle from "./pages/ReadArticle";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/sermons" element={<Sermons />} />
            <Route path="/sermon/:id" element={<SermonDetails />} />
            <Route path="/events" element={<Events />} />
            <Route path="/give" element={<Give />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/testimony" element={<Testimony />} />
            <Route path="/prayer-request" element={<PrayerRequest />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/more-sermons" element={<MoreSermons />} />
            <Route path="/event-details" element={<EventDetails />} />
            <Route path="/all-articles" element={<AllArticles />} />
            <Route path="/read-article" element={<ReadArticle />} />
            <Route path="/read-article/:id" element={<ReadArticle />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
