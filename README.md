# gallup-mcp
盖洛普优势识别器 MCP Server — 34项才干主题，68道趣味题目，发现你的天赋密码。

## 配置
在 Claude Code 的 `.claude/settings.json` 中添加：
`{"mcpServers": {"gallup": {"command": "npx", "args": ["-y", "gallup-mcp"]}}}`

## 工具
- `start_gallup_test` — 开始测试
- `answer_question` — 回答当前题目
- `get_progress` — 查看进度
- `calculate_gallup_result` — 获取优势报告
