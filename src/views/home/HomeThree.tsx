"use client";

import Layout from "../../components/layout/Layout";
import FaqFour from "../../components/sections/FaqFour";
import BannerImageThree from "../../components/sections/home3/BannerImageThree";
import BlogThree from "../../components/sections/home3/BlogThree";
import BrandBanner from "../../components/sections/home3/BrandBanner";
import HeroThree from "../../components/sections/home3/HeroThree";
import ServiceThree from "../../components/sections/home3/ServiceThree";
import TestimonialsThree from "../../components/sections/home3/TestimonialsThree";
import WorkThree from "../../components/sections/home3/WorkThree";

/** Home 3 (multi page + one page) */
export default function HomeThree({ onePage }: { onePage?: boolean }) {
  const id = (name: string) => (onePage ? name : undefined);
  return (
    <Layout header={{ variant: "five", sidePanelTrigger: true, onePage }} footer="one" footerCta>
      <HeroThree id={id("home")} />
      <BannerImageThree />
      <WorkThree id={id("work")} />
      <ServiceThree id={id("services")} />
      <TestimonialsThree id={id("testimonial")} />
      <BrandBanner />
      <FaqFour id={id("faq")} />
      <BlogThree id={id("blog")} />
    </Layout>
  );
}
