"use client";

import { Printer } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { formatVietnameseDateTime } from "./date-time";
import { secondaryStyle } from "../admin/ui";
import { useClientReady } from "../auth/use-client-ready";

export function PrintReport({
  title,
  scope,
  children,
}: {
  title: string;
  scope: string;
  children: ReactNode;
}) {
  const ready = useClientReady();
  const time = useRef<HTMLTimeElement>(null);
  useEffect(() => {
    function stamp() {
      if (!time.current) return;
      const date = new Date().toISOString();
      time.current.dateTime = date;
      time.current.textContent = formatVietnameseDateTime(date);
    }
    window.addEventListener("beforeprint", stamp);
    return () => window.removeEventListener("beforeprint", stamp);
  }, []);

  return (
    <div data-report-print>
      <div className="hidden" data-report-print-header>
        <p className="text-2xl font-bold">{title}</p>
        <p className="ui-wrap">{scope}</p>
        <p>
          Ngày xuất · <time ref={time} />
        </p>
      </div>
      <button
        type="button"
        className={`${secondaryStyle} mt-5`}
        disabled={!ready}
        onClick={() => window.print()}
      >
        <Printer aria-hidden="true" className="size-4" />
        In báo cáo
      </button>
      {children}
    </div>
  );
}
