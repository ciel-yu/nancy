import { Input } from '@ui-sdk/react/input'
import type { ComponentProps } from 'react'

type TextInputProps = ComponentProps<typeof Input>

export function TextInput({ className = '', inputMode = 'numeric', ...props }: TextInputProps) {
  return (
    <Input
      inputMode={inputMode}
      autoCorrect="off"
      autoCapitalize="none"
      spellCheck={false}
      className={`min-h-12 w-full rounded-md border border-border bg-surface px-3 py-2 text-base text-foreground focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
      {...props}
    />
  )
}
