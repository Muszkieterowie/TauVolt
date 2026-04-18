/** Decorative menu glyph for navigation toggle buttons (parent supplies aria-label). */
export function NavMenuIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width={22}
      height={22}
      viewBox="0 0 24 24"
      aria-hidden={true}
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M4 6.75h16v1.5H4v-1.5Zm0 5.25h16V12H4v-.75Zm0 5.25h16v1.5H4v-1.5Z"
      />
    </svg>
  );
}
