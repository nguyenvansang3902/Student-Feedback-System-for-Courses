import { AppShell } from "@/components/app-shell/app-shell";
import { StudentSurveyList } from "@/components/student-surveys/survey-list";
import { requireStudentSurveyPageActor } from "@/components/student-surveys/page-guard";
export default async function StudentSurveysPage() {
  const actor = await requireStudentSurveyPageActor();
  return (
    <AppShell actor={actor}>
      <StudentSurveyList userId={actor.userId} />
    </AppShell>
  );
}
