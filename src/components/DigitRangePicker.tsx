import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from '@ui-sdk/react/slider'

const DIGITS = [1, 2, 3, 4] as const

type DigitRangePickerProps = {
  min: number
  max: number
  onChange: (min: number, max: number) => void
  'aria-label': string
}

function gaugeLabel(min: number, max: number): string {
  const before = DIGITS.filter((digit) => digit < min).join('-')
  const selected = `[${DIGITS.filter((digit) => digit >= min && digit <= max).join('-')}]`
  const after = DIGITS.filter((digit) => digit > max).join('-')
  return `${before}${selected}${after}`
}

const thumbClassName =
  'size-5 rounded-full border-2 border-primary bg-surface shadow-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary'

export function DigitRangePicker({
  min,
  max,
  onChange,
  'aria-label': ariaLabel,
}: DigitRangePickerProps) {
  return (
    <Slider
      min={1}
      max={4}
      step={1}
      value={[min, max]}
      aria-label={ariaLabel}
      format={{ useGrouping: false }}
      className="flex w-full flex-col gap-2"
      onValueChange={(next) => {
        if (!Array.isArray(next) || next.length < 2) return
        onChange(Math.min(next[0]!, next[1]!), Math.max(next[0]!, next[1]!))
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-muted">拖动两端</span>
        <span className="font-mono text-sm font-medium text-foreground tabular-nums">
          {gaugeLabel(min, max)}
        </span>
      </div>

      <SliderControl className="flex w-full min-h-12 cursor-pointer items-center">
        <SliderTrack className="relative h-2 w-full rounded-full bg-border">
          <SliderIndicator className="absolute top-0 bottom-0 rounded-full bg-primary" />
          <SliderThumb
            index={0}
            aria-label={`${ariaLabel}最少`}
            className={thumbClassName}
          />
          <SliderThumb
            index={1}
            aria-label={`${ariaLabel}最多`}
            className={thumbClassName}
          />
        </SliderTrack>
      </SliderControl>

      <div className="relative h-5 w-full font-mono text-sm tabular-nums" aria-hidden="true">
        {DIGITS.map((digit) => {
          const selected = digit >= min && digit <= max
          const pct = ((digit - 1) / (DIGITS.length - 1)) * 100
          return (
            <span
              key={digit}
              className={`absolute top-0 -translate-x-1/2 ${
                selected ? 'font-semibold text-primary' : 'text-muted'
              }`}
              style={{ left: `${pct}%` }}
            >
              {digit}
            </span>
          )
        })}
      </div>
    </Slider>
  )
}
