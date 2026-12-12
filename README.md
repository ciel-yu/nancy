# 三位数加减法练习

本地单页练习工具：配置题量 / 运算 / 进借位 / 横竖式 / 答题模式后生成一套三位数加减法，统一交卷批改，查看正确率与逐题对错。

无后端、无登录、无历史持久化。

## 文档

| 文档 | 内容 |
| --- | --- |
| [docs/SPEC.md](./docs/SPEC.md) | **产品与技术规格**（行为、生成规则、状态机、验收） |
| [DESIGN.md](./DESIGN.md) | 视觉 token；改完后执行 `npm run design:export` |
| [AGENTS.md](./AGENTS.md) | Agent 约定（DESIGN / ui-sdk 阅读路径） |

## 技术栈

Vite · React 19 · TypeScript · `@ui-sdk/*` · Tailwind CSS v4

## 命令

```bash
npm install
npm run dev      # 本地开发
npm run build    # 类型检查 + 生产构建
npm run preview  # 预览构建产物

npm run design:lint    # 校验 DESIGN.md
npm run design:export  # DESIGN.md → src/styles/theme.css
```

## 快速行为摘要

1. **Setup**：题量 10–1000（默认 50）；运算 / 进借位 / 横竖式 / 列表或 Focus。
2. **Practice**：计时；列表滚动或单题 Focus；交卷时若有空题会确认。
3. **Results**：正确率一位小数；逐题对错与正确答案；可同设置再练或返回设置（保留配置）。

完整规则见 [docs/SPEC.md](./docs/SPEC.md)。
