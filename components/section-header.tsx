interface SectionHeaderProps {
  title: string
  subtitle?: string
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-4 mb-2">
        <div className="w-2 h-2 bg-primary rounded-full neural-pulse" />
        <h2 className="text-2xl font-bold text-primary font-mono">
          {"<"}
          {title.toLowerCase().replace(" ", "_")}
          {"/>"}
        </h2>
      </div>
      {subtitle && (
        <p className="text-muted-foreground ml-6 font-mono text-sm">
          {"// "}
          {subtitle}
        </p>
      )}
    </div>
  )
}
