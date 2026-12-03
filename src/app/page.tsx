import type { Metadata } from "next";
import { LandingPage } from "@/landing/LandingPage";
import content from "@/landing/landing-content.json";
import { createPageMetadata } from "@/lib/metadata";

const homeMetadata = createPageMetadata({
  title: content.copy.en.name,
  description: content.copy.en.intro,
  path: "/",
  imagePath: content.images.wide,
});

homeMetadata.title = {
  absolute: content.copy.en.name + " | " + content.copy.ar.name,
};

export const metadata: Metadata = homeMetadata;

export default function HomePage() {
  return <LandingPage />;
}
