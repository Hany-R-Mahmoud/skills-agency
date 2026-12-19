import Link from "next/link";

export default function NotFound() {
  return (
    <main className="agency-info">
      <p className="label-sm">Skills Agency / 404</p>
      <h1>Page not found</h1>
      <p>That address does not match a public page. Go back to the floor to find a department or specialist.</p>
      <nav className="agency-info-links" aria-label="Recovery links">
        <Link href="/app">Return to the floor</Link>
        <Link href="/">Home</Link>
      </nav>
    </main>
  );
}
