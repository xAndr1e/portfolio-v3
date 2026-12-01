import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ChatbotPreview from "@/components/ui/ChatbotPreview";
import Home from "@/components/sections/Home";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-page px-5 pt-24">
        <Home /><Skills /><Experience /><Education /><Projects /><Certifications />
      </main>
      <Footer /><ChatbotPreview />
    </>
  );
}
