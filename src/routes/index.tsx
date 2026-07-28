import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { ScrollFX } from "@/components/portfolio/ScrollFX";
import { Cursor } from "@/components/portfolio/Cursor";
import { Loader } from "@/components/portfolio/Loader";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import {
  TrustBar,
  About,
  Numbers,
  Services,
  Arsenal,
  Process,
  CaseStudies,
  Gallery,
  Testimonials,
  Success,
  Experience,
  FAQ,
  Footer,
} from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayaan Khan — Premium Product Engineer & Designer" },
      {
        name: "description",
        content:
          "Independent full-stack engineer & designer building premium digital products for founders who care about the details. Available for Q3 2026.",
      },
      { property: "og:title", content: "Ayaan Khan — Premium Product Engineer" },
      { property: "og:description", content: "Premium web experiences that convert, scale and impress." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  return (
    <div className="noise relative min-h-screen bg-background text-foreground selection:bg-primary">
      <Loader onDone={() => setReady(true)} />
      {ready && <SmoothScroll />}
      {ready && <ScrollFX />}
      <Cursor />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <TrustBar />
        <About />
        <Numbers />
        <Services />
        <Arsenal />
        <Process />
        <CaseStudies />
        <Gallery />
        <Testimonials />
        <Success />
        <Experience />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
