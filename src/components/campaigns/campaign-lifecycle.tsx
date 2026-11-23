import { Check, CircleX } from "lucide-react";
import { CampaignStatus, statusLabels, type CampaignSummary } from "./types";

const lifecycle = [
  "NHAP",
  "CHO_XAC_NHAN_DL",
  "CHO_DUYET",
  "DA_DUYET",
  "DANG_MO",
  "DA_DONG",
  "DA_TONG_HOP",
  "DA_CONG_BO",
  "LUU_TRU",
] as const;

export function CampaignLifecycle({
  status,
}: {
  status: CampaignSummary["status"];
}) {
  const current = lifecycle.findIndex((step) => step === status);

  return (
    <section
      aria-labelledby="campaign-lifecycle-title"
      className="@container min-w-0 rounded-app-card border border-app-line bg-app-surface p-4 shadow-app-card sm:p-5"
    >
      <h2 id="campaign-lifecycle-title" className="font-bold text-app-ink">
        Vòng đời đợt khảo sát
      </h2>
      {status === "HUY" ? (
        <div className="mt-4 flex items-center gap-2 text-app-danger">
          <CircleX aria-hidden="true" className="size-5 shrink-0" />
          <CampaignStatus status={status} />
        </div>
      ) : (
        <ol
          role="list"
          className="mt-3 grid grid-cols-2 gap-2 @md:grid-cols-3 @4xl:grid-cols-9"
        >
          {lifecycle.map((step, index) => {
            const active = index === current;
            const previous = index < current;
            const dataStep = step === "CHO_XAC_NHAN_DL";
            const style = active
              ? dataStep
                ? "border-app-amber-600 bg-app-amber-soft text-app-amber"
                : "border-app-primary bg-app-primary-50 text-app-primary"
              : "border-app-line bg-app-subtle text-app-muted";
            return (
              <li
                aria-current={active ? "step" : undefined}
                key={step}
                className={`ui-wrap flex min-w-0 flex-col items-start gap-1 rounded-app-control border p-2 text-xs leading-5 ${style}`}
              >
                <span
                  aria-hidden="true"
                  className="grid size-6 place-items-center rounded-full border border-current font-semibold tabular-nums"
                >
                  {previous ? <Check className="size-3.5" /> : index + 1}
                </span>
                {previous && <span className="sr-only">Bước trước · </span>}
                <span className={active || dataStep ? "font-bold" : undefined}>
                  {statusLabels[step]}
                </span>
                {active && <span className="font-semibold">Hiện tại</span>}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
