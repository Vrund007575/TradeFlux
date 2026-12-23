import { useEffect, useEffectEvent, useRef } from "react";
import { useRouter } from "next/navigation";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { useDemo } from "./demo-state";

// Preserve incomplete drafts on Back, including browser navigation, without
// updating the entire preview tree on each keystroke.
export function useStep<T extends FieldValues>(
  form: UseFormReturn<T>,
  save: (values: T) => void,
  next: string,
) {
  const { draft, update } = useDemo();
  const saved = useRef(false);
  const router = useRouter();
  const { subscribe } = form;
  const preserve = useEffectEvent(save);
  useEffect(() => {
    saved.current = false;
    let changed: T | undefined;
    const unsubscribe = subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        changed = values;
      },
    });
    return () => {
      unsubscribe();
      if (changed && !saved.current) preserve(changed);
    };
  }, [subscribe]);
  const reviewing = Boolean(draft.editing);
  return {
    reviewing,
    submit: (event: React.FormEvent<HTMLFormElement>) =>
      form.handleSubmit((values) => {
        saved.current = true;
        save(values);
        update({ editing: false });
        router.push(reviewing ? "/onboarding/review" : next);
      })(event),
  };
}
