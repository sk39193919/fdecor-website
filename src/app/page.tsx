import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import PrestigiousProjects from "@/components/sections/PrestigiousProjects";

const Stats = dynamic(() => import("@/components/sections/Stats"), {
  ssr: true,
  loading: () => <div className="min-h-24" style={{ background: "#111108" }} />,
});
const Services = dynamic(() => import("@/components/sections/Services"), {
  ssr: true,
  loading: () => <div className="min-h-96 bg-[#0D0D0D]" />,
});
const Gallery = dynamic(() => import("@/components/sections/Gallery"), {
  ssr: true,
  loading: () => <div className="min-h-96 bg-[#141414]" />,
});
const BrandPartners = dynamic(() => import("@/components/sections/BrandPartners"), {
  ssr: true,
  loading: () => <div className="min-h-64 bg-[#0D0D0D]" />,
});
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs"), {
  ssr: true,
  loading: () => <div className="min-h-96 bg-[#0D0D0D]" />,
});
const ProjectsBanner = dynamic(() => import("@/components/sections/ProjectsBanner"), {
  ssr: true,
  loading: () => <div className="min-h-64 bg-[#0D0D0D]" />,
});
const Locations = dynamic(() => import("@/components/sections/Locations"), {
  ssr: true,
  loading: () => <div className="min-h-96 bg-[#141414]" />,
});
const Contact = dynamic(() => import("@/components/sections/Contact"), {
  ssr: true,
  loading: () => <div className="min-h-96 bg-[#0D0D0D]" />,
});
const Footer = dynamic(() => import("@/components/layout/Footer"), {
  ssr: true,
  loading: () => <div className="min-h-32 bg-[#0D0D0D]" />,
});
const WhatsAppButton = dynamic(() => import("@/components/ui/WhatsAppButton"), {
  ssr: false,
});

function Divider() {
  return <div className="section-divider" />;
}

export default function Home() {
  return (
    <div style={{ backgroundColor: "#0D0D0D", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Stats />
      <Divider />
      <Services />
      <Divider />
      <PrestigiousProjects />
      <Divider />
      <Gallery />
      <Divider />
      <BrandPartners />
      <Divider />
      <WhyChooseUs />
      <Divider />
      <ProjectsBanner />
      <Divider />
      <Locations />
      <Divider />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
