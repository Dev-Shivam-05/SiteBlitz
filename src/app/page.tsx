import { Shell } from "@/components/site/Shell";
import {
  Close,
  ConceptPromise,
  ClientWork,
  ConceptWall,
  DriftCollage,
  GiantPrice,
  HomeHero,
  Packages,
  Process,
  Statement,
} from "@/components/site/sections/Home";
import { FAQ } from "@/components/site/sections/FAQ";
import { WhatWeDo } from "@/components/site/sections/Groups";
import { FAQS } from "@/lib/site";
import { FROM_PRICE, inr } from "@/lib/offer";
import { PAGES } from "@/lib/pages";
import { faqNode, graph, pageMeta, webPageNode } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";

const TITLE = "SiteBlitz — Websites, Apps, AI & Career Help · Gujarat";
const DESCRIPTION = `Gujarat-based digital growth studio: websites from ${inr(
  FROM_PRICE
)}, apps, chatbots, CRM and marketing for businesses; job alerts and career help for people.`;

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/", absoluteTitle: true });

/* The home page adds its own WebPage + the short FAQ to the site graph that the root layout already states. */
const ld = graph(
  webPageNode({ path: "/", name: TITLE, description: DESCRIPTION, dateModified: PAGES.home.updated }),
  faqNode("/", FAQS)
);

export default function HomePage() {
  return (
    <Shell>
      <JsonLd data={ld} />
      {/* Redesign v4 scene order (docs/spec/redesign-v4-showcase.md): particle hero that becomes a concept phone ->
          the promise -> what we do (every service group, docs/brand/BRAND.md) -> the price -> drifting concept captures -> the concept wall -> the real client site -> packages track -> steps ->
          concept promise -> questions -> close. */}
      <HomeHero />
      <Statement />
      <WhatWeDo />
      <GiantPrice />
      <DriftCollage />
      <ConceptWall />
      <ClientWork />
      <Packages />
      <Process />
      <ConceptPromise />
      <FAQ />
      <Close />
    </Shell>
  );
}
