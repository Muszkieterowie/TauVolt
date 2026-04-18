"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page-shell">
      <div className="empty-state">
        <h2>Something went wrong</h2>
        <p>{error.message || "The route failed to load."}</p>
        <button className="button button--primary" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
