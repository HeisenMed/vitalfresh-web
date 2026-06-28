import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={`mb-9 flex flex-col gap-4 sm:flex-row sm:items-end ${
        centered ? "sm:flex-col sm:items-center text-center" : "sm:justify-between"
      }`}
    >
      <Reveal className={centered ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-vf-green">
          <span className="h-px w-6 bg-vf-lime" />
          {eyebrow}
        </p>
        <h2 className="text-3xl text-vf-dark sm:text-4xl">{title}</h2>
        {description && (
          <p className="mt-3 text-vf-dark/70">{description}</p>
        )}
      </Reveal>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
