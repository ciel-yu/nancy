import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import type { DrillConfig } from '@/lib/types'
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
      className="mx-auto flex w-full max-w-xl flex-col gap-6"
      aria-labelledby="setup-title"
      onSubmit={(event) => {
        event.preventDefault()
        onStart()
      }}
    >
      <h1 id="setup-title" className="text-3xl font-semibold text-[var(--fg)]">
        三位数加减法练习
      </h1>

      <Field name="count">
        <FieldLabel>题量</FieldLabel>
        <TextInput
          value={String(config.count)}
          min={10}
          max={1000}
          onValueChange={(value) => {
            const digits = value.replace(/\D/g, '')
            onChange({ count: digits === '' ? 0 : Number(digits) })
          }}
          aria-describedby="count-hint"
        />
        <FieldDescription id="count-hint">10–1000</FieldDescription>
      </Field>

      <Field>
        <FieldLabel>运算</FieldLabel>
        <RadioGroup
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

      <Field>
        <FieldLabel>进借位</FieldLabel>
        <RadioGroup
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

      <Field>
        <FieldLabel>算式</FieldLabel>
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

      <Field>
        <FieldLabel>答题模式</FieldLabel>
        <FieldDescription>仅开始前选择，练习中不可切换</FieldDescription>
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

      <Button type="submit">开始练习</Button>
    </form>
  )
}
