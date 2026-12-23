"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button, buttonVariants } from "@tradeflux/ui/components/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@tradeflux/ui/components/sheet";
import { navigation } from "@/config/site";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-11 lg:hidden"
            aria-label="Open navigation"
          />
        }
      >
        <Menu className="size-6" aria-hidden />
      </SheetTrigger>
      <SheetContent className="overflow-y-auto p-5">
        <SheetTitle>TradeFlux</SheetTitle>
        <nav aria-label="Mobile" className="grid gap-2 text-base">
          {navigation.map(({ href, label }) => (
            <a
              key={href}
              className="flex min-h-12 items-center hover:text-primary"
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="#preview"
            className={buttonVariants({ className: "h-11" })}
            onClick={() => setOpen(false)}
          >
            Explore platform
          </a>
          <a href="/login" className="flex min-h-12 items-center">
            Login
          </a>
          <a href="/signup" className="flex min-h-12 items-center">
            Sign Up
          </a>
          <a href="/signup" className={buttonVariants({ className: "h-11" })}>
            Get Started
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
