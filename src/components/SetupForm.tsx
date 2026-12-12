import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Separator } from '@ui-sdk/react/separator'
import type { DrillConfig } from '@/lib/types'
import { DigitRangePicker } from '@/components/DigitRangePicker'
import { Button } from '@/components/ui/Button'
import { Radio, RadioGroup } from '@/components/ui/RadioGroup'
import { TextInput } from '@/components/ui/TextInput'

type SetupFormProps = {
  config: DrillConfig
  onChange: (patch: Partial<DrillConfig>) => void
  onStart: () => void
}

export function SetupForm({ config, onChange, onStart }: SetupFormProps) {
  return (
    <form
      className="mx-auto flex w-full max-w-3xl flex-col gap-8"
      aria-labelledby="setup-title"
      onSubmit={(event) => {
        event.preventDefault()
        onStart()
      }}
    >
      <header className="flex flex-col gap-2">
        <h1
          id="setup-title"
          className="font-display text-display font-semibold text-foreground"
        >
          三位数加减法练习
        </h1>
        <p className="max-w-[36rem] text-muted">
          本地限时刷题：选好题量与规则后开始，交卷即见对错与正确率。
        </p>
      </header>

      <section className="flex flex-col gap-6 rounded-md border border-border bg-surface p-5 sm:p-6">
        <Field name="count" className="flex flex-col gap-2">
          <FieldLabel className="text-label font-medium text-foreground">题量</FieldLabel>
          <TextInput
            value={String(config.count)}
            min={10}
            max={1000}
            onValueChange={(value) => {
              const digits = value.replace(/\D/g, '')
              onChange({ count: digits === '' ? 0 : Number(digits) })
            }}
            aria-describedby="count-hint"
            className="max-w-40 font-mono"
          />
          <FieldDescription id="count-hint" className="text-sm text-muted">
            10–1000
          </FieldDescription>
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field className="flex flex-col gap-2">
            <FieldLabel className="text-label font-medium text-foreground">第一个数位数</FieldLabel>
            <DigitRangePicker
              min={config.digitsAMin}
              max={config.digitsAMax}
              aria-label="第一个数位数"
              onChange={(digitsAMin, digitsAMax) => onChange({ digitsAMin, digitsAMax })}
            />
            <FieldDescription className="text-sm text-muted">
              拖动两端选区间，如 1-2[3-4]
            </FieldDescription>
          </Field>

          <Field className="flex flex-col gap-2">
            <FieldLabel className="text-label font-medium text-foreground">第二个数位数</FieldLabel>
            <DigitRangePicker
              min={config.digitsBMin}
              max={config.digitsBMax}
              aria-label="第二个数位数"
              onChange={(digitsBMin, digitsBMax) => onChange({ digitsBMin, digitsBMax })}
            />
            <FieldDescription className="text-sm text-muted">
              拖动两端选区间，如 [1]-2-3-4
            </FieldDescription>
          </Field>
        </div>

        <Separator className="h-px w-full bg-border" />

        <Field className="flex flex-col gap-2">
          <FieldLabel className="text-label font-medium text-foreground">运算</FieldLabel>
          <RadioGroup
            orientation="horizontal"
            value={config.opMode}
            onValueChange={(value) => {
              if (value) onChange({ opMode: value as DrillConfig['opMode'] })
            }}
          >
            <Radio value="add">加法</Radio>
            <Radio value="sub">减法</Radio>
            <Radio value="mixed">加减混合</Radio>
          </RadioGroup>
        </Field>

        <Field className="flex flex-col gap-2">
          <FieldLabel className="text-label font-medium text-foreground">进借位</FieldLabel>
          <RadioGroup
            orientation="horizontal"
            value={config.carryMode}
            onValueChange={(value) => {
              if (value) onChange({ carryMode: value as DrillConfig['carryMode'] })
            }}
          >
            <Radio value="random">随机</Radio>
            <Radio value="must">必须进借位</Radio>
            <Radio value="none">无进借位</Radio>
          </RadioGroup>
        </Field>

        <Separator className="h-px w-full bg-border" />

        <div className="grid gap-6 sm:grid-cols-2">
          <Field className="flex flex-col gap-2">
            <FieldLabel className="text-label font-medium text-foreground">算式</FieldLabel>
            <RadioGroup
              value={config.formMode}
              onValueChange={(value) => {
                if (value) onChange({ formMode: value as DrillConfig['formMode'] })
              }}
            >
              <Radio value="horizontal">横式</Radio>
              <Radio value="vertical">竖式</Radio>
            </RadioGroup>
          </Field>

          <Field className="flex flex-col gap-2">
            <FieldLabel className="text-label font-medium text-foreground">答题模式</FieldLabel>
            <FieldDescription className="text-sm text-muted">
              仅开始前选择，练习中不可切换
            </FieldDescription>
            <RadioGroup
              value={config.answerMode}
              onValueChange={(value) => {
                if (value) onChange({ answerMode: value as DrillConfig['answerMode'] })
              }}
            >
              <Radio value="list">滚动列表</Radio>
              <Radio value="focus">Focus 一题</Radio>
            </RadioGroup>
          </Field>
        </div>
      </section>

      <div className="sticky bottom-4 z-10">
        <Button type="submit" className="w-full sm:w-auto sm:min-w-48">
          开始练习
        </Button>
      </div>
    </form>
  )
}
