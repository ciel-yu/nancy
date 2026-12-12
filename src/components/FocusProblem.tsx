import { useEffect, useRef } from 'react'
import type { FormMode, Problem } from '@/lib/types'
import { answerInputCh } from '@/lib/format'
import { Button } from '@/components/ui/Button'
import { TextInput } from '@/components/ui/TextInput'
import { VerticalProblem } from '@/components/VerticalProblem'

type FocusProblemProps = {
  problems: Problem[]
  focusIndex: number
  answers: Record<string, string>
  formMode: FormMode
  onAnswer: (id: string, value: string) => void
  onFocusIndex: (index: number) => void
  onSubmit: () => void
}

export function FocusProblem({
  problems,
  focusIndex,
  answers,
  formMode,
  onAnswer,
  onFocusIndex,
  onSubmit,
}: FocusProblemProps) {
  const problem = problems[focusIndex]
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [focusIndex])

  if (!problem) return null

  const value = answers[problem.id] ?? ''
  const isLast = focusIndex >= problems.length - 1

  const goNext = () => {
    if (isLast) {
      onSubmit()
      return
    }
    onFocusIndex(focusIndex + 1)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="text-sm text-muted">
        第{' '}
        <span className="font-mono font-medium text-foreground">
          {focusIndex + 1}
        </span>{' '}
        / {problems.length} 题
      </div>

      <div className="flex min-h-40 items-center justify-center rounded-md border border-border bg-surface p-6 sm:p-8">
        {formMode === 'vertical' ? (
          <VerticalProblem
            problem={problem}
            value={value}
            onChange={(next) => onAnswer(problem.id, next)}
            inputRef={(el) => {
              inputRef.current = el
            }}
            autoFocus
            onEnter={() => goNext()}
          />
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-2xl tabular-nums sm:text-3xl">
            <span>
              {problem.a} {problem.op} {problem.b} =
            </span>
            <TextInput
              ref={(el) => {
                inputRef.current = el
              }}
              value={value}
              onValueChange={(next) => onAnswer(problem.id, next)}
              autoFocus
              aria-label={`第 ${focusIndex + 1} 题答案`}
              className="font-mono text-xl sm:text-2xl"
              style={{ width: `${answerInputCh(problem)}ch` }}
              enterKeyHint={isLast ? 'done' : 'next'}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
                event.preventDefault()
                goNext()
              }}
            />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button
          variant="secondary"
          disabled={focusIndex <= 0}
          onClick={() => onFocusIndex(focusIndex - 1)}
        >
          上一题
        </Button>
        <Button variant={isLast ? 'primary' : 'secondary'} onClick={goNext}>
          {isLast ? '交卷' : '下一题'}
        </Button>
      </div>
    </div>
  )
}
