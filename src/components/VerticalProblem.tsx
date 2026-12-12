import type { Problem } from '@/lib/types'
import { TextInput } from '@/components/ui/TextInput'

type VerticalProblemProps = {
  problem: Problem
  value: string
  onChange: (value: string) => void
  inputRef?: (el: HTMLInputElement | null) => void
  autoFocus?: boolean
  onEnter?: () => void
  id?: string
}

export function VerticalProblem({
  problem,
  value,
  onChange,
  inputRef,
  autoFocus,
  onEnter,
  id,
}: VerticalProblemProps) {
  return (
    <div className="inline-flex flex-col items-end gap-1 font-mono text-xl tabular-nums">
      <div className="px-2">{problem.a}</div>
      <div className="flex w-full items-center justify-between gap-4 border-b border-[var(--fg)] px-2 pb-1">
        <span aria-hidden="true">{problem.op}</span>
        <span>{problem.b}</span>
      </div>
      <TextInput
        id={id}
        ref={inputRef}
        value={value}
        onValueChange={onChange}
        autoFocus={autoFocus}
        aria-label={`答案 ${problem.a} ${problem.op} ${problem.b}`}
        className="mt-1 w-28 text-right font-mono"
        enterKeyHint="next"
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault()
            onEnter?.()
          }
        }}
      />
    </div>
  )
}
