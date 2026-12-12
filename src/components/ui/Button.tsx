import { Button as UiButton } from '@ui-sdk/react/button'
import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<typeof UiButton> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

const variantClass: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-primary text-on-primary hover:brightness-110 disabled:opacity-50',
  secondary:
    'border border-border bg-surface text-foreground hover:bg-background disabled:opacity-50',
  ghost: 'text-foreground hover:bg-background disabled:opacity-50',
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
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-base font-medium transition-[filter,background-color] duration-[120ms] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${variantClass[variant]} ${className}`}

      {...props}
    />
  )
}
