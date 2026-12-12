import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy",
  description: "How the Skills Agency public directory uses browser storage and analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="agency-info">
      <p className="label-sm">Skills Agency</p>
      <h1>Privacy</h1>
      <p>The public directory and pack downloads have no account or contact form. The directory does not collect the prompts or work you enter in a coding assistant.</p>
      <h2>What stays in the browser</h2>
      <p>Browser storage remembers display and install preferences, including the landing-page language. The website shortcut uses a service worker and browser cache. Clear site data in your browser to reset local settings.</p>
      <h2>What gets sent</h2>
      <p>The directory&apos;s visitor counter sends a generated browser identifier and the Skills Agency site slug to Dev to Stage so it can count visits. When a deployment enables web analytics, it may also use Vercel Web Analytics and Google Analytics. These are separate from the illustrative activity shown in department rooms.</p>
      <p>Once downloaded, a pack runs only if you add and use it in your own assistant. That assistant&apos;s data settings and tool permissions still apply.</p>
      <nav className="agency-info-links" aria-label="Directory links">
        <Link href="/app">Open the directory</Link>
        <Link href="/about">About Skills Agency</Link>
      </nav>
    </main>
  );
}
