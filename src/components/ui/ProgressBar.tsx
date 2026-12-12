import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
} from '@ui-sdk/react/progress'

type ProgressBarProps = {
  value: number
  max: number
  label: string
  className?: string
}

export function ProgressBar({ value, max, label, className = '' }: ProgressBarProps) {
  return (
    <Progress
      value={value}
      max={max}
      aria-label={label}
      getValueLabel={(current, details) =>
        `${current ?? 0}/${details.max}，${details.formatted}`
      }
      className={`flex w-full flex-col gap-1 ${className}`}
    >
      <ProgressTrack className="h-2 w-full overflow-hidden rounded-full bg-border">
        <ProgressIndicator className="h-full rounded-full bg-primary transition-[width] duration-[120ms] ease-linear" />
      </ProgressTrack>
    </Progress>
  )
}
