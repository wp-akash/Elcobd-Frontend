type SectionHeaderProps = {
  /** Small label above the title. */
  eyebrow?: string;
  title: string;
  description?: string;
  /** Link shown on the right on wide screens. */
  action?: React.ReactNode;
  inverted?: boolean;
};

export default function SectionHeader({ eyebrow, title, description, action, inverted = false }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
      <div className="max-w-2xl">
        {eyebrow && <p className={`mb-3 label ${inverted ? "text-steel-light" : "text-steel"}`}>{eyebrow}</p>}
        <h2 className="text-3xl leading-tight font-bold lg:text-4xl">{title}</h2>
        {description && (
          <p className={`mt-4 text-lg leading-relaxed ${inverted ? "text-white/75" : "text-muted"}`}>{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
