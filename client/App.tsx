import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BirthdayGuard from "@/components/BirthdayGuard";
import Index from "./pages/Index";
import About from "./pages/About";
import Food from "./pages/Food";
import Hobbies from "./pages/Hobbies";
import Travel from "./pages/Travel";

import Birthday from "./pages/Birthday";
import Memories from "./pages/Memories";
import Avatars from "./pages/Avatars";
import Friends from "./pages/Friends";
import PlaceholderPage from "./pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        {/* <BirthdayGuard> */}
          <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/food" element={<Food />} />
          <Route path="/hobbies" element={<Hobbies />} />
          {/* <Route path="/travel" element={<Travel />} /> */}

          <Route path="/birthday" element={<Birthday />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/avatars" element={<Avatars />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/love-notes" element={
            <PlaceholderPage
              title="Love Notes & Letters"
              emoji="💌"
              description="A special collection of heartfelt letters and sweet messages, written with love and care. This will be our private space for sharing thoughts, feelings, and all the little things that make our hearts flutter."
            />
          } />
          <Route path="/playlist" element={
            <PlaceholderPage
              title="Our Playlist"
              emoji="🎵"
              description="A curated collection of songs that tell our story - from our favorite love songs to the silly tunes that make us dance around the room together."
            />
          } />
          <Route path="/games" element={
            <PlaceholderPage
              title="Fun & Games"
              emoji="🎮"
              description="Interactive quizzes, memory games, and fun activities designed just for us! Test how well you know each other and discover new things along the way."
            />
          } />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        {/* </BirthdayGuard> */}
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
