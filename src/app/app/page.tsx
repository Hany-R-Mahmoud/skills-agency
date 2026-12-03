import HomePageContent from "@/components/home/HomePageContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Browse the Agency",
  description: "Browse departments and their specialist skills.",
  path: "/app",
});

export default function AgencyPage() {
  return <HomePageContent />;
}
