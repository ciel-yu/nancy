import type { GradedItem } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

type ResultsViewProps = {
  graded: GradedItem[]
  elapsedLabel: string
  onRetry: () => void
  onRestart: () => void
}

export function ResultsView({ graded, elapsedLabel, onRetry, onRestart }: ResultsViewProps) {
  const correctCount = graded.filter((item) => item.correct).length
  const total = graded.length
  const rate = total === 0 ? 0 : (correctCount / total) * 100
  const wrongCount = total - correctCount

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <header className="flex flex-col gap-4 rounded-md border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-display font-semibold text-foreground">
            练习结果
          </h1>
          <p className="text-muted">本套已批改，可再练一套或返回调整设置。</p>
        </div>

        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-md border border-border bg-background p-3">
            <dt className="text-sm text-muted">正确</dt>
            <dd className="mt-1 font-mono text-xl font-medium tabular-nums text-foreground">
              {correctCount}/{total}
            </dd>
          </div>
          <div className="rounded-md border border-border bg-background p-3">
            <dt className="text-sm text-muted">正确率</dt>
            <dd className="mt-1 font-mono text-xl font-medium tabular-nums text-foreground">
              {rate.toFixed(1)}%
            </dd>
          </div>
          <div className="rounded-md border border-border bg-background p-3">
            <dt className="text-sm text-muted">错题</dt>
            <dd className="mt-1 font-mono text-xl font-medium tabular-nums text-foreground">
              {wrongCount}
            </dd>
          </div>
          <div className="rounded-md border border-border bg-background p-3">
            <dt className="text-sm text-muted">总用时</dt>
            <dd className="mt-1 font-mono text-xl font-medium tabular-nums text-foreground">
              {elapsedLabel}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          <Button onClick={onRetry}>再练一套（相同设置）</Button>
          <Button variant="secondary" onClick={onRestart}>
            返回设置
          </Button>
        </div>
      </header>

      <ol className="flex flex-col gap-3">
        {graded.map((item, index) => (
          <li
            key={item.id}
            className={`rounded-md border p-4 ${
              item.correct
                ? 'border-border bg-surface'
                : 'border-error/30 bg-error-container/40'
            }`}
          >
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <span className="text-sm text-muted">第 {index + 1} 题</span>
              <Badge tone={item.correct ? 'success' : 'error'}>
                {item.correct ? '对' : '错'}
              </Badge>
            </div>
            <div className="font-mono text-lg tabular-nums">
              {item.a} {item.op} {item.b}
            </div>
            {!item.correct && (
              <div className="mt-2 flex flex-col gap-1 text-sm text-muted">
                <span>
                  你的答案：
                  {item.userAnswer === null ? '未作答' : item.userAnswer}
                </span>
                {item.userAnswer !== null && (
                  <span>正确答案：{item.answer}</span>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
