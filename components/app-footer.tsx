import { ThemeToggle } from "./theme-toggle";

export function AppFooter({ align = "center" }: { align?: "center" | "end" }) {
  return (
    <footer className={`app-footer app-footer--${align}`} role="contentinfo">
      <span className="app-footer__label">Appearance</span>
      <ThemeToggle />
    </footer>
  );
}
