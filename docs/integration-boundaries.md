# 学习模块与后续 DSH 能力

- `public/passages.js` 提供条文正文、经典与章节 ID、现代条号及来源版本；条文 ID 是学习记录关联的稳定键。
- `public/study-state.js` 管理学习任务和自评规则；`public/study-storage.js` 管理本地记录；`public/study-view.js` 接收内容、保存函数和可选语音组件，独立于 DSH 模型。
- `scripts/client-template.js` 负责 DSH 侧栏与宿主语音能力。独立预览不接入语音或模型，不共享 DSH 的浏览器存储。

未来接入中医 Skill 时，应由 DSH 侧增加独立适配层：接收选中条文的 `bookId`、`chapterId`、`id`、`text`、`source`、`edition`，由用户主动发起解释，调用宿主已配置的能力并返回带来源的解释。背诵、学习记录和复习计划不得等待该适配层；能力不可用时应明确显示未连接，不生成模拟回复。目前未实现 AI 解释，也不包含 Skill 安装界面。
