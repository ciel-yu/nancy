import { Button as UiButton } from '@ui-sdk/react/button'
import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<typeof UiButton> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

const variantClass: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[var(--accent)] text-[var(--accent-fg)] hover:brightness-110 disabled:opacity-50',
  secondary:
    'border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--bg)] disabled:opacity-50',
  ghost: 'text-[var(--fg)] hover:bg-[var(--bg)] disabled:opacity-50',
}

export function Button({
  className = '',
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <UiButton
      type={type}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-base font-medium transition-[filter,background-color] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${variantClass[variant]} ${className}`}
      {...props}
    />
  )
}
