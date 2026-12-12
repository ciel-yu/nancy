import type { DrillConfig, Problem } from '@/lib/types'
import { Button } from '@/components/ui/Button'
import { FocusProblem } from '@/components/FocusProblem'
import { ProblemList } from '@/components/ProblemList'

type PracticeViewProps = {
  config: DrillConfig
  problems: Problem[]
  answers: Record<string, string>
  focusIndex: number
  filledCount: number
  elapsedLabel: string
  onAnswer: (id: string, value: string) => void
  onFocusIndex: (index: number) => void
  onSubmit: () => void
}

export function PracticeView({
  config,
  problems,
  answers,
  focusIndex,
  filledCount,
  elapsedLabel,
  onAnswer,
  onFocusIndex,
  onSubmit,
}: PracticeViewProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg)]/95 px-1 py-3 backdrop-blur">
        <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
          <span>
            已用时 <span className="font-mono text-[var(--fg)]">{elapsedLabel}</span>
          </span>
          <span>
            已填/总题{' '}
            <span className="font-mono text-[var(--fg)]">
              {filledCount}/{problems.length}
            </span>
          </span>
        </div>
        <Button onClick={onSubmit}>交卷</Button>
      </header>

      {config.answerMode === 'list' ? (
        <ProblemList
          problems={problems}
          answers={answers}
          formMode={config.formMode}
          onAnswer={onAnswer}
        />
      ) : (
        <FocusProblem
          problems={problems}
          focusIndex={focusIndex}
          answers={answers}
          formMode={config.formMode}
          onAnswer={onAnswer}
          onFocusIndex={onFocusIndex}
          onSubmit={onSubmit}
        />
      )}
    </div>
  )
}
