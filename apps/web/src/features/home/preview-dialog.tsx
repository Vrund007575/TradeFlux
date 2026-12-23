"use client";
import { useRef } from "react";
import { PanelsTopLeft, X } from "lucide-react";
import { Button } from "@tradeflux/ui/components/button";
import { shipments } from "./demo";

export function PreviewDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button
        variant="outline"
        className="h-12 gap-2 rounded-lg border-input/50 bg-card px-4 font-semibold dark:bg-card"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <PanelsTopLeft className="size-4.5" aria-hidden />
        View Platform Preview
      </Button>
      <dialog
        className="m-auto max-h-[90dvh] w-[min(92vw,38rem)] rounded-xl border bg-card p-5 text-left text-foreground shadow-2xl backdrop:bg-slate-950/50 sm:p-7"
        aria-labelledby="orders-title"
        ref={dialog}
      >
        <div className="flex items-center justify-between">
          <h2
            id="orders-title"
            className="text-xl font-semibold tracking-tight"
          >
            Recent orders
          </h2>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close preview"
            className="size-11"
            onClick={() => dialog.current?.close()}
          >
            <X className="size-5" />
          </Button>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          Demo data · Invoice amounts in USD
        </p>
        <ul className="divide-y border-t">
          {shipments.map(
            ({ order, origin, destination, mode, status, invoice }) => (
              <li
                key={order}
                className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"
              >
                <div>
                  <p className="font-semibold">
                    {origin} to {destination}
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    {order} · {mode} freight
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-semibold">{invoice}</p>
                  <p className="mt-1 text-teal-700 dark:text-teal">{status}</p>
                </div>
              </li>
            ),
          )}
        </ul>
      </dialog>
    </>
  );
}
