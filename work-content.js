// Workshop copy is paired so that editing language never translates the user's own notes.
export const workCopy = [
  [
    'competition',
    '竞品分析',
    'Competitive review',
    '竞品分析只会列功能？',
    'Go beyond a feature inventory',
    '用两款产品完成同一件事，找出值得验证的差距。',
    'Compare the same task in two products and turn a difference into a test.',
    '《分享个B端竞品分析报告》',
    'B2B competitive analysis',
  ],
  [
    'funnel',
    '数据分析',
    'Funnel analysis',
    '转化跌了，先查哪一步？',
    'Where did conversion slip?',
    '对比两期漏斗，找出流失人数和转化率变化。',
    'Separate volume, rates and hypotheses across two periods.',
    '《数据驱动设计》《设计师数据指标》',
    'Data-driven design and metrics',
  ],
  [
    'research',
    '市场调研',
    'Market research',
    '一句需求，怎么调研？',
    'Turn a brief into a research plan',
    '明确要找谁、问什么，以及哪些证据能改变决策。',
    'Define a segment, recruitment criteria and evidence that could change the decision.',
    '《市场细分研究驱动用户精准营销》《不熟悉领域的项目，如何进行前期准备？》',
    'Market segmentation and discovery planning',
  ],
  [
    'critique',
    '视觉审美',
    'Visual critique',
    '审美有分歧，怎么评？',
    'What makes this visual work?',
    '对比两版车票或打开自己的设计稿，用细节写评语。',
    'Compare two layouts or open a local image. Turn impressions into observations.',
    '《UI设计如何提高审美》《多目标追踪在视觉改版中的运用》',
    'Visual judgment and multi-goal evaluation',
  ],
  [
    'upgrade',
    '产品升级汇报',
    'Product update',
    '改版汇报，如何讲清取舍？',
    'Make the case for a redesign',
    '用旧版问题、方案取舍和试点证据，说明下一步需要什么支持。',
    'Connect the old friction, alternatives and launch evidence to a specific ask.',
    '《让人理解你的设计》《设计价值量化》',
    'Design communication and value measurement',
  ],
  [
    'annual',
    '年度工作总结',
    'Annual review',
    '做了一年，如何讲出主线？',
    'Find the thread in a year of work',
    '从全年项目中挑出代表作，讲清目标差距和明年的投入重点。',
    'Turn a project list into outcomes, misses and priorities for next year.',
    '《设计师的年中总结这点事儿》《数据驱动设计》',
    'Designer reviews and data-driven design',
  ],
  [
    'promotion',
    '晋升答辩',
    'Promotion case',
    '晋升时，如何讲清个人贡献？',
    'Show your own contribution',
    '对照目标职级，说明你做了什么判断、谁又复用了你的方法。',
    'Map expectations to your decisions, team results and repeatable impact.',
    '《项目推进、协作与晋升》《设计价值量化》',
    'Project delivery, promotion and value measurement',
  ],
]

// Each slide asks for a claim and its evidence. Notes are prompts, never invented observations.
export const outlines = {
  upgrade: [
    [
      '升级目标',
      'Objective',
      '这次要谁做什么决定？',
      'What decision do you need?',
      '给高风险订单增加范围预览',
      'Add scope previews for high-risk orders',
      '请评审是否把两周试点扩展到第二个仓库。',
      'Decide whether to extend the two-week trial to a second depot.',
    ],
    [
      '旧版问题',
      'Baseline',
      '谁在哪一步遇到了什么阻碍？',
      'Where did people get stuck?',
      '操作员看不出全选的范围',
      'Operators could not tell which rows were selected',
      '模拟走查中，8 人有 3 人以为勾选表头会选中所有分页。',
      'In a fictional walkthrough, 3 of 8 people expected every page to be selected.',
    ],
    [
      '方案取舍',
      'Trade-off',
      '比较两条路，讲出放弃另一条的代价。',
      'Compare the cost of two options.',
      '保留本页勾选，跨页需要明确选择',
      'Keep page selection and make all results explicit',
      '默认全选能加快整批处理，却把误操作扩大到不可见的订单。新方案多一次点击。',
      'Selecting all by default reaches unseen orders. An explicit choice costs one extra click.',
    ],
    [
      '升级前后',
      'Before and after',
      '用一个具体任务解释改了哪一步。',
      'Walk one task through both versions.',
      '提交前能说清会改多少条',
      'The affected count is visible before commit',
      '旧版只显示“已全选”。新版区分本页 20 条与全部 380 条，取消一条时同步更新。',
      'The old label said “all.” The new design distinguishes 20 visible from 380 matching, and updates exclusions.',
    ],
    [
      '验证结果',
      'Evidence',
      '交代样本、指标和归因边界。',
      'Give sample, outcome and limitations.',
      '误判变少，操作时间略有增加',
      'Fewer mistakes came with a time cost',
      '同一组 8 人复测，1 人误判。中位操作时间从 12 秒到 14 秒。熟悉任务可能影响结果。',
      'In the same group, 1 of 8 erred. Median time rose from 12 to 14 seconds. Practice may explain part of the change.',
    ],
    [
      '下一步',
      'Decision',
      '需要什么资源，怎样判断是否继续？',
      'What resources and decision rule come next?',
      '再用陌生用户检验一次',
      'Retest with first-time users',
      '申请一名开发配合埋点。两周后复核误选和耗时，再决定是否推广。',
      'Request one engineer for instrumentation. Review errors and duration after two weeks before rollout.',
    ],
  ],
  annual: [
    [
      '年度主线',
      'Theme',
      '今年最重要的变化是什么？',
      'What changed most this year?',
      '让交付后的问题能追到原因',
      'Make delivery issues traceable',
      '今年围绕订单、售后和仓储三个项目，重点解决同类问题反复出现的情况。',
      'This year I focused on repeat issues in orders, support and warehousing.',
    ],
    [
      '目标与差距',
      'Scorecard',
      '写清期初目标、实际值和口径。',
      'State the target, result and definition.',
      '复发率下降，仍未达到目标',
      'Recurrence declined but missed the target',
      '季度内再次出现的已关闭问题占比从 18% 降到 12%，目标为 10%。',
      'Reopened issues as a share of closed issues fell from 18% to 12% against a 10% target.',
    ],
    [
      '代表项目',
      'Key project',
      '只挑一个能解释主线的例子。',
      'Choose one example that explains the theme.',
      '批量导入有了可复现的验收用例',
      'Import failures now have repeatable test cases',
      '整理了 12 条失败样本，和研发共同补齐部分写入与重试路径。',
      'I classified 12 failures and worked with engineering on partial writes and retries.',
    ],
    [
      '团队沉淀',
      'Reuse',
      '谁复用了什么，留下了哪些证据？',
      'Who reused the work?',
      '两条业务线开始共用验收表',
      'Two teams adopted the review checklist',
      '售后与仓储在三次评审中记录了检查结果。仍需观察长期使用情况。',
      'Support and warehousing recorded results in three reviews. Long-term use remains untested.',
    ],
    [
      '反思',
      'Miss',
      '哪个假设没有成立，准备怎样修正？',
      'Which assumption failed?',
      '发布模板并没有解决责任归属',
      'A template did not establish ownership',
      '复发问题中仍有移交遗漏。补上负责人和下次复查时间，再观察遗漏变化。',
      'Handoffs still failed. Assign owners and review dates, then check for missed transfers.',
    ],
    [
      '下一年',
      'Next year',
      '写出首个里程碑和停止条件。',
      'Specify a milestone and stopping rule.',
      '第一季度先试行移交复查',
      'Pilot handoff reviews in Q1',
      '先选一条业务线，按月抽查工单。如果复发率没有变化，改做现场访谈。',
      'Audit one team monthly. If recurrence stays flat, switch to field interviews.',
    ],
  ],
  promotion: [
    [
      '职级要求',
      'Expectations',
      '引用真实标准，说明你承担的新范围。',
      'Anchor the case to real role expectations.',
      '从单模块交付到跨团队决策',
      'From feature delivery to cross-team decisions',
      '示例职级要求是独立协调两条业务线，并让方法在其他团队落地。',
      'The fictional rubric asks for independent coordination and adoption by another team.',
    ],
    [
      '难点',
      'Complexity',
      '真正冲突的是哪些目标？',
      'Which goals conflicted?',
      '仓储追求速度，财务要求可追溯',
      'Operations needed speed and finance needed traceability',
      '两边对批量修改的确认步骤有分歧，统一增加弹窗会打断低风险任务。',
      'Teams disagreed on confirmation. One blanket dialog would interrupt routine work.',
    ],
    [
      '我的判断',
      'My decision',
      '你提出了什么，否决了什么？',
      'What did you propose and reject?',
      '我用可恢复性划分操作风险',
      'I classified changes by reversibility',
      '我梳理 16 个操作，提出低风险可撤销、高风险展示影响范围，放弃统一二次确认。',
      'I mapped 16 operations and proposed undo for reversible tasks and scope previews for high-risk ones.',
    ],
    [
      '协作边界',
      'Attribution',
      '区分本人、合作方与集体产出。',
      'Separate individual work from team delivery.',
      '我组织验证，研发定义恢复边界',
      'I led testing while engineering defined recovery limits',
      '我设计误操作演练并主持评审，产品确定业务规则，研发实现恢复流程。',
      'I designed error drills and facilitated review. Product set policy and engineering built recovery.',
    ],
    [
      '影响证据',
      'Impact',
      '给出可核对的结果与反证。',
      'Document an outcome and counterevidence.',
      '其他团队能独立复用判断规则',
      'A second team applied the rules independently',
      '售后团队在两次评审中独立使用检查表，仍有一个涉及通知的例外未解决。',
      'Support used the checklist independently in two reviews. One notification exception remains open.',
    ],
    [
      '能力边界',
      'Next challenge',
      '哪些证据还欠缺，准备如何补齐？',
      'Which evidence is missing?',
      '下一步检验跨产品适用性',
      'Test transfer to another product',
      '目前证据来自同一套后台。下一季度在移动端试点，记录无法迁移的规则。',
      'Evidence is limited to one admin platform. Pilot on mobile and log where the rules break.',
    ],
  ],
}

export const guides = {
  competition: {
    lab: 'hotel',
    steps: [
      [
        '先固定人和场景。设定设备、账号权限和完成条件，让两款产品从同一个起点出发。',
        'Fix the participant, device, permissions and finish line. Start both products at the same point.',
      ],
      [
        '每条路径走两遍，第二遍故意制造一次失败。记下卡在哪一步、如何回来、要不要重填。',
        'Run each path twice. Induce one failure on the second run and note where it stalls, how to return and what needs re-entry.',
      ],
      [
        '把“B 更流畅”改成可核对的描述，例如“受限电脑上，B 能直接进入等候室”。写明哪些用户仍适合 A。',
        'Replace “B is smoother” with an observation like “B reached the lobby on a managed laptop.” Name a group that would still prefer A.',
      ],
    ],
  },
  funnel: {
    lab: 'gaps',
    steps: [
      [
        '先对齐人群、周期和埋点。每一步都只统计由上一步进入的去重用户，采集缺失时先查日志。',
        'Match audience, time window and event definitions. Count unique users who passed the preceding step. Investigate missing events.',
      ],
      [
        '看人数，再看分母。示例里浏览人数增加了 200，加购率仍是 60%，加购到付款却从 50% 降到 40%。',
        'Check counts and denominators. The example gains 200 visitors. Add-to-cart stays at 60%, but cart-to-payment falls from 50% to 40%.',
      ],
      [
        '把结论停在发生变化的环节。分渠道核查失败记录，再验证运费、优惠券等可能的解释。',
        'Identify where the change occurred. Segment failures by channel before testing explanations such as shipping fees or expiring discounts.',
      ],
    ],
  },
  research: {
    lab: 'parts',
    steps: [
      [
        '写下调研后能改变的一个决定。按真实行为切分市场，例如“每周跨店调班”的门店。',
        'Name a decision the study could change. Segment by behavior, such as weekly shift swaps between sites.',
      ],
      [
        '分别找使用者、付费者和放弃者。请对方还原最近一次操作，追问替代工具、时间和实际花费。',
        'Recruit users, buyers and people who stopped. Reconstruct their last attempt, substitutes, time and cost.',
      ],
      [
        '用价目表、记录和访谈交叉核对。少数访谈能帮你理解原因，估计市场规模还需明确抽样范围和数量依据。',
        'Cross-check interviews with pricing and usage records. A few interviews can explain behavior. Sizing a market also requires a sampling frame and reliable counts.',
      ],
    ],
  },
  critique: {
    lab: 'feed',
    steps: [
      [
        '先给出阅读任务。看票面三秒，移开视线，写下记住的时间、地点和站台。',
        'Set a reading task. Look at the ticket for three seconds, look away and write down the time, destination and gate you recall.',
      ],
      [
        '对照 A、B，指出具体差异。比如 A 把票号和时间排得一样大，B 把出发时间放大并独占一行。',
        'Compare A and B. A gives the ticket number and time similar size. B enlarges the time and gives it a separate line.',
      ],
      [
        '每条评语写清视觉线索、对任务的影响和改法。换一组用户核对错读次数，也保留风格偏好的分歧。',
        'For each observation, connect a visual cue to a task and an edit. Check misreads with fresh participants and record differences in taste.',
      ],
    ],
  },
  upgrade: {
    lab: 'selection',
    steps: [
      [
        '开场说清需要谁决定什么。把“这次做了很多优化”改成“今天请决定是否扩大试点”。',
        'Open with the decision and its owner. Replace “we made many improvements” with “today we need approval to expand the pilot.”',
      ],
      [
        '用同一笔订单演示旧版和新版。先说旧版在哪里出错，再演示新方案多花了多少步骤。',
        'Walk through the same order in both versions. Show the old failure and count any extra steps in the new flow.',
      ],
      [
        '结果页同时呈现收益与代价，写清样本、时间和局限。结尾提出资源需求和停止条件。',
        'Present gains and costs with sample, timing and limitations. End with a resource request and a stopping rule.',
      ],
    ],
  },
  annual: {
    lab: 'import',
    steps: [
      [
        '列出全年项目，按改变的结果归类。选出最能解释这一年的一条主线，把其余清单留作备查。',
        'Group projects by what changed. Choose one theme that explains the year and keep the full inventory for questions.',
      ],
      [
        '用一个代表项目串起目标、关键选择和结果。目标没有完成时，保留原目标和真实差距。',
        'Trace one representative project through target, decision and outcome. When you miss a goal, keep the original target and the gap visible.',
      ],
      [
        '列出谁复用了成果、现在还卡在哪里。下一年只承诺一个能在第一季度检查的里程碑。',
        'Name who reused the work and what still gets stuck. Commit to a milestone that can be checked in the first quarter.',
      ],
    ],
  },
  promotion: {
    lab: 'undo',
    steps: [
      [
        '取一条目标职级的原文，找一项能证明自己承担了更大责任的决策。',
        'Quote one expectation from the target level and choose a decision that demonstrates increased responsibility.',
      ],
      [
        '把“我推动了项目”写具体。交代分歧、你提出的判断、谁做了其余工作，以及你承担的风险。',
        'Unpack “I drove the project.” Describe the disagreement, your decision, collaborators’ work and the risk you owned.',
      ],
      [
        '准备回应“换成别人会怎样”。拿出决策记录、他人复用或独立反馈，说明哪些影响尚无法归因。',
        'Prepare for “What would have happened without you?” Use decision records, independent adoption or feedback. Name any attribution gaps.',
      ],
    ],
  },
}

import { kits } from './tool-content.js'
for (const kit of kits) {
  workCopy.push(kit.slice(0, 9))
  const en = kit[12].split('|')
  guides[kit[0]] = {
    lab: kit[9],
    format: kit[10],
    steps: kit[11].split('|').map((x, i) => [x, en[i]]),
  }
}
