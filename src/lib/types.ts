export type OpMode = 'add' | 'sub' | 'mixed'
export type CarryMode = 'random' | 'must' | 'none'
export type FormMode = 'horizontal' | 'vertical'
export type AnswerMode = 'list' | 'focus'
export type Screen = 'setup' | 'practice' | 'results'

export type DrillConfig = {
  count: number // 10..1000, default 50
  digitsAMin: number // 1..4, default 3
  digitsAMax: number // 1..4, default 3
  digitsBMin: number // 1..4, default 3
  digitsBMax: number // 1..4, default 3
  opMode: OpMode
  carryMode: CarryMode
  formMode: FormMode
  answerMode: AnswerMode
}

export type Problem = {
  id: string
  a: number // digit length in [digitsAMin, digitsAMax] (or swapped-digit rule for sub)
  b: number
  op: '+' | '-'
  answer: number
}

export type GradedItem = Problem & {
  userAnswer: number | null
  correct: boolean
}
