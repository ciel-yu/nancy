import type { CarryMode, DrillConfig, GradedItem, OpMode, Problem } from './types'

const MIN = 100
const MAX = 999
const MAX_ATTEMPTS = 500

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pickOp(opMode: OpMode): '+' | '-' {
  if (opMode === 'add') return '+'
  if (opMode === 'sub') return '-'
  return Math.random() < 0.5 ? '+' : '-'
}

export function hasCarryOrBorrow(a: number, b: number, op: '+' | '-'): boolean {
  let aa = a
  let bb = b
  for (let i = 0; i < 3; i++) {
    const da = aa % 10
    const db = bb % 10
    if (op === '+') {
      if (da + db >= 10) return true
    } else if (da < db) {
      return true
    }
    aa = Math.floor(aa / 10)
    bb = Math.floor(bb / 10)
  }
  return false
}

function matchesCarry(a: number, b: number, op: '+' | '-', carryMode: CarryMode): boolean {
  if (carryMode === 'random') return true
  const has = hasCarryOrBorrow(a, b, op)
  return carryMode === 'must' ? has : !has
}

function makeId(index: number, a: number, op: '+' | '-', b: number): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }
  } catch {
    // fall through
  }
  return `p-${index}-${a}${op}${b}`
}

function samplePair(op: '+' | '-', carryMode: CarryMode): { a: number; b: number } | null {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    let a = randInt(MIN, MAX)
    let b = randInt(MIN, MAX)
    if (op === '-' && a < b) {
      const tmp = a
      a = b
      b = tmp
    }
    if (matchesCarry(a, b, op, carryMode)) {
      return { a, b }
    }
  }
  return null
}

function buildProblem(index: number, opMode: OpMode, carryMode: CarryMode): Problem {
  const preferredOp = pickOp(opMode)
  let op = preferredOp
  let mode = carryMode
  let pair = samplePair(op, mode)

  if (!pair) {
    console.warn(`generateProblems: fallback to random after ${MAX_ATTEMPTS} attempts`)
    mode = 'random'
    pair = samplePair(op, mode)
  }

  if (!pair) {
    op = preferredOp
    let a = randInt(MIN, MAX)
    let b = randInt(MIN, MAX)
    if (op === '-' && a < b) {
      const tmp = a
      a = b
      b = tmp
    }
    pair = { a, b }
  }

  const { a, b } = pair
  const answer = op === '+' ? a + b : a - b
  return {
    id: makeId(index, a, op, b),
    a,
    b,
    op,
    answer,
  }
}

export function generateProblems(config: DrillConfig): Problem[] {
  const count = Math.min(1000, Math.max(10, config.count))
  const problems: Problem[] = []
  for (let i = 0; i < count; i++) {
    problems.push(buildProblem(i, config.opMode, config.carryMode))
  }
  return problems
}

export function grade(problems: Problem[], answers: Record<string, string>): GradedItem[] {
  return problems.map((problem) => {
    const raw = answers[problem.id]
    if (raw === undefined || raw.trim() === '') {
      return { ...problem, userAnswer: null, correct: false }
    }
    const parsed = Number(raw)
    const userAnswer = Number.isFinite(parsed) && Number.isInteger(parsed) ? parsed : null
    return {
      ...problem,
      userAnswer,
      correct: userAnswer !== null && userAnswer === problem.answer,
    }
  })
}
