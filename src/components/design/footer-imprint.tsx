import { AcademicOrnament } from "./academic-ornament";

export function FooterImprint({
  children,
  className,
}: {
  children: string;
  className: string;
}) {
  return (
    <div className={`footer-imprint ${className}`}>
      <AcademicOrnament motif="torch" />
      <span>{children}</span>
      <AcademicOrnament motif="flask" />
    </div>
  );
}
