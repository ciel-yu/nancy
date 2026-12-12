import type { FormMode, Problem } from '@/lib/types'
import { TextInput } from '@/components/ui/TextInput'
import { VerticalProblem } from '@/components/VerticalProblem'

type ProblemListProps = {
  problems: Problem[]
  answers: Record<string, string>
  formMode: FormMode
  onAnswer: (id: string, value: string) => void
}

export function ProblemList({ problems, answers, formMode, onAnswer }: ProblemListProps) {
  return (
    <ol className="flex flex-col gap-4">
      {problems.map((problem, index) => {
        const value = answers[problem.id] ?? ''
        return (
          <li
            key={problem.id}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <div className="mb-2 text-sm text-[var(--muted)]">第 {index + 1} 题</div>
            {formMode === 'vertical' ? (
              <VerticalProblem
                problem={problem}
                value={value}
                onChange={(next) => onAnswer(problem.id, next)}
              />
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-xl tabular-nums">
                <span className="font-mono">
                  {problem.a} {problem.op} {problem.b} =
                </span>
                <TextInput
                  value={value}
                  onValueChange={(next) => onAnswer(problem.id, next)}
                  aria-label={`第 ${index + 1} 题答案`}
                  className="w-28 font-mono"
                  enterKeyHint="next"
                />
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
