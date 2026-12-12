import {
  Radio as UiRadio,
  RadioGroup as UiRadioGroup,
  RadioIndicator,
} from '@ui-sdk/react/radio'
import type { ComponentProps, ReactNode } from 'react'

type RadioGroupProps = ComponentProps<typeof UiRadioGroup> & {
  children: ReactNode
}

export function RadioGroup({ className = '', children, ...props }: RadioGroupProps) {
  return (
    <UiRadioGroup className={`flex flex-col gap-2 ${className}`} {...props}>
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
    <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-1 py-1 text-base text-[var(--fg)] has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:opacity-50">
      <UiRadio
        value={value}
        disabled={disabled}
        className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] data-checked:border-[var(--accent)] data-checked:bg-[var(--accent)] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        <RadioIndicator className="size-2 rounded-full bg-[var(--accent-fg)]" />
      </UiRadio>
      <span>{children}</span>
    </label>
  )
}
