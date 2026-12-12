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

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold text-[var(--fg)]">练习结果</h1>
        <p className="text-[var(--muted)]">
          正确 {correctCount}/{total} · 正确率 {rate.toFixed(1)}% · 总用时 {elapsedLabel}
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        <Button onClick={onRetry}>再练一套（相同设置）</Button>
        <Button variant="secondary" onClick={onRestart}>
          返回设置
        </Button>
      </div>

      <ol className="flex flex-col gap-3">
        {graded.map((item, index) => (
          <li
            key={item.id}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <span className="text-sm text-[var(--muted)]">第 {index + 1} 题</span>
              <Badge tone={item.correct ? 'success' : 'error'}>
                {item.correct ? '对' : '错'}
              </Badge>
            </div>
            <div className="font-mono text-lg tabular-nums">
              {item.a} {item.op} {item.b} = {item.answer}
            </div>
            {!item.correct && (
              <div className="mt-2 flex flex-col gap-1 text-sm text-[var(--muted)]">
                <span>
                  你的答案：
                  {item.userAnswer === null ? '未作答' : item.userAnswer}
                </span>
                <span>正确答案：{item.answer}</span>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
