import { About } from "@/components/about/About";
import { Engineering } from "@/components/engineering/Engineering";
import { Experience } from "@/components/experience/Experience";
import { Hero } from "@/components/hero/Hero";
import { SiteNav } from "@/components/layout/SiteNav";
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
    </>
  );
}
