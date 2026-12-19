import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About Skills Agency",
  description: "What the Skills Agency directory does and how to set up its public skill packs.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="agency-info">
      <p className="label-sm">Skills Agency</p>
      <h1>About the directory</h1>
      <p>
        Browse public AI specialist roles and download skill packs for your own
        coding assistant. The site does not execute tasks or provide terminal
        access. The floor-map statuses, charts, and activity timelines are
        illustrative examples, not live service or availability reports.
      </p>
      <section id="install">
        <h2>Set up a skill pack</h2>
        <ol>
          <li>Open a profile with a download link and extract its ZIP file. Keep each skill folder intact with its <code>SKILL.md</code> and supporting files. Read them before using the pack.</li>
          <li>
            In <strong>Codex</strong>, put the skill folder in your project&apos;s <code>.agents/skills/</code> directory or your user <code>~/.agents/skills/</code> directory. Then select the skill or use its <code>$skill-name</code> mention.
            For example, ask <code>$agent-orchestrator</code> for a plan, risks, and which role should take the next step.
          </li>
          <li>
            In <strong>OpenCode</strong>, put the skill folder in your project&apos;s <code>.opencode/skills/</code> directory or your user <code>~/.config/opencode/skills/</code> directory, then ask OpenCode to load the skill by name. A slash command can require separate setup.
          </li>
        </ol>
        <p>See the <a href="https://developers.openai.com/codex/skills">Codex skills guide</a> and the <a href="https://opencode.ai/docs/skills/">OpenCode skills guide</a> for current platform instructions.</p>
        <p>Installing the website shortcut and adding a skill pack to a coding assistant are separate actions.</p>
      </section>
      <nav className="agency-info-links" aria-label="Directory links">
        <Link href="/app">Open the directory</Link>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </main>
  );
}
