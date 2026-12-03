import { ogCard, OG_SIZE } from "@/lib/og";
import { FROM_PRICE } from "@/lib/offer";

export const runtime = "edge";
export const alt = "SiteBlitz - digital growth studio for businesses and people, based in Gujarat, India";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    kicker: "Websites · Apps · AI · Careers",
    title: "Built to help you grow.",
    sub: `Websites from Rs ${FROM_PRICE.toLocaleString("en-IN")}, apps, chatbots and marketing for businesses. Job alerts and career help for people.`,
  });
}
