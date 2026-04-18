import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <div className="empty-state">
        <h2>Page not found</h2>
        <p>The requested TauVolt route does not exist or the asset slug could not be resolved.</p>
        <Link href="/assets" className="button button--primary">
          Return to assets
        </Link>
      </div>
    </main>
  );
}
