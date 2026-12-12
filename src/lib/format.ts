export function answerInputCh(problem: { a: number; b: number; op: '+' | '-' }): number {
  const answerDigits =
    problem.op === '+'
      ? String(problem.a + problem.b).length
      : String(problem.a).length
  // +6 covers TextInput px-3/border and vertical op+gap; floor 10 ≈ prior list/focus feel
  return Math.max(
    10,
    Math.max(answerDigits, String(problem.a).length, String(problem.b).length) + 6,
  )
}

export function formatElapsed(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (hours >= 1) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
