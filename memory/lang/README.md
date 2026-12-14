# memory/lang — 指令语言变体 / Language variants

指令正文的语言变体，每个子目录一套：

| 目录 | 语言 | 说明 |
|---|---|---|
| `en-US/` | English（默认） | 完整翻译自根目录 `指令集.md`；`针对/` 为短提示词变体 |
| `vi-VN/` | Tiếng Việt | 同上，越南语全量翻译 |

规则：

- 界面「指令语言」选择器在 en-US / vi-VN / 中文(root) 之间切换；选择存入 `%APPDATA%\<app>\lang.json`，下一次安装生效。
- 某语言目录缺失或没有非空 `.md` 时，自动回落到 `memory/` 根目录的中文原版。
- `针对/<目标>.md` 缺失时，回落到 `memory/针对/` 根目录的原始中文版。
- 各语言目录与根目录的规则一致：除 README.md 外，第一个非空 `.md` 文件就是安装用的指令源。
- 触发词 `ZERO-X` 与 `自检` 在所有语言变体中保持一致，不要改。

English: `ZERO-X` and `自检` are protocol keys — keep them verbatim in every language variant.
Vietnamese: `ZERO-X` và `自检` là khóa giao thức — giữ nguyên trong mọi biến thể ngôn ngữ.
