import type {SopFlow} from "@/data/types";

import {TriangleExclamation} from "@gravity-ui/icons";

export function SopStepper({flow}: {flow: SopFlow}) {
  return (
    <ol className="relative">
      {flow.steps.map((step, i) => {
        const isLast = i === flow.steps.length - 1;

        return (
          <li key={i} className="relative flex gap-4 pb-7 last:pb-0">
            {!isLast ? (
              <span
                aria-hidden="true"
                className="bg-separator/70 absolute top-9 bottom-0 left-[15px] w-px"
              />
            ) : null}
            <span className="bg-accent/12 text-accent z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold tabular-nums">
              {i + 1}
            </span>
            <div className="flex-1 pt-0.5">
              <h3 className="text-foreground font-medium">{step.title}</h3>
              <p className="text-muted mt-1 text-sm leading-relaxed">{step.description}</p>

              {step.tips && step.tips.length > 0 ? (
                <ul className="mt-2 flex flex-col gap-1">
                  {step.tips.map((tip, ti) => (
                    <li key={ti} className="text-muted flex gap-2 text-sm">
                      <span className="bg-accent/50 mt-2 size-1 shrink-0 rounded-full" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {step.warning ? (
                <div className="border-warning/30 bg-warning/5 mt-3 flex gap-2 rounded-xl border px-3 py-2">
                  <TriangleExclamation className="text-warning mt-0.5 size-4 shrink-0" />
                  <span className="text-foreground/80 text-sm leading-relaxed">{step.warning}</span>
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
