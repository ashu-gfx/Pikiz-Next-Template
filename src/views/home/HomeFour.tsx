"use client";

import Layout from "../../components/layout/Layout";
import ApproachArea from "../../components/sections/ApproachArea";
import FaqFour from "../../components/sections/FaqFour";
import FunfactOne from "../../components/sections/FunfactOne";
import BlogFour from "../../components/sections/home4/BlogFour";
import CtaFooterTwo from "../../components/sections/home4/CtaFooterTwo";
import HeroFour from "../../components/sections/home4/HeroFour";
import ServiceFour from "../../components/sections/home4/ServiceFour";
import WorkFour from "../../components/sections/home4/WorkFour";

/** Home 4 (multi page + one page) */
export default function HomeFour({ onePage }: { onePage?: boolean }) {
  const id = (name: string) => (onePage ? name : undefined);
  return (
    <Layout header={{ variant: "four", sidePanelTrigger: true, onePage }} footer="three">
      <HeroFour id={id("home")} />
      <WorkFour id={id("work")} />
      <ApproachArea />
      <FunfactOne />
      <FaqFour id={id("faq")} />
      <ServiceFour id={id("services")} />
      <BlogFour id={id("blog")} />
      <CtaFooterTwo id={id("contact")} />
    </Layout>
  );
}
