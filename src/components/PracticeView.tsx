import type { DrillConfig, Problem } from '@/lib/types'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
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
  onAbort: () => void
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
  onAbort,
}: PracticeViewProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <header className="sticky top-0 z-10 -mx-1 flex flex-col gap-3 rounded-b-md border-b border-border bg-background/95 px-1 py-3 backdrop-blur supports-backdrop-filter:bg-background/85">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <span>
              已用时{' '}
              <span className="font-mono font-medium text-foreground">{elapsedLabel}</span>
            </span>
            <span>
              已填/总题{' '}
              <span className="font-mono font-medium text-foreground">
                {filledCount}/{problems.length}
              </span>
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={onAbort}>
              终止
            </Button>
            <Button onClick={onSubmit}>交卷</Button>
          </div>
        </div>
        <ProgressBar
          value={filledCount}
          max={problems.length}
          label="答题进度"
        />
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
