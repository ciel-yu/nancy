type BadgeProps = {
  tone: 'success' | 'error'
  children: string
}

export function Badge({ tone, children }: BadgeProps) {
  const toneClass =
    tone === 'success'
      ? 'bg-success-container text-success'
      : 'bg-error-container text-error'

  return (
    <span
      role="status"
      className={`inline-flex min-h-8 items-center rounded-md px-2 py-1 text-sm font-medium ${toneClass}`}
    >
      {children}
    </span>
  )
}
