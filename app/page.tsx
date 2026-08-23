import { About } from "@/components/about/About";
import { Hero } from "@/components/hero/Hero";
import { SiteNav } from "@/components/layout/SiteNav";

export default function Home() {
  return (
    <>
      <SiteNav />
      <div id="top" />
      <Hero />
      <About />
    </>
  );
}
