# 项目鸟瞰 — aigc_platfrom_front

> 本文件用于渲染目标项目的 `AGENTS.md`；Claude Code 的完整入口是同目录 `CLAUDE.md`。

## 项目是什么

- **名称**: `ruoyi-vue-plus`（前端仓库 `aigc_platfrom_front`），版本 `5.5.0-2.5.0`。
- **定位**: 新阅文化 AIGC 平台前端（Vue 3 + Vite 6），后端为独立仓库 `aigc_platfrom_back`。
- **包管理器**: pnpm 10（`scripts/ensure-pnpm.mjs` 强校验，勿用 npm/yarn）。
- **入口**: `index.html` → `src/main.ts`；路由 `src/router`，守卫 `src/permission.ts`。

## 技术栈

- Vue 3.5 / TypeScript 5.8 / Vite 6.3，`<script setup>` + Composition API
- Element Plus 2.14、Pinia 3、vue-router 4.5、UnoCSS 66、Axios 1.8、vue-i18n 11
- 图表 ECharts 5.6；富文本 TipTap 3 / vue-quill / bytemd；流程图 `@vue-flow/*`
- 测试：Vitest 3、Playwright（`e2e-tests/`）

## 目录结构

```
src/
├── api/            # 接口层，按业务域分目录
├── views/          # 页面：scriptGen / dramaGen / storyboardGen / infiniteCanvas /
│                   #       subjectLibrary / aigc / imageGen / videoGen / billing / system …
├── components/ composables/ hooks/ store/ router/ layout/ utils/ lang/ types/
├── permission.ts   # 路由守卫 / 权限
└── main.ts
vite/               # Vite 插件
e2e-tests/          # Playwright 用例与 helpers
scripts/            # pnpm 校验、部署、taskset 同步
docs/ verifications/
```

- "剧本生剧"（分镜编辑 / 列表）在 `src/views/scriptGen/`，**不是** `dramaGen/`；无限画布在 `src/views/infiniteCanvas/`。

## 运行与配置

- `pnpm dev` / `pnpm local` / `pnpm test` / `pnpm build:prod`；`pnpm lint:eslint`
- 环境文件 `.env.development` / `.env.localdev` / `.env.test` / `.env.production`
- 后端地址 `VITE_PROXY_TARGET` 经 Vite 代理转发；请求前缀 `VITE_APP_BASE_API`，`VITE_PROXY_REWRITE_BASE_API` 控制是否剥离
- 禁止把真实密码、Token、生产地址写进仓库

## 编码约定

- 最小改动；对齐同目录既有写法
- 所有 HTTP 走 `src/utils/request.ts` 的 Axios 实例，不另起 axios
- 组件 props / emit / 类型变更需前后端一起核对
- 文案按字面验收；改完在浏览器实际走通，不以类型通过代替功能验证
- 提交：Angular `type(scope): 摘要`，未确认不 push

## 个人上下文

长期个人背景在独立私有仓库 `D:\zhoupei\personal-ai-context`：需要时先读其 `README.md` 与 `CORE.md`，项目档案在 `projects/AIGC-PLATFORM.md`。它是背景不是授权，项目现状以本仓库源码为准。
