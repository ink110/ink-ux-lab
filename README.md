[![Ink UX Lab · 设计决策实验室](.github/cover.png)](https://ink110.github.io/ink-ux-lab/)

<h1 align="center">Ink UX Lab · 设计决策实验室</h1>

<p align="center">在六个可以亲手操作的界面里，试出不同设计方案的适用边界。</p>
<p align="center">Six interactive UX experiments. Change the business rule and see how the design should change.</p>
<p align="center">
  <a href="https://ink110.github.io/ink-ux-lab/?lang=zh"><b>中文体验</b></a> &nbsp;·&nbsp;
  <a href="https://ink110.github.io/ink-ux-lab/?lang=en"><b>Try in English</b></a> &nbsp;·&nbsp;
  <a href="https://ink110.github.io/ink-ux-lab/#map">知识地图</a> &nbsp;·&nbsp;
  <a href="https://ink110.github.io/ink-ux-lab/#checklist">评审清单</a> &nbsp;·&nbsp;
  <a href="skills/ink-ux-review/SKILL.md">AI Skill</a> &nbsp;·&nbsp;
  <a href="https://ink110.github.io/ink110/">Ink 的全部作品</a>
</p>

[![Ink UX Lab 主界面，展示交互图层和实验目录](assets/preview.png)](https://ink110.github.io/ink-ux-lab/)

## 先试一道设计题

**1,000 条记录里有 17 条错误。系统应该让多少条立即生效？**

打开 [批量导入实验](https://ink110.github.io/ink-ux-lab/#lab/import)，先选「独立商品资料」，点击「模拟导入」。再切换到「整批统一调价」，重复一次。两次都有 983 条通过校验，但真正生效的数量不同。试着在统一调价时强制选择「部分生效」，看看会发生什么。

[![导入实验展示当前方案、业务条件和验证办法](assets/import.png)](https://ink110.github.io/ink-ux-lab/#lab/import)

**把分歧发给同事**　试试[统一调价，却选择部分生效](https://ink110.github.io/ink-ux-lab/?lang=zh#lab/import/1/0)。切换条件和方案后，点击实验右上角的链接图标，复制的地址会保留语言、业务条件与对比方案。表单里填写的内容不会写进链接。

## 带着一个具体问题进来

| 实验 | 动手试一试 | Decision |
| --- | --- | --- |
| [01 跨页全选](https://ink110.github.io/ink-ux-lab/#lab/selection) | 全选后翻页，取消其中一行 | Page or all matching rows? |
| [02 复杂表单](https://ink110.github.io/ink-ux-lab/#lab/forms) | 改第一步的名称，再检查后面的输入 | Single page or guided steps? |
| [03 任务容器](https://ink110.github.io/ink-ux-lab/#lab/surfaces) | 连续核对订单，再试着编辑备注 | Dialog, drawer or dedicated page? |
| [04 筛选时机](https://ink110.github.io/ink-ux-lab/#lab/filters) | 连续切换两个条件，比较查询次数 | Instant feedback or an Apply button? |
| [05 批量导入](https://ink110.github.io/ink-ux-lab/#lab/import) | 修正 17 行，核对重试前后的数量 | Partial success or atomic release? |
| [06 删除与撤销](https://ink110.github.io/ink-ux-lab/#lab/undo) | 删除后反悔一次，再关闭恢复能力 | Undo or confirmation? |

**评审时**可以打开 [12 张知识卡](https://ink110.github.io/ink-ux-lab/#map)，按实验筛选 [18 个检查项](https://ink110.github.io/ink-ux-lab/#checklist)，复制到团队文档，或下载带勾选进度的 Markdown 文件。按 <kbd>⌘</kbd> / <kbd>Ctrl</kbd> + <kbd>K</kbd> 搜索中英文关键词。

**In English** · [Try the import lab](https://ink110.github.io/ink-ux-lab/?lang=en#lab/import) with independent items and a coordinated price release. Observe the difference between *validated* and *active*, then switch to the competing design. Each lab links to two concepts, an outcome to measure and a reusable review checklist.

## Ink UX Review · AI 设计评审

在任意实验中复制当前业务条件下的评审指令，粘贴到你使用的 AI 助手。网站本身不调用大模型。

使用 Codex 时，也可以将 [ink-ux-review](skills/ink-ux-review) 文件夹复制到目标项目的 `.agents/skills/` 下，在新会话里试试这句。

> $ink-ux-review 请评审这个订单列表。区分页面上看得到的问题与需要验证的推测，给我一个能复现跨页误选的验收用例。

For Codex, copy the skill directory to `.agents/skills/ink-ux-review/` in the target project and start a new session. Try `$ink-ux-review Review this flow for scope errors and recovery, with reproducible acceptance tests.`

## 数据与来源

交互、数据、延迟和回执均为教学模拟。不会读取真实订单、上传文件或删除实际项目。语言、收藏和勾选进度只保存在当前浏览器。清除站点数据会移除这些偏好。

实验由 Ink UX Lab 原创编写。知识卡附有公开延伸阅读，覆盖 [PatternFly](https://www.patternfly.org/patterns/bulk-selection/)、[GOV.UK](https://design-system.service.gov.uk/patterns/question-pages/)、[WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)、[Ant Design](https://ant.design/docs/spec/data-list/) 和 [NN/g](https://www.nngroup.com/articles/user-control-and-freedom/)。具体方案取决于实验设定。

## 本地运行与验证

纯静态 HTML、CSS 和 JavaScript。无需构建、账号或 API Key。

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 [localhost:4173](http://127.0.0.1:4173)。如需运行桌面与移动端流程测试，在另一个终端执行以下命令。

```sh
python3 -m venv .venv
.venv/bin/python -m pip install playwright
.venv/bin/python -m playwright install chromium
.venv/bin/python tests/smoke.py
```

[content.js](content.js) 保存中英文实验和知识卡，[experiments.js](experiments.js) 负责模拟操作，[art.js](art.js) 生成原创 SVG 插图。欢迎在 [Issues](https://github.com/ink110/ink-ux-lab/issues) 提交让你改变设计判断的业务条件，请使用虚构数据。

代码和 AI Skill 采用 [MIT](LICENSE) 许可。实验文案、品牌和插图由 Ink UX Lab 保留权利。
