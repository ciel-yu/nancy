import type { CarryMode, DrillConfig, GradedItem, OpMode, Problem } from './types'

const MAX_ATTEMPTS = 500

function digitRange(digits: number): { min: number; max: number } {
  const n = Math.min(4, Math.max(1, Math.trunc(digits) || 1))
  return { min: n === 1 ? 1 : 10 ** (n - 1), max: 10 ** n - 1 }
}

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
  while (aa > 0 || bb > 0) {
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

function samplePair(
  op: '+' | '-',
  carryMode: CarryMode,
  digitsA: number,
  digitsB: number,
  warnState: { warned: boolean },
): { a: number; b: number } | null {
  let aDigits = digitsA
  let bDigits = digitsB
  if (op === '-' && aDigits < bDigits) {
    aDigits = digitsB
    bDigits = digitsA
    if (!warnState.warned) {
      console.warn(
        'generateProblems: sampled aDigits < bDigits for subtraction; swapping digit roles for minuend/subtrahend',
      )
      warnState.warned = true
    }
  }

  const aRange = digitRange(aDigits)
  const bRange = digitRange(bDigits)

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const a = randInt(aRange.min, aRange.max)
    const b = randInt(bRange.min, bRange.max)
    if (op === '-' && a < b) continue
    if (matchesCarry(a, b, op, carryMode)) {
      return { a, b }
    }
  }
  return null
}

function buildProblem(
  index: number,
  opMode: OpMode,
  carryMode: CarryMode,
  digitsAMin: number,
  digitsAMax: number,
  digitsBMin: number,
  digitsBMax: number,
  warnState: { warned: boolean },
): Problem {
  const preferredOp = pickOp(opMode)
  let op = preferredOp
  let mode = carryMode
  const digitsA = randInt(digitsAMin, digitsAMax)
  const digitsB = randInt(digitsBMin, digitsBMax)
  let pair = samplePair(op, mode, digitsA, digitsB, warnState)

  if (!pair) {
    console.warn(`generateProblems: fallback to random after ${MAX_ATTEMPTS} attempts`)
    mode = 'random'
    pair = samplePair(op, mode, digitsA, digitsB, warnState)
  }

  if (!pair) {
    op = preferredOp
    let aDigits = digitsA
    let bDigits = digitsB
    if (op === '-' && aDigits < bDigits) {
      aDigits = digitsB
      bDigits = digitsA
      if (!warnState.warned) {
        console.warn(
          'generateProblems: sampled aDigits < bDigits for subtraction; swapping digit roles for minuend/subtrahend',
        )
        warnState.warned = true
      }
    }
    const aRange = digitRange(aDigits)
    const bRange = digitRange(bDigits)
    let a = randInt(aRange.min, aRange.max)
    let b = randInt(bRange.min, bRange.max)
    if (op === '-') {
      while (a < b) {
        a = randInt(aRange.min, aRange.max)
        b = randInt(bRange.min, bRange.max)
      }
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
  const warnState = { warned: false }
  const problems: Problem[] = []
  for (let i = 0; i < count; i++) {
    problems.push(
      buildProblem(
        i,
        config.opMode,
        config.carryMode,
        config.digitsAMin,
        config.digitsAMax,
        config.digitsBMin,
        config.digitsBMax,
        warnState,
      ),
    )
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
