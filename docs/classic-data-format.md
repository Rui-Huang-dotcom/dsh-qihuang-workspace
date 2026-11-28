# 经典内容数据格式

内置内容可运行 `node scripts/validate-classic.mjs --builtin` 检查。外部资料先整理为 JSON，再运行 `node scripts/validate-classic.mjs 文件路径.json`。此工具只检查格式、标识、章节内编号和关键词，不检查正文真伪、版本差异或使用许可；纳入发布前仍需人工核对。当前工作台使用内置数据，尚未提供界面导入或自动替换功能。

```json
{
  "bookId": "shanghanlun",
  "title": "伤寒论",
  "chapters": [
    {
      "id": "taiyang-shang",
      "title": "辨太阳病脉证并治法上",
      "verses": [
        {
          "id": "ty-001",
          "verseNumber": "1",
          "text": "太阳之为病，脉浮，头项强痛而恶寒。",
          "source": "https://zh.wikisource.org/wiki/傷寒論注釋_(四庫全書本)/卷02",
          "edition": "四库全书本；简体及标点为现代整理",
          "keywords": ["脉浮", "恶寒"],
          "notes": "现代常用条号；原本未使用此编号。"
        }
      ]
    }
  ]
}
```

`bookId`、章节 `id` 与条文 `id` 应保持稳定；条文 `id` 在整本书内不能重复，`verseNumber` 在同一章节内不能重复。每条均须填写具体来源和版本；关键词为可选，若提供，必须出现在原文中。`notes` 可记录整理和版本差异。请勿用模型生成或补齐古籍正文。
