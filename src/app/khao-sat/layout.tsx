import type { ReactNode } from "react";
import { requireStudentSurveyPageActor } from "@/components/student-surveys/page-guard";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Khảo sát của tôi",
  robots: { index: false, follow: false },
};
export default async function StudentSurveysLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireStudentSurveyPageActor();
  return children;
}
