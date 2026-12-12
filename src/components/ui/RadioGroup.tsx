import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator,
} from '@ui-sdk/react/radio'
import type { ComponentProps, ReactNode } from 'react'

type RadioGroupProps = ComponentProps<typeof UiRadioGroup> & {
  children: ReactNode
  orientation?: 'vertical' | 'horizontal'
}

export function RadioGroup({
  className = '',
  orientation = 'vertical',
  children,
  ...props
}: RadioGroupProps) {
  const layout =
    orientation === 'horizontal'
      ? 'flex flex-row flex-wrap gap-2'
      : 'flex flex-col gap-2'

  return (
    <UiRadioGroup className={`${layout} ${className}`} {...props}>
      {children}
    </UiRadioGroup>
  )
}

type RadioProps = {
  value: string
  children: ReactNode
  disabled?: boolean
}

export function Radio({ value, children, disabled }: RadioProps) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground transition-[background-color,border-color] duration-[120ms] hover:bg-background has-[[data-checked]]:border-primary has-[[data-checked]]:bg-background has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:opacity-50">
      <UiRadio
        value={value}
        disabled={disabled}
        className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-border bg-surface data-checked:border-primary data-checked:bg-primary focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <RadioIndicator className="size-2 rounded-full bg-on-primary" />
      </UiRadio>
      <span>{children}</span>
    </label>
  )
}
