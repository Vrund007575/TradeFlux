import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@tradeflux/ui/components/button";
import { Container } from "@tradeflux/ui/components/container";
import { navigation } from "@/config/site";
import { Brand } from "@/components/shared/brand";
import { MobileNavigation } from "./mobile-navigation";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="border-b bg-card">
      <Container className="flex h-17 items-center justify-between md:h-20">
        <Brand />
        <nav
          aria-label="Primary"
          className="hidden gap-8 text-[15px] font-medium lg:flex lg:gap-8"
        >
          {navigation.map(({ href, label }) => (
            <a
              className="py-3 text-secondary-foreground hover:text-link"
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-4">
          <ThemeToggle />
          <a
            href="/login"
            className="hidden py-3 text-sm font-semibold hover:text-link md:block"
          >
            Login
          </a>
          <a
            href="/signup"
            className={buttonVariants({
              className: "h-11 rounded-lg px-4 font-semibold max-lg:hidden",
            })}
          >
            Get Started
          </a>
          <a
            href="#preview"
            className={buttonVariants({
              variant: "outline",
              className:
                "h-11 gap-2 rounded-lg px-4 font-semibold max-lg:hidden",
            })}
          >
            Explore platform <ArrowUpRight aria-hidden className="size-4.5" />
          </a>
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
