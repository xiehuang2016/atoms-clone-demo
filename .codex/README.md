# Codex Agent Roles

本目录使用当前 Codex CLI 支持的 Agent Role TOML 结构，每个角色只定义三个必需字段：

- `name`
- `description`
- `developer_instructions`

职责边界、输入、输出和禁止事项都写在 `developer_instructions` 内，不添加本版本无法保证支持的自定义字段。
