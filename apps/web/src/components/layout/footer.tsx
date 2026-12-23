import { Container } from "@tradeflux/ui/components/container";
import { Brand } from "@/components/shared/brand";
import { navigation } from "@/config/site";
export function Footer() {
  return (
    <footer className="border-t bg-card">
      <Container className="flex flex-col items-center justify-between gap-3 py-7 sm:flex-row">
        <Brand />
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-5 text-sm text-muted-foreground sm:gap-8"
        >
          {navigation.map(({ href, label }) => (
            <a className="py-3 hover:text-link" href={href} key={href}>
              {label}
            </a>
          ))}
          <a
            href="/signup"
            className="py-3 font-semibold text-link hover:underline"
          >
            Sign Up
          </a>
        </nav>
      </Container>
    </footer>
  );
}
