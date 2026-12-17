# RTK：所有项目共用的命令输出压缩

RTK 是本机 CLI，不是 MCP 或 skill。每用户安装一次，Claude Code / Codex 的全局 Hook 为各项目复用；`npm run bootstrap` 不下载程序、不修改用户配置、不批准 Hook。图谱仍优先于 shell 搜索，项目的 Maven、服务启动、提交与推送限制照常适用。

上游：[中文说明](https://github.com/rtk-ai/rtk/blob/develop/README_zh.md)、[安装指南](https://github.com/rtk-ai/rtk/blob/develop/INSTALL.md)、[Codex 接入](https://github.com/rtk-ai/rtk/blob/v1.2.0/hooks/codex/README.md)。

## 本机共享安装（2026-11-16）

- 稳定版本：`v1.2.0`，官方 Windows x64 包 `rtk-x86_64-pc-windows-msvc.zip`。
- 程序：`D:\zhoupei\harness-factory\.tools\rtk\rtk.exe`；该目录被 Git 忽略，二进制不提交。
- PATH 入口：`~/.local/bin/rtk.exe` 链接到上述程序；用户 PATH 已包含此目录。
- 下载来源：`https://github.com/rtk-ai/rtk/releases/download/v1.2.0/rtk-x86_64-pc-windows-msvc.zip`。
- 包 SHA-256：`b291b4e53d37f84b7f1696bc20559207396fb0190f20ed3c949db1b7e1c0c378`，同时核对 GitHub Release 的 `digest` 和 `checksums.txt`。
- 配置与统计由 RTK 保存到 Windows 用户应用数据目录 `rtk/`；遥测保持禁用。

此路径是本机状态，其他机器需要单独安装。Windows 也可使用上游的 `winget install rtk-ai.rtk`；Linux/macOS 按上游安装指南处理。不要用 `cargo install rtk`，crates.io 上有同名的其他项目。

## 全局接入

安装后先确认 `rtk --version` 和 `rtk gain` 可用，再执行：

```powershell
# Claude Code：合并全局 settings.json，保留其他 Hook
rtk init --global --auto-patch --no-trust-filters

# Codex：全局 hooks.json + AGENTS.md + RTK.md；不能加 --auto-patch
rtk init --global --codex

# 明确关闭遥测
rtk telemetry disable
```

修改前备份 `~/.claude/settings.json`、`~/.claude/CLAUDE.md`、`~/.codex/AGENTS.md` 及已有的 `~/.codex/hooks.json`。全局配置应使用 PATH 中稳定的 `rtk` 命令，不能指向临时下载目录。

重启 Claude Code 和 Codex。若宿主要求信任新 Hook，在宿主中查看并确认；不要自行生成信任哈希或关闭审批、沙箱。当前会话不能仅凭配置文件存在就宣称已自动拦截。

```powershell
rtk init --show
rtk init --codex --show
rtk git status
rtk gain
```

## 使用与恢复

原生 Hook 将受支持的命令改写为 RTK 命令；也可直接执行 `rtk git status`、`rtk git diff`、`rtk grep <pattern> <path>`。PowerShell cmdlet、图谱 MCP 和不支持的复杂 shell 命令继续使用原工具，不要机械地添加 `rtk` 前缀。

压缩会省略部分内容。需要精确行号、完整 diff、完整测试结果或遇到矛盾时，按输出给出的恢复方式读取，或用 `rtk bypass <command> [args...]` 获取原始输出。`rtk gain` 是输出 token 的估算，不等于账单节省比例。

撤销 Hook 使用 `rtk init --global --uninstall` 和 `rtk init --global --codex --uninstall`；优先精确卸载，避免覆盖安装后新增的其他配置。程序与 PATH 链接由本机维护，卸载前核对实际路径。

标准发行版的 CLI/过滤器为 Apache-2.0，`engine/` 和 `proxy/` 为 BUSL-1.1。仅允许 Apache-2.0 时按上游指南选择 `rtk-oss-*` 发行包。
