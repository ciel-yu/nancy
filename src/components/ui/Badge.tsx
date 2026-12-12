type BadgeProps = {
  tone: 'success' | 'error'
  children: string
}

export function Badge({ tone, children }: BadgeProps) {
  const toneClass =
    tone === 'success'
      ? 'bg-[color-mix(in_srgb,var(--success)_15%,white)] text-[var(--success)]'
      : 'bg-[color-mix(in_srgb,var(--error)_15%,white)] text-[var(--error)]'

  return (
    <span
      role="status"
      className={`inline-flex min-h-8 items-center rounded-md px-2 py-1 text-sm font-medium ${toneClass}`}
    >
      {children}
    </span>
  )
}
