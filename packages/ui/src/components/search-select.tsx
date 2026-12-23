"use client";
import { Combobox } from "@base-ui/react/combobox";
import { Check, ChevronDown, X } from "lucide-react";
import type { Ref } from "react";

type Props = {
  id: string;
  label: string;
  items: string[];
  error?: string;
  inputRef: Ref<HTMLInputElement>;
} & (
  | { multiple?: false; value: string; onChange: (value: string) => void }
  | { multiple: true; value: string[]; onChange: (value: string[]) => void }
);

export function SearchSelect(props: Props) {
  const { items, label, id, error, inputRef } = props;
  const { startsWith } = Combobox.useFilter({ sensitivity: "base" });
  const controls = (
    <>
      <div className="relative">
        <Combobox.Input
          id={id}
          ref={inputRef}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? id + "-error" : undefined}
          placeholder="Search countries…"
          className="form-control pr-12!"
        />
        <Combobox.Trigger
          aria-label={"Show options for " + label}
          className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg text-muted-foreground"
        >
          <ChevronDown size={18} aria-hidden />
        </Combobox.Trigger>
      </div>
      <Combobox.Portal>
        <Combobox.Positioner
          sideOffset={5}
          className="z-50 w-(--anchor-width) max-w-[calc(100vw-2rem)]"
        >
          <Combobox.Popup className="overflow-hidden rounded-lg border bg-popover text-sm text-popover-foreground shadow-lg">
            <Combobox.Empty className="p-3 empty:hidden">
              No matching countries
            </Combobox.Empty>
            <Combobox.List className="max-h-[min(16rem,var(--available-height))] overflow-y-auto overscroll-contain">
              {(item: string) => (
                <Combobox.Item
                  value={item}
                  key={item}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-2 px-3 py-2 data-highlighted:bg-secondary data-highlighted:text-link"
                >
                  {item}
                  <Combobox.ItemIndicator>
                    <Check size={16} aria-hidden />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </>
  );
  if (props.multiple)
    return (
      <Combobox.Root
        multiple
        items={items}
        filter={startsWith}
        value={props.value}
        onValueChange={props.onChange}
        autoHighlight
      >
        {controls}
        {props.value.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-2">
            {props.value.map((item) => (
              <li className="min-w-0" key={item}>
                <button
                  type="button"
                  aria-label={"Remove " + item + " from " + label}
                  onClick={() =>
                    props.onChange(
                      props.value.filter((value) => value !== item),
                    )
                  }
                  className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-md bg-secondary px-3 text-left text-sm text-link"
                >
                  {item}
                  <X className="size-4 shrink-0" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Combobox.Root>
    );
  return (
    <Combobox.Root
      items={items}
      filter={startsWith}
      value={props.value || null}
      onValueChange={(value) => props.onChange(value ?? "")}
      autoHighlight
    >
      {controls}
    </Combobox.Root>
  );
}
