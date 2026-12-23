"use client";

import { useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plane,
  Ship,
} from "lucide-react";
import { Button } from "@tradeflux/ui/components/button";
import { shipments } from "./demo";

export function ShipmentSummary() {
  const [index, setIndex] = useState(0);
  const current = shipments[index] ?? shipments[0];
  const Icon = current.mode === "Ocean" ? Ship : Plane;
  function move(step: number) {
    setIndex((i) => (i + step + shipments.length) % shipments.length);
  }
  return (
    <div className="flex items-center justify-between gap-1 px-3 py-4 min-[480px]:px-6">
      <div
        className="flex items-center gap-3"
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="hidden size-10 place-items-center rounded-lg bg-secondary text-link min-[480px]:grid">
          <Icon size={21} aria-hidden />
        </span>
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-navy min-[375px]:text-sm min-[540px]:text-[15px]">
            {current.origin}{" "}
            <ArrowRight
              aria-label="to"
              className="size-4 text-muted-foreground"
            />{" "}
            {current.destination}
          </p>
          <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            {current.order} <span aria-hidden>·</span>{" "}
            <span className="inline-flex items-center gap-1.5 font-medium text-teal-700 dark:text-teal">
              <span className="size-1.5 rounded-full bg-teal" />
              {current.status}
            </span>
          </p>
        </div>
      </div>
      <div className="flex">
        <Button
          size="icon"
          variant="ghost"
          className="size-11 text-muted-foreground"
          aria-label="Previous shipment"
          onClick={() => move(-1)}
        >
          <ChevronLeft className="size-5" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="size-11 text-muted-foreground"
          aria-label="Next shipment"
          onClick={() => move(1)}
        >
          <ChevronRight className="size-5" />
        </Button>
      </div>
    </div>
  );
}
