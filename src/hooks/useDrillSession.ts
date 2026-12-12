import { useCallback, useEffect, useReducer, useState } from 'react'
import { formatElapsed } from '@/lib/format'
import { generateProblems, grade } from '@/lib/generate'
import type { DrillConfig, GradedItem, Problem, Screen } from '@/lib/types'

export const DEFAULT_CONFIG: DrillConfig = {
  count: 50,
  digitsAMin: 3,
  digitsAMax: 3,
  digitsBMin: 3,
  digitsBMax: 3,
  opMode: 'mixed',
  carryMode: 'random',
  formMode: 'horizontal',
  answerMode: 'list',
}

type SessionState = {
  screen: Screen
  config: DrillConfig
  problems: Problem[]
  answers: Record<string, string>
  focusIndex: number
  startedAt: number | null
  finishedAt: number | null
  graded: GradedItem[] | null
}

type Action =
  | { type: 'UPDATE_CONFIG'; patch: Partial<DrillConfig> }
  | { type: 'START'; config?: DrillConfig }
  | { type: 'SET_ANSWER'; id: string; value: string }
  | { type: 'SET_FOCUS_INDEX'; index: number }
  | { type: 'SUBMIT' }
  | { type: 'RESTART' }
  | { type: 'RETRY_SAME_SETTINGS' }

const initialState: SessionState = {
  screen: 'setup',
  config: DEFAULT_CONFIG,
  problems: [],
  answers: {},
  focusIndex: 0,
  startedAt: null,
  finishedAt: null,
  graded: null,
}

function clampCount(count: number): number {
  return Math.min(1000, Math.max(10, Math.trunc(count) || 10))
}

function clampDigits(n: number): number {
  return Math.min(4, Math.max(1, Math.trunc(n) || 1))
}

function clampDigitBounds(min: number, max: number): { min: number; max: number } {
  const lo = clampDigits(min)
  const hi = clampDigits(max)
  return lo <= hi ? { min: lo, max: hi } : { min: hi, max: lo }
}

function startWith(config: DrillConfig): Pick<
  SessionState,
  'screen' | 'config' | 'problems' | 'answers' | 'focusIndex' | 'startedAt' | 'finishedAt' | 'graded'
> {
  const digitsA = clampDigitBounds(config.digitsAMin, config.digitsAMax)
  const digitsB = clampDigitBounds(config.digitsBMin, config.digitsBMax)
  const nextConfig = {
    ...config,
    count: clampCount(config.count),
    digitsAMin: digitsA.min,
    digitsAMax: digitsA.max,
    digitsBMin: digitsB.min,
    digitsBMax: digitsB.max,
  }
  return {
    screen: 'practice',
    config: nextConfig,
    problems: generateProblems(nextConfig),
    answers: {},
    focusIndex: 0,
    startedAt: Date.now(),
    finishedAt: null,
    graded: null,
  }
}

function digitsOnly(value: string): string {
  return value.replace(/\D/g, '')
}

function reducer(state: SessionState, action: Action): SessionState {
  switch (action.type) {
    case 'UPDATE_CONFIG': {
      if (state.screen !== 'setup') return state
      return { ...state, config: { ...state.config, ...action.patch } }
    }
    case 'START': {
      const config = action.config ?? state.config
      return { ...state, ...startWith(config) }
    }
    case 'SET_ANSWER': {
      if (state.screen !== 'practice') return state
      return {
        ...state,
        answers: { ...state.answers, [action.id]: digitsOnly(action.value) },
      }
    }
    case 'SET_FOCUS_INDEX': {
      if (state.problems.length === 0) return state
      const index = Math.min(state.problems.length - 1, Math.max(0, action.index))
      return { ...state, focusIndex: index }
    }
    case 'SUBMIT': {
      if (state.screen !== 'practice') return state
      return {
        ...state,
        finishedAt: Date.now(),
        graded: grade(state.problems, state.answers),
        screen: 'results',
      }
    }

    case 'RESTART': {
      return {
        ...initialState,
        config: state.config,
      }
    }
    case 'RETRY_SAME_SETTINGS': {
      return { ...state, ...startWith(state.config) }
    }
    default:
      return state
  }
}

export function useDrillSession() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (state.screen !== 'practice' || state.startedAt === null) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [state.screen, state.startedAt])

  const filledCount = state.problems.reduce((n, p) => {
    const v = state.answers[p.id]
    return v !== undefined && v.trim() !== '' ? n + 1 : n
  }, 0)

  const elapsedMs =
    state.startedAt === null
      ? 0
      : (state.finishedAt ?? (state.screen === 'practice' ? now : state.startedAt)) - state.startedAt

  const updateConfig = useCallback((patch: Partial<DrillConfig>) => {
    dispatch({ type: 'UPDATE_CONFIG', patch })
  }, [])

  const start = useCallback(() => {
    dispatch({ type: 'START' })
  }, [])

  const setAnswer = useCallback((id: string, value: string) => {
    dispatch({ type: 'SET_ANSWER', id, value })
  }, [])

  const setFocusIndex = useCallback((index: number) => {
    dispatch({ type: 'SET_FOCUS_INDEX', index })
  }, [])

  const submit = useCallback(() => {
    if (state.screen !== 'practice') return
    const hasEmpty = state.problems.some((p) => {
      const v = state.answers[p.id]
      return v === undefined || v.trim() === ''
    })
    if (hasEmpty && !window.confirm('还有未作答题，确定交卷？')) return
    dispatch({ type: 'SUBMIT' })
  }, [state.screen, state.problems, state.answers])

  const restart = useCallback(() => {
    dispatch({ type: 'RESTART' })
  }, [])

  const retrySameSettings = useCallback(() => {
    dispatch({ type: 'RETRY_SAME_SETTINGS' })
  }, [])

  return {
    ...state,
    filledCount,
    elapsedLabel: formatElapsed(elapsedMs),
    updateConfig,
    start,
    setAnswer,
    setFocusIndex,
    submit,
    restart,
    retrySameSettings,
  }
}
