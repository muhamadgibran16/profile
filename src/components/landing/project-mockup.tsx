import type { MockupVariant } from "@/constants/landing";
import { cn } from "@/lib/utils";

import { type Accent, ACCENTS } from "./accents";

const BAR = "bg-foreground/10 rounded-sm";
const CHART = [40, 65, 45, 80, 60, 90, 70];

// Ilustrasi UI abstrak sebagai placeholder screenshot proyek.
export function ProjectMockup({ variant, accent }: { variant: MockupVariant; accent: Accent }) {
  const { solid, soft } = ACCENTS[accent];

  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] items-end justify-center overflow-hidden px-6 pt-6",
        soft,
      )}
      aria-hidden="true"
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      {variant === "mobile" ? (
        <div className="relative flex items-end gap-4">
          {[0, 1].map((phone) => (
            <div
              key={phone}
              className={cn(
                "bg-surface border-line flex w-24 flex-col gap-1.5 rounded-t-2xl border border-b-0 p-2 pb-4 shadow-xl",
                phone === 1 && "mb-0 h-40",
                phone === 0 && "h-44",
              )}
            >
              <div className="bg-foreground/15 mx-auto mb-1 h-1 w-8 rounded-full" />
              <div className={cn("h-10 rounded-md", solid, "opacity-80")} />
              {[0, 1, 2].map((row) => (
                <div
                  key={row}
                  className="border-line flex items-center gap-1.5 rounded-md border p-1"
                >
                  <div className={cn("size-3 rounded-full", soft)} />
                  <div className={cn(BAR, "h-1.5 flex-1")} />
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface border-line relative flex h-full w-full flex-col rounded-t-lg border border-b-0 shadow-xl">
          <div className="border-line flex items-center gap-1 border-b px-2 py-1.5">
            <span className="size-1.5 rounded-full bg-red-400/70" />
            <span className="size-1.5 rounded-full bg-amber-400/70" />
            <span className="size-1.5 rounded-full bg-emerald-400/70" />
            <div className={cn(BAR, "ml-2 h-1.5 w-1/3")} />
          </div>
          <div className="flex flex-1 gap-2 p-2">
            {variant === "dashboard" && (
              <>
                <div className="border-line flex w-1/5 flex-col gap-1.5 border-r pr-2">
                  <div className={cn("h-1.5 rounded-sm", solid)} />
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className={cn(BAR, "h-1.5")} />
                  ))}
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <div className="grid grid-cols-3 gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="border-line rounded border p-1.5">
                        <div className={cn(BAR, "h-1 w-1/2")} />
                        <div
                          className={cn(
                            "mt-1 h-2 w-3/4 rounded-sm",
                            i === 0 ? solid : "bg-foreground/20",
                          )}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="border-line flex flex-1 items-end gap-1.5 rounded border p-1.5">
                    {CHART.map((height, i) => (
                      <div
                        key={i}
                        className={cn("flex-1 rounded-t-sm", solid)}
                        style={{ height: `${height}%`, opacity: 0.35 + (i % 3) * 0.25 }}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
            {variant === "pos" && (
              <>
                <div className="grid flex-1 grid-cols-3 gap-1.5">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="border-line flex flex-col gap-1 rounded border p-1">
                      <div className={cn("flex-1 rounded-sm", soft)} />
                      <div className={cn(BAR, "h-1 w-2/3")} />
                    </div>
                  ))}
                </div>
                <div className="border-line flex w-1/3 flex-col gap-1.5 rounded border p-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex justify-between gap-1">
                      <div className={cn(BAR, "h-1 w-1/2")} />
                      <div className={cn(BAR, "h-1 w-1/5")} />
                    </div>
                  ))}
                  <div className={cn("mt-auto h-3 rounded-sm", solid)} />
                </div>
              </>
            )}
            {variant === "website" && (
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className={cn("h-1.5 w-1/6 rounded-sm", solid)} />
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className={cn(BAR, "h-1 w-5")} />
                    ))}
                  </div>
                </div>
                <div className="flex flex-1 items-center gap-2">
                  <div className="flex flex-1 flex-col gap-1.5">
                    <div className="bg-foreground/25 h-2 w-4/5 rounded-sm" />
                    <div className="bg-foreground/25 h-2 w-3/5 rounded-sm" />
                    <div className={cn(BAR, "h-1 w-full")} />
                    <div className={cn(BAR, "h-1 w-4/5")} />
                    <div className={cn("mt-1 h-2.5 w-1/3 rounded-sm", solid)} />
                  </div>
                  <div className={cn("h-full w-2/5 rounded", soft)} />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="border-line h-5 rounded border" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
