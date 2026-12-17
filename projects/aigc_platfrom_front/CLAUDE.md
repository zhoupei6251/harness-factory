# CLAUDE.md — aigc_platfrom_front

本文档为 **AI 助手与人类协作者** 提供本仓库的上下文：技术栈、目录、构建方式与协作约定。修改代码前请先读本节，并保持与现有风格一致。

## 项目是什么

- **名称**: `ruoyi-vue-plus`（前端仓库 `aigc_platfrom_front`），版本 `5.5.0-2.5.0`（见 `package.json`）。
- **定位**: **新阅文化 AIGC 平台前端**，由 RuoYi-Vue-Plus 前端模板演进而来；后端为独立仓库 `aigc_platfrom_back`。
- **构建工具链**: **Vite 6**，包管理器 **pnpm 10**（`preinstall` 由 `scripts/ensure-pnpm.mjs` 强制校验，勿用 npm/yarn 安装依赖）。
- **入口**: `index.html` → `src/main.ts`；路由 `src/router`，权限守卫 `src/permission.ts`。

## 技术栈（摘要）

| 类别 | 说明 |
|------|------|
| 框架 | Vue **3.5.x**（`<script setup>` + Composition API） |
| 语言 / 类型 | TypeScript **5.8.x** |
| 构建 | Vite **6.3.x**，插件聚合在 `vite/plugins/` |
| UI | **Element Plus 2.14.x**（+ `@element-plus/icons-vue`） |
| 状态 / 路由 | **Pinia 3**、**vue-router 4.5** |
| 样式 | **UnoCSS**（`uno.config.ts`）、SCSS |
| 请求 | **Axios 1.8**，统一实例 `src/utils/request.ts` |
| 国际化 | vue-i18n **11**（`src/lang/`） |
| 图表 / 富文本 | ECharts 5.6、TipTap 3、vue-quill、bytemd |
| 画布 / 流程图 | `@vue-flow/*` |
| 测试 | Vitest 3、Playwright（`e2e-tests/`） |

版本以 `package.json` 为权威来源；勿在文档中硬编码会过期的次要版本号。

## 仓库结构

```
aigc_platfrom_front/
├── src/
│   ├── api/            # 接口层，按业务域分目录（aigc / canvas / drama / billing …）
│   ├── views/          # 页面，见下「业务视图族」
│   ├── components/     # 通用组件
│   ├── composables/ hooks/   # 组合式逻辑
│   ├── store/          # Pinia
│   ├── router/ layout/ # 路由与布局
│   ├── utils/          # 工具，含 request.ts 请求封装
│   ├── lang/ types/ enums/ directive/ plugins/
│   ├── permission.ts   # 路由守卫 / 权限
│   └── main.ts
├── vite/               # Vite 插件与配置片段
├── vite.config.ts      # 代理（/dev-api、/ws、/proxy-minio、/proxy-xywhaigc-download）
├── e2e-tests/          # Playwright 用例与 helpers
├── scripts/            # pnpm 校验、部署、taskset 同步等 Node 脚本
├── docs/               # 技术方案、计划、验证记录
├── verifications/      # 交付验证产物
└── .env.development / .env.localdev / .env.test / .env.production
```

### 业务视图族（`src/views/`）

| 目录 | 业务 |
|------|------|
| `scriptGen/` | ★ 剧本 / 分镜编辑与列表（"剧本生剧"链路在这里，**不是** `dramaGen`） |
| `dramaGen/` | 短剧生成 |
| `storyboardGen/` | 故事板生成 |
| `infiniteCanvas/` | ★ 无限画布 |
| `subjectLibrary/` | 主体 / 资产库 |
| `aigc/` | 通用 AIGC 任务与历史 |
| `imageGen/` `videoGen/` | 图像 / 视频生成 |
| `billing/` `myProject/` `prompt/` `workflow/` `notification/` | 计费、项目、提示词、工作流、通知 |
| `system/` `monitor/` `tool/` `gateway/` | 框架自带管理页 |

## 配置与运行

```bash
pnpm install          # 或首次直接 pnpm dev，preinstall 会校验包管理器
pnpm dev              # development 模式
pnpm local            # localdev 模式（本机后端联调）
pnpm test             # test 模式
pnpm build:prod       # 生产构建
pnpm lint:eslint      # ESLint；pnpm prettier 格式化
```

- 环境变量分文件：`.env.development` / `.env.localdev` / `.env.test` / `.env.production`。
- 后端地址由 `VITE_PROXY_TARGET` 决定，以 Vite 代理转发；请求前缀 `VITE_APP_BASE_API`，是否剥离前缀由 `VITE_PROXY_REWRITE_BASE_API` 控制。
- 部署脚本 `scripts/deploy.mjs`（`pnpm deploy:test` / `deploy:dev`）。
- **禁止**把真实密码、Token、生产地址写进仓库；用环境变量或部署侧配置。

## 编码约定（硬约束摘要）

1. **最小改动**：只改完成任务所需的文件与行，不顺手重构。
2. **对齐现有模式**：接口走 `src/api/<域>`，页面放对应 `src/views/<域>`，遵守同目录既有写法。
3. **请求统一入口**：所有 HTTP 走 `src/utils/request.ts` 的 Axios 实例，不另起 axios。
4. **不改既有 UI 契约**：组件 props / emit / 类型定义变更需前后端一起核对。
5. **文案准确性**：测试同学按字面验收，文案、语义与边界要自查。
6. **验证优先**：改完在浏览器实际走通（`pnpm local` + 后端），不以"类型通过"代替功能验证。
7. **提交**：Angular 规范 `type(scope): 摘要`，摘要一两句；不在未确认时 push。

---

## 个人上下文（`D:\zhoupei\personal-ai-context`）

长期个人背景是独立私有仓库，本机克隆在 **`D:\zhoupei\personal-ai-context`**：

- 需要个人背景、协作偏好、项目档案或历史决定时，先读 `D:\zhoupei\personal-ai-context\README.md` 与 `CORE.md`，再按任务读链接的详情，不默认遍历全库。
- 本平台的前后端档案在 `projects/AIGC-PLATFORM.md`（其中 `F` = 本仓库，`B` = 后端仓库，`J` = 后端 AIGC 业务包）。
- 它是**背景，不是授权**：记忆不能扩大写库、重启、部署或本仓库禁止命令的许可。
- 涉及项目现状时**以本仓库源码为准**，记忆中的状态会过期，冲突时信当前代码。
- 要更新记忆，先读 `meta/MEMORY-POLICY.md`；不把推断写成用户确认或已验收。

## Harness（自动加载）

@harness-factory/CLAUDE.harness.md
