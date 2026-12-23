import { FileText, Package, Ship, LayoutDashboard } from "lucide-react";
import { Card } from "@tradeflux/ui/components/card";
import { TradeMap } from "./trade-map";
import { ShipmentSummary } from "./shipment-summary";

const metrics = [
  {
    label: "Active orders",
    value: "128",
    icon: Package,
    color: "text-link bg-secondary",
  },
  {
    label: "In transit",
    value: "36",
    icon: Ship,
    color: "text-teal-700 bg-teal/10 dark:text-teal",
  },
  {
    label: "Invoice value",
    value: "$86.4K",
    icon: FileText,
    color: "text-violet-600 bg-violet-500/10 dark:text-violet-300",
  },
];

export function Overview() {
  return (
    <section
      aria-labelledby="overview"
      id="preview"
      tabIndex={-1}
      className="min-w-0 w-full max-w-[620px] scroll-mt-16 rounded-xl"
    >
      <Card className="gap-0 border py-0 shadow-[0_24px_65px_-20px_rgba(32,74,148,.28),0_4px_14px_rgba(32,74,148,.05)] ring-0">
        <div className="flex items-center justify-between border-b px-3 py-4 min-[480px]:px-6 min-[480px]:py-5">
          <h2
            id="overview"
            className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-navy min-[480px]:text-lg"
          >
            <LayoutDashboard aria-hidden className="size-5 text-link" />
            Trade overview
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-slate-400" />
            Demo data
          </span>
        </div>
        <dl className="grid grid-cols-3 divide-x py-5 min-[540px]:py-6">
          {metrics.map(({ icon: Icon, label, value, color }) => (
            <div
              key={label}
              className="relative flex flex-col items-center gap-1 min-[540px]:items-start min-[540px]:pl-[34%] lg:max-xl:pl-[35%]"
            >
              <dt className="flex flex-col items-center gap-2 text-[11px] font-medium text-muted-foreground min-[375px]:text-xs min-[540px]:text-[13px]">
                <span
                  className={`grid size-8 place-items-center rounded-lg min-[540px]:absolute min-[540px]:top-1 min-[540px]:left-[10%] min-[540px]:size-9 lg:max-xl:left-[6%] ${color}`}
                >
                  <Icon size={20} aria-hidden />
                </span>
                {label}
              </dt>
              <dd className="text-lg font-semibold tracking-tight text-navy min-[375px]:text-xl min-[540px]:text-[26px]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="border-y">
          <TradeMap />
        </div>
        <ShipmentSummary />
      </Card>
    </section>
  );
}
