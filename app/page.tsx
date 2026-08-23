import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Education } from "@/components/education/Education";
import { Engineering } from "@/components/engineering/Engineering";
import { Experience } from "@/components/experience/Experience";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/layout/Footer";
import { SiteNav } from "@/components/layout/SiteNav";
import { Resume } from "@/components/resume/Resume";
import { SelectedWork } from "@/components/work/SelectedWork";

export default function Home() {
  return (
    <>
      <SiteNav />
      <div id="top" />
      <Hero />
      <About />
      <Experience />
      <SelectedWork />
      <Engineering />
      <Education />
      <Resume />
      <Contact />
      <Footer />
    </>
  );
}
