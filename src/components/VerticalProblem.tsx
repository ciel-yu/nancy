import type { Problem } from '@/lib/types'
import { answerInputCh } from '@/lib/format'
import { TextInput } from '@/components/ui/TextInput'

type VerticalProblemProps = {
  problem: Problem
  value: string
  onChange: (value: string) => void
  inputRef?: (el: HTMLInputElement | null) => void
  autoFocus?: boolean
  onEnter?: (input: HTMLInputElement) => void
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
  const widthCh = answerInputCh(problem)
  const widthStyle = { width: `${widthCh}ch`, minWidth: `${widthCh}ch` }
  return (
    <div
      className="inline-flex flex-col items-end gap-1 font-mono text-mono tabular-nums"
      style={{ minWidth: `${widthCh}ch` }}
    >
      <div className="px-2 tracking-wide">{problem.a}</div>
      <div className="flex w-full items-center justify-between gap-4 border-b-2 border-foreground px-2 pb-1">
        <span aria-hidden="true">{problem.op}</span>
        <span className="tracking-wide">{problem.b}</span>
      </div>
      <TextInput
        id={id}
        ref={inputRef}
        value={value}
        onValueChange={onChange}
        autoFocus={autoFocus}
        aria-label={`答案 ${problem.a} ${problem.op} ${problem.b}`}
        className="mt-1 text-right font-mono text-mono"
        style={widthStyle}
        enterKeyHint="next"
        onKeyDown={(event) => {
          if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
          event.preventDefault()
          onEnter?.(event.currentTarget)
        }}
      />
    </div>
  )
}
