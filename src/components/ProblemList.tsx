import { useRef } from 'react'
import type { FormMode, Problem } from '@/lib/types'
import { answerInputCh } from '@/lib/format'
import { TextInput } from '@/components/ui/TextInput'
import { VerticalProblem } from '@/components/VerticalProblem'

type ProblemListProps = {
  problems: Problem[]
  answers: Record<string, string>
  formMode: FormMode
  onAnswer: (id: string, value: string) => void
}

export function ProblemList({ problems, answers, formMode, onAnswer }: ProblemListProps) {
  const listRef = useRef<HTMLOListElement | null>(null)

  const focusNextInput = (current: HTMLInputElement) => {
    const inputs = listRef.current?.querySelectorAll<HTMLInputElement>('input:not([disabled])')
    if (!inputs || inputs.length === 0) return
    const index = Array.prototype.indexOf.call(inputs, current)
    if (index < 0 || index >= inputs.length - 1) return
    inputs[index + 1]?.focus()
  }

  return (
    <ol ref={listRef} className="flex flex-col gap-3">
      {problems.map((problem, index) => {
        const value = answers[problem.id] ?? ''
        return (
          <li
            key={problem.id}
            className="rounded-md border border-border bg-surface p-4 transition-[border-color] duration-[120ms] focus-within:border-primary"
          >
            <div className="mb-3 text-sm text-muted">第 {index + 1} 题</div>

            {formMode === 'vertical' ? (
              <VerticalProblem
                problem={problem}
                value={value}
                onChange={(next) => onAnswer(problem.id, next)}
                onEnter={(input) => focusNextInput(input)}
              />
            ) : (
              <div className="flex flex-wrap items-center gap-3 font-mono text-mono tabular-nums">
                <span>
                  {problem.a} {problem.op} {problem.b} =
                </span>
                <TextInput
                  value={value}
                  onValueChange={(next) => onAnswer(problem.id, next)}
                  aria-label={`第 ${index + 1} 题答案`}
                  className="font-mono text-mono"
                  style={{ width: `${answerInputCh(problem)}ch` }}
                  enterKeyHint="next"
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
                    event.preventDefault()
                    focusNextInput(event.currentTarget)
                  }}
                />
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
