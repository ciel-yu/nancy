# 三位数加减法练习 — 产品与技术规格

本文档描述当前实现的规范行为。实现以本文件与源码为准；视觉 token 见根目录 `DESIGN.md`。

## 1. 产品范围

| 项 | 规格 |
| --- | --- |
| 形态 | 单页 Web App，无路由库 |
| 用户 | 本地练习三位数加减法 |
| 后端 | 无 |
| 登录 / 账号 | 无 |
| 历史持久化 | 无（刷新即失） |
| 错题重练 | 不做 |
| 音效 / PWA / 部署配置 | 不做 |
| 界面文案 | 中文 |
| 页面标题 | `三位数加减法练习` |

## 2. 技术栈

| 层 | 选型 |
| --- | --- |
| 构建 | Vite + TypeScript |
| UI | React 19 |
| 行为原语 | `@ui-sdk/react` + `@ui-sdk/core`（无自带样式） |
| 样式 | Tailwind CSS v4（`@tailwindcss/vite`） |
| 视觉源 | `DESIGN.md` → `npm run design:export` → `src/styles/theme.css` |
| 组件库 | 不使用 shadcn |

路径别名：`@` → `./src`。

## 3. 屏幕与状态机

屏幕枚举：`setup` | `practice` | `results`。

默认进入 `setup`。

```mermaid
stateDiagram-v2
  [*] --> setup
  setup --> practice: START
  practice --> results: SUBMIT(确认或无空题)
  results --> setup: RESTART(保留 config)
  results --> practice: RETRY_SAME_SETTINGS(同 config 新题)
```

### 3.1 会话状态

| 字段 | 含义 |
| --- | --- |
| `screen` | 当前屏 |
| `config` | 练习配置 |
| `problems` | 本套题目 |
| `answers` | `Record<problemId, string>`，仅数字字符 |
| `focusIndex` | Focus 模式下当前题下标 |
| `startedAt` / `finishedAt` | 计时锚点（ms epoch） |
| `graded` | 交卷后的批改结果；练习中为 `null` |

默认 `config`：

```ts
{
  count: 50,
  opMode: 'mixed',
  carryMode: 'random',
  formMode: 'horizontal',
  answerMode: 'list',
}
```

### 3.2 动作

| 动作 | 约束与效果 |
| --- | --- |
| `UPDATE_CONFIG` | 仅 `setup` 生效 |
| `START` | `count` 夹紧到 `[10, 1000]`；生成题目；清空答案；`focusIndex=0`；`startedAt=now`；进入 `practice` |
| `SET_ANSWER` | 仅 `practice`；过滤非数字 |
| `SET_FOCUS_INDEX` | clamp 到合法下标 |
| `SUBMIT` | 存在空答案时 `confirm('还有未作答题，确定交卷？')`；取消则不下交；确认或无空题则批改并进入 `results` |
| `RESTART` | 回 `setup`，**保留** `config`，清空练习数据 |
| `RETRY_SAME_SETTINGS` | 同 `config` 重新 `START` |

练习中不可改 `answerMode` / `formMode`（配置控件只在 setup）。

## 4. Setup 屏

标题：`三位数加减法练习`。

| 控件 | 选项 / 范围 | 默认 |
| --- | --- | --- |
| 题量 | 整数输入，标注「10–1000」 | 50 |
| 运算 | 加法 / 减法 / 加减混合 | 混合 |
| 进借位 | 随机 / 必须进借位 / 无进借位 | 随机 |
| 算式 | 横式 / 竖式 | 横式 |
| 答题模式 | 滚动列表 / Focus 一题 | 列表 |

主按钮：`开始练习` → `START`。

题量：开始时夹紧；`5`→`10`，`1001`→`1000`；非法/空按 `10` 处理（`trunc` 后 falsy 则 10）。

## 5. Practice 屏

顶栏：已用时、`已填/总题`、`交卷`。

- 计时：自 `startedAt` 起已用时，约每秒刷新。
- 答案框：`inputMode="numeric"`，仅保留数字。

### 5.1 列表模式（`answerMode: 'list'`）

滚动列出全部题目。

- 横式：`{a} {op} {b} = [输入]`
- 竖式：右对齐竖式（`VerticalProblem`）+ 下方答案框

### 5.2 Focus 模式（`answerMode: 'focus'`）

一次一题；`上一题` / `下一题`；答案框 autofocus，切题 refocus。

- Enter → 下一题；末题 Enter /「交卷」走提交逻辑。
- 末题次要按钮文案为「交卷」。

## 6. Results 屏

展示：

- 正确数 / 总数
- 正确率：**一位小数**（如 `100.0%`）
- 总用时（交卷瞬间的已用时）

逐题：

- 对：绿徽章「对」
- 错：红徽章「错」+「你的答案」（空为「未作答」）+「正确答案」

按钮：

- `再练一套（相同设置）` → `RETRY_SAME_SETTINGS`
- `返回设置` → `RESTART`

## 7. 题目生成

实现：`src/lib/generate.ts`。

### 7.1 操作数与运算

| 规则 | 值 |
| --- | --- |
| 操作数范围 | `a, b ∈ [100, 999]` |
| `opMode: 'add'` | 全 `+` |
| `opMode: 'sub'` | 全 `-` |
| `opMode: 'mixed'` | 每题 50% 随机 `+` / `-` |
| 减法 | 始终 `a >= b`，`answer = a - b`（非负） |
| 加法 | `answer = a + b`（可四位数） |

### 7.2 进借位（`carryMode`）

按**十进制每一位**判定（个、十、百）：

- 加：存在某位 `digit(a) + digit(b) >= 10` → 有进位
- 减：存在某位 `digit(a) < digit(b)` → 有借位

| 模式 | 要求 |
| --- | --- |
| `none` | 无进位且无借位 |
| `must` | 至少一位进位或借位 |
| `random` | 均匀随机合法对（减法仍 `a >= b`） |

拒绝采样：单题最多 **500** 次；失败则放宽为同运算符的 `random`，并 `console.warn` 一次；仍失败则再退化为任意合法对。必须出满 `count` 题。

### 7.3 标识与批改

- `id`：优先 `crypto.randomUUID()`；不可用则 `p-${index}-${a}${op}${b}`
- `grade`：
  - 空白 → `userAnswer: null`，`correct: false`
  - 否则解析为有限**整数**且 `=== answer` 才算对

## 8. 时间格式

`formatElapsed(ms)`（`src/lib/format.ts`）：

| 时长 | 格式 |
| --- | --- |
| &lt; 1 小时 | `m:ss`（分钟可不补零） |
| ≥ 1 小时 | `h:mm:ss` |

秒向下取整；负输入按 0。

## 9. UI 封装

`src/components/ui/`（行为走 ui-sdk，样式走 DESIGN 导出的 theme utilities）：

| 组件 | 用途 |
| --- | --- |
| `Button` | 开始 / 交卷 / 导航 / 再练（`primary` \| `secondary` \| `ghost`） |
| `TextInput` | 答案与题量 |
| `RadioGroup` / `Radio` | Setup 选项 |
| `Badge` | 结果对/错（无 ui-sdk Badge 原语时用带 `role="status"` 的 `span`） |

无障碍：保留 sdk 提供的键盘 / 焦点 / ARIA，不覆盖坏。

## 10. 非功能与验收要点

| 项 | 期望 |
| --- | --- |
| `npm run build` | 通过 |
| `npm run dev` | 可本地预览 |
| 默认开始 | 50 道混合、横式、列表 |
| 部分作答交卷 | 出现 confirm；空题计错 |
| 减法 + 必须借位 | `a >= b` 且抽查有借位 |
| 加法 + 无进位 + 全对 | 正确率 `100.0%` |
| 题量夹紧 | `5`→10；`1001`→1000；`1000` 可跑 |
| 返回设置 | 保留 config |
| 再练一套 | 同设置、新题 |

## 11. 相关文件

| 路径 | 角色 |
| --- | --- |
| `docs/SPEC.md` | 本规格 |
| `DESIGN.md` | 视觉 token 与设计说明 |
| `AGENTS.md` | Agent 必读约定（DESIGN / ui-sdk） |
| `src/lib/types.ts` | 领域类型 |
| `src/lib/generate.ts` | 生成与批改 |
| `src/hooks/useDrillSession.ts` | 状态机 |
| `src/components/*` | 三屏与 UI 封装 |

## 12. 明确不做

- 错题本 / 错题重练
- 账号、排行、云同步
- 多语言
- 服务端校验或题库 API
- shadcn 或其他第二套组件体系
