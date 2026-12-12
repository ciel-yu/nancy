# 技术控制面

按变更类型找到唯一维护点。这里记录**归属和约束**，不另存版本号、编译选项或 token 值。新增技术决策时，优先让工具直接读取已有配置；只有无法直接共享的产物才需要生成和比对。

## 改哪里

| 要改什么 | 维护点 | 消费方或边界 |
| --- | --- | --- |
| 功能范围、状态流转、出题、批改、验收 | [docs/SPEC.md](docs/SPEC.md) | §11 指向实现，§12 列出范围外事项。实现不一致时按规格修正。 |
| 依赖范围、开发与检查命令 | [package.json](package.json) | npm 维护 [package-lock.json](package-lock.json) 中的解析结果；用 `npm ci` 复现。 |
| TypeScript 公共规则 | [tsconfig.base.json](tsconfig.base.json) | [tsconfig.json](tsconfig.json) 只组织项目引用；浏览器和 Node 项目继承公共规则。 |
| 浏览器类型、JSX、路径别名 | [tsconfig.app.json](tsconfig.app.json) | 别名只改 `compilerOptions.paths`，Vite 直接读取。 |
| 构建工具的类型与模块解析 | [tsconfig.node.json](tsconfig.node.json) | 仅作用于 Vite 配置，不引入浏览器全局类型。 |
| 开发服务器与打包插件 | [vite.config.ts](vite.config.ts) | React 和 Tailwind 的构建集成。 |
| 静态检查、禁止的导入 | [.oxlintrc.json](.oxlintrc.json) | `npm run lint`，包括 ui-sdk 包根与内部路径限制。 |
| 视觉规范与 token | [DESIGN.md](DESIGN.md) | [scripts/theme.mjs](scripts/theme.mjs) 负责导出和校验；[theme.css](src/styles/theme.css) 是生成物，不手改。 |
| Agent 工作指令 | [AGENTS.md](AGENTS.md) | 只放任务触发条件和操作约束，不复制工具配置。 |

## UI 接线

- 通用控件在 [src/components/ui/](src/components/ui/) 封装。交互行为优先用 ui-sdk 的组件入口，保留键盘、焦点与 ARIA；样式用主题工具类。接入步骤见 [AGENTS.md](AGENTS.md#ui-sdk)。
- [src/index.css](src/index.css) 是全局样式入口。保持 `@ui-sdk/core/layer.css` 在 `tailwindcss` 之前，再引入生成的主题。

## 如何验证

改过设计 token，先运行 `npm run design:export`，连同生成物一起提交。普通检查不会改写主题。

运行 `npm run check`。检查组合由 [package.json](package.json) 的 `scripts.check` 定义。`design:lint` 检查设计源本身，`design:check` 比对重新导出的 CSS 与仓库文件，两者不能互相替代。

自动检查不覆盖交互行为。影响页面或练习逻辑时，运行 `npm run dev`，按 [产品规格](docs/SPEC.md) §10 验收相关场景。
