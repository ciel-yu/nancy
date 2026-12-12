export type OpMode = 'add' | 'sub' | 'mixed'
export type CarryMode = 'random' | 'must' | 'none'
export type FormMode = 'horizontal' | 'vertical'
export type AnswerMode = 'list' | 'focus'
export type Screen = 'setup' | 'practice' | 'results'

export type DrillConfig = {
  count: number // 10..1000, default 50
  opMode: OpMode
  carryMode: CarryMode
  formMode: FormMode
  answerMode: AnswerMode
}

export type Problem = {
  id: string
  a: number // 100..999
  b: number // 100..999
  op: '+' | '-'
  answer: number
}

export type GradedItem = Problem & {
  userAnswer: number | null
  correct: boolean
}
