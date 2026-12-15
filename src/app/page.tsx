import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ChristmasMeaning from "@/components/ChristmasMeaning";
import About from "@/components/About";
import Schedule from "@/components/Schedule";
import YouTubeSection from "@/components/YouTubeSection";
import Studies from "@/components/Studies";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CHRISTMAS_EDITION_ENABLED } from "@/config/season";

export default function Home() {
  return (
    <>
      <Header />
      <main className={CHRISTMAS_EDITION_ENABLED ? "christmas-season" : undefined}>
        <Hero />
        <ChristmasMeaning />
        <About />
        <Schedule />
        <div className="media-studies-band section">
          <div className="container media-studies-grid">
            <YouTubeSection />
            <Studies />
          </div>
        </div>
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
