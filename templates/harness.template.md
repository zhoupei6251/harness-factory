# ${PLATFORM_TITLE}

${PLATFORM_INTRO}

${PLATFORM_SECTION_0}

## §1 默认执行

仅处理代码任务。用户要求实现、修复、优化时，直接完成取证 → 最小改动 → 相关验证；同一授权范围内不再索取 spec/plan 批准。用户只要求方案时才停在方案。

- 普通任务：简短说明目标，主 Agent 直接处理，无强制文档、worktree 或子 Agent。
- 复杂任务：一份简短计划包含范围、证据和通过标准；按依赖分步实施，需要时安排独立审查。
- 只有缺失决定实质影响行为/范围时才询问。宿主审批策略决定受限操作能否执行：`ask` 下只对具体受限操作申请审批；`never` 下每次审批都会 `rejected`，不要索取、不要换工具或路径重试，停下并报告被阻断的动作。普通提问不等于宿主审批。提交和 push 遵守项目及用户授权。

## §2 按风险分级

| 级别 | 判定 | 交付 |
|---|---|---|
| Tier 0 | 注释、配置微调、局部且易回退 | 直接修改，针对性检查，回复中说明 |
| Tier 1 | 常规功能、修复、局部重构 | 目标代码及调用者取证，最小实现，相关测试与 diff 检查 |
| Tier 2+ | 公共契约、数据迁移、安全边界、多模块联动 | 一份计划/证据记录，关键路径验证，独立审查和必要回退说明 |

文件数/行数用于估计范围，不自动触发重型流水线。独立工作可并行；不为满足流程制造任务、分支或重复产物。

## §3 证据与最小实现

首次代码任务读取已安装 `codebase-memory`、`ponytail` skill；后者默认 `full`。图谱只走本机 CLI（`codebase-memory-mcp cli --quiet <工具> [参数]`），不需要 MCP 注册。

1. `list_projects` 确认精确项目；已有索引不重复全量索引。
2. 用 `search_graph` 定位，按变更风险 `trace_path` 查相关调用，用 `get_code_snippet` 读源，并核对引用路径的覆盖情况。
3. 图谱过期/缺覆盖时读当前源码补证；CLI 失败时说明实际原因，改用源码读取与定向搜索：
   `[codebase-memory-mcp 不可用，已降级] 原因：<实际错误>；替代手段：<源码读取与调用追踪>`。
4. 生成前执行：不写 → 复用 → 标准库 → 平台原生 → 已有依赖 → 一行 → 最小实现。保留边界校验、错误处理与可访问性。

复用本会话仍有效的证据；不要每次任务全库审计或预加载无关图谱。

## §4 按需加载

本文件是下游项目的简短执行入口。先读 `harness-factory/rules/NEVER.md`；按任务需要再查 `harness-factory/guides/intent-routing.md`、相关语言规则和 skill。无需遍历治理目录或重复读已在上下文中的入口。

项目根 `MEMORY.md` 是项目状态；`templates/code-MEMORY.md` 仅为初始化模板。前端页面按需查 `harness-factory/references/frontend-design.md`，从三个上游来源选当前需要的部分。

个人背景：长期记忆仓库 `D:\zhoupei\personal-ai-context`（与项目平级，不复制副本；路径不存在则跳过）。需要个人偏好、协作方式、项目档案或历史决定时，先读其 `README.md` + `CORE.md`，再按任务读链接资料，不遍历全库。记忆只提供背景，不扩大当前任务授权；涉及项目现状以当前源码为准。

按 `harness-factory/guides/intent-routing.md` 选择本地精选技能：调试 `hf-debug`、模块设计 `hf-design`、有效测试 `hf-tdd`、安全 `hf-security`、前端 `hf-ui`、浏览器 `playwright` / `hf-web-test`、完成验证 `hf-verify`。未被客户端发现时直接读 `harness-factory/skills/<name>/SKILL.md`。一个任务只用一个主流程，优先本地适配说明，不串联上游完整工作流；安装与来源见 `harness-factory/references/coding-capabilities.md`。

${PLATFORM_LOAD_ORDER}

${PLATFORM_CROSS_END}

## §5 验证

完成一批相关编辑后运行能检出本次故障的检查；新增非平凡逻辑留测试或可执行自检。涉及共享契约/安装/生成器时运行对应集成检查。无关全量构建、逐文件 lint/typecheck、无变化重跑测试不作为默认步骤。

遵守目标项目的验证限制；例如禁止自动 Maven 时只列命令并说明未运行。工具或检查失败要处理或明确报告，不得声称通过。

## §6 完成判据

通过标准已核对，必要调用者/配置/测试已同步，相关验证有真实结果，diff 已检查。普通任务在回复中给证据和验证即可；复杂任务保存一份必要记录。说明未验证项和实质风险，不以文档数量代表质量。
