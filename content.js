import { psychology } from './psychology.js'
import { cases } from './cases.js?v=4'
// Each pair is [Chinese, English]. A condition points to the matching option by index.
export const groups = [
  ['全部', 'All'],
  ['数据操作', 'Data'],
  ['信息组织', 'Structure'],
  ['反馈与容错', 'Recovery'],
]
export const labs = [
  {
    id: 'selection',
    group: 1,
    title: ['跨页全选，选中了多少条？', 'What does “select all” select?'],
    desc: [
      '在当前页和全部结果之间，明确批量操作的范围。',
      'Make bulk actions predictable across pages.',
    ],
    task: [
      '要给订单添加标签。先勾选表头，再翻页，检查将要变更的订单。',
      'Tag a set of orders. Check the header, move to another page and inspect the affected rows.',
    ],
    situations: [
      ['逐页核对', 'Review page by page'],
      ['整批标记', 'Tag all matches'],
    ],
    options: [
      ['仅选本页', 'This page'],
      ['跨页选择', 'All matches'],
    ],
    reasons: [
      [
        '逐页看过才能操作。把表头勾选限制在本页，翻页时清空并提示，可以避免改到未核对的订单。',
        'Only reviewed rows qualify. Limit selection to the visible page and explain why it clears on navigation.',
      ],
      [
        '全部结果都有相同的标记规则。提供明确的跨页选择入口，始终显示数量和排除项，避免逐页重复操作。',
        'All matches follow the same rule. Offer an explicit cross-page choice and keep the total and exclusions visible.',
      ],
    ],
    cards: [
      [
        ['作用范围', 'Scope of action'],
        [
          '同一个勾选框可以指向可见的行、筛选结果或整个库。在按钮上写明对象与数量，让用户能在提交前复述影响范围。',
          'A checkbox can refer to visible rows, filtered results or the database. Name the target and count on the action so people can predict its reach.',
        ],
        [
          '用户能说出翻页后还有哪些订单被选中吗？',
          'Can users predict which rows stay selected after a page change?',
        ],
      ],
      [
        ['选择状态', 'Selection state'],
        [
          '部分选中时显示中间态。把“本页已选”和“全部已选”分开表达。数据变化后，重新核对目标集合。',
          'Show an indeterminate state for a partial selection. Distinguish a full page from all results and recheck the target set when data changes.',
        ],
        [
          '取消一行后，表头状态和总数是否同步更新？',
          'Does excluding one row update the header and the total together?',
        ],
      ],
    ],
    check: [
      '筛选条件改变时，是否明确说明旧选择的去留？',
      'After a filter change, is the fate of the previous selection clear?',
    ],
    metric: [
      '让用户先预测受影响的订单数，再与实际提交预览核对，记录范围判断错误率。',
      'Ask users to predict the affected count. Compare with the preview and track the share of incorrect predictions.',
    ],
    ref: ['PatternFly · Bulk selection', 'https://www.patternfly.org/patterns/bulk-selection/'],
  },
  {
    id: 'forms',
    group: 2,
    title: ['复杂表单，要不要分步？', 'Should you split the form?'],
    desc: [
      '体验一次填写与逐步引导，比较检查和修改的成本。',
      'Balance guided entry with quick review and editing.',
    ],
    task: [
      '为仓库创建配送规则。填写信息，回到第一项修改名称，再提交。',
      'Create a shipping rule. Fill in the fields, revise the name and submit.',
    ],
    situations: [
      ['熟练用户批量录入', 'Frequent entry'],
      ['新人首次配置', 'First-time setup'],
    ],
    options: [
      ['单页填写', 'Single page'],
      ['分步填写', 'Step by step'],
    ],
    reasons: [
      [
        '熟悉业务的人经常往返比对多个字段。单页布局能把关联信息放在一起，减少回退操作。',
        'Frequent users cross-check related fields. Keep them together to avoid repeated navigation.',
      ],
      [
        '首次操作需要理解每一步的目的。按业务阶段组织内容，保留返回路径和已经填写的信息。',
        'New users need a clear sequence. Group related decisions, show progress and retain earlier work.',
      ],
    ],
    cards: [
      [
        ['渐进式披露', 'Progressive disclosure'],
        [
          '把当前决策必需的信息放在眼前，推迟展示依赖下一步选择的细节。决定价格或资格的条件应尽早告知。',
          'Reveal details as they become relevant. Explain constraints affecting cost or eligibility before asking users to invest effort.',
        ],
        [
          '影响后续选择的关键条件，是否在第一步就可见？',
          'Are constraints that affect later choices visible early?',
        ],
      ],
      [
        ['上下文连续性', 'Continuity'],
        [
          '将表单切开会增加记忆和回退成本。允许回看、修改，并明确哪些下游字段因上游变更需要重填。',
          'Steps add memory and navigation costs. Support review and revision, and signal any downstream fields invalidated by edits.',
        ],
        [
          '回到上一步再前进，已填写的有效信息还在吗？',
          'Do valid entries survive a round trip between steps?',
        ],
      ],
    ],
    check: [
      '提交出错后，用户能否直接定位到需要修改的字段？',
      'After a failed submit, can users go directly to the invalid field?',
    ],
    metric: [
      '分别观察首次用户和熟练用户，比较完成时间、回退次数和漏填率。',
      'Compare completion time, backtracking and omissions separately for first-time and frequent users.',
    ],
    ref: [
      'GOV.UK · Question pages',
      'https://design-system.service.gov.uk/patterns/question-pages/',
    ],
  },
  {
    id: 'surfaces',
    group: 2,
    title: ['弹窗还是抽屉？', 'Dialog or drawer?'],
    desc: [
      '切换任务场景，判断何时需要保留列表上下文。',
      'Choose the right surface for a task and its context.',
    ],
    task: [
      '从订单列表中打开详情，检查金额后切换到下一条。试试哪种布局更方便。',
      'Open an order, compare the amount, then move to the next order. Try each surface.',
    ],
    situations: [
      ['单次确认', 'One decision'],
      ['连续核对', 'Compare rows'],
      ['完整编辑', 'Full editing'],
    ],
    options: [
      ['弹窗', 'Dialog'],
      ['抽屉', 'Drawer'],
      ['独立页', 'Full page'],
    ],
    reasons: [
      [
        '一个明确、短暂的决定适合聚焦处理。弹窗里仍需呈现对象和金额，避免遮住决策依据。',
        'A short decision benefits from focus. Include the item and amount so the overlay does not hide key evidence.',
      ],
      [
        '连续核对依赖列表作参照。抽屉能保留位置，并支持快速切换相邻对象。小屏幕需要额外的上下文提示。',
        'A drawer keeps the reference list visible and enables quick switching. Small screens need extra context.',
      ],
      [
        '复杂任务需要容纳更多字段和历史信息。独立页便于专注编辑，也要提供能回到原位置的路径。',
        'Long edits need space for fields and history. Use a dedicated page and a reliable way back to the same row.',
      ],
    ],
    cards: [
      [
        ['上下文依赖', 'Context dependency'],
        [
          '观察用户完成任务时是否需要频繁看回列表。若必须来回比对，遮挡原内容会把视觉查找变成记忆任务。',
          'Notice when users look back at a list. Covering reference data forces them to remember it while deciding.',
        ],
        [
          '打开详情后，还能找到做决定所需的参照信息吗？',
          'Can users still see the evidence they need to decide?',
        ],
      ],
      [
        ['任务边界', 'Task boundaries'],
        [
          '短确认只需一个出口和一个主操作。多步骤编辑通常需要独立空间、返回路径和草稿处理。',
          'A short confirmation needs a clear exit and a primary action. Multi-step work often needs its own space, navigation and draft handling.',
        ],
        ['关闭或退出编辑时，有没有保护未保存的修改？', 'Are unsaved edits protected on exit?'],
      ],
    ],
    check: [
      '关闭详情后，焦点和滚动位置是否回到原来的对象？',
      'After closing details, do focus and scroll position return to the same item?',
    ],
    metric: [
      '让用户连续比对三笔金额，观察返回列表的次数，以及是否认错对象。',
      'Ask users to compare three amounts. Count returns to the list and mistaken identities.',
    ],
    ref: ['WAI-ARIA · Modal dialog', 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/'],
  },
  {
    id: 'filters',
    group: 1,
    title: ['筛选后，何时刷新结果？', 'When should filters apply?'],
    desc: [
      '切换查询成本，观察反馈速度与请求次数的变化。',
      'Compare waiting time and requests across query costs.',
    ],
    task: [
      '筛出「华东」的「待发货」订单。留意查询次数，以及等待期间结果是否仍然可信。',
      'Find pending orders in the East region. Watch the query count and the state of older results.',
    ],
    situations: [
      ['轻量本地查询', 'Fast local lookup'],
      ['耗时远程查询', 'Slow remote query'],
    ],
    options: [
      ['即时筛选', 'Instant'],
      ['手动查询', 'Apply button'],
    ],
    reasons: [
      [
        '低成本反馈可以帮助用户逐步缩小范围。结果数和空状态也应同步更新。',
        'Fast feedback makes exploration easier. Keep counts and empty states in sync.',
      ],
      [
        '多个条件一起生效时，每次点击都触发慢查询会产生浪费。先暂存选择，清楚区分待应用条件和当前结果。',
        'Slow requests on every click waste work. Stage edits and distinguish pending filters from applied results.',
      ],
    ],
    cards: [
      [
        ['反馈时机', 'Feedback timing'],
        [
          '即时反馈适合低成本、可探索的操作。高成本计算可以延后到明确提交，但应即时显示条件已修改。',
          'Low-cost exploration benefits from instant results. Defer expensive work until submission while acknowledging changes right away.',
        ],
        [
          '选完条件后，用户知道是否还要点查询吗？',
          'Can users tell whether they still need to apply changes?',
        ],
      ],
      [
        ['结果一致性', 'Result consistency'],
        [
          '查询并发时，早发出的请求可能更晚返回。只展示与当前条件匹配的最新结果，标明加载中的旧数据。',
          'Earlier requests may finish last. Keep the latest matching result and label any stale data during loading.',
        ],
        [
          '快速切换条件时，慢响应会覆盖新结果吗？',
          'Can a delayed response overwrite newer results?',
        ],
      ],
    ],
    check: [
      '清空条件或得到零条结果后，用户能否恢复到初始列表？',
      'Can users recover the original list from empty results or cleared filters?',
    ],
    metric: [
      '完成同一查询目标，对比发起的请求数、等待时间与误读旧结果的次数。',
      'For the same target, compare request count, waiting time and misread stale results.',
    ],
    ref: ['Ant Design · Data list', 'https://ant.design/docs/spec/data-list/'],
  },
  {
    id: 'import',
    group: 3,
    title: ['17 条出错，剩下 983 条能先上线吗？', '17 rows fail. Can the other 983 go live?'],
    desc: [
      '1,000 条记录中有 17 条出错，其余数据该不该生效？',
      '17 of 1,000 rows fail. Should the rest go live?',
    ],
    task: [
      '点「模拟导入」，看 1,000 条中有多少通过校验、多少实际生效。换个场景再试一次。',
      'Run the import. Compare validated and active rows out of 1,000, then try the other scenario.',
    ],
    situations: [
      ['独立商品资料', 'Independent items'],
      ['整批统一调价', 'One price release'],
    ],
    options: [
      ['部分生效', 'Partial commit'],
      ['整批校验', 'All or nothing'],
    ],
    reasons: [
      [
        '各条商品彼此独立。保留成功结果，隔离失败行并只重试这部分，能减少重复工作。',
        'Independent items can go live separately. Preserve successful rows and retry only failed ones.',
      ],
      [
        '统一调价要求同一时刻生效。必须先完成整批校验，任何错误都应阻止发布，同时保留已通过的输入。',
        'Coordinated prices must take effect together. Block publication on any error, keeping the valid input for correction.',
      ],
    ],
    cards: [
      [
        ['原子性', 'Atomicity'],
        [
          '区分校验通过、已写入、已发布。若记录共同构成一条业务规则，局部完成可能造成规则冲突。',
          'Separate validated, written and published states. Related records may violate a shared rule when applied independently.',
        ],
        [
          '回执能否区分通过校验的数量和实际生效的数量？',
          'Does the receipt separate validated and active counts?',
        ],
      ],
      [
        ['失败恢复', 'Failure recovery'],
        [
          '为错误标记行号、字段和修改办法。重试需识别已成功的记录，减少重复创建。',
          'Give each issue a row, field and repair instruction. Identify committed rows on retry to avoid duplicates.',
        ],
        [
          '修复后重试，会不会重复写入成功的行？',
          'Can a retry duplicate previously successful rows?',
        ],
      ],
    ],
    check: [
      '这些记录能独立生效吗？必须同时生效时，有一条出错会不会挡住整批发布？',
      'Can rows go live independently? If they must launch together, does a single error block the release?',
    ],
    metric: [
      '这里只模拟业务规则。请让真实用户修复一批出错的数据，记录耗时，核对遗漏和重复写入的条数。',
      'This simulation illustrates a rule. Time real users fixing a failed import and check for missing or duplicate rows.',
    ],
    ref: [
      'GOV.UK · Error summary',
      'https://design-system.service.gov.uk/components/error-summary/',
    ],
  },
  {
    id: 'undo',
    group: 3,
    title: ['删除前确认，还是删除后撤销？', 'Confirm first or offer undo?'],
    desc: [
      '改变操作的可恢复性，比较打断与误删风险。',
      'Weigh interruption against the cost of a mistaken action.',
    ],
    task: [
      '尝试移除项目，再反悔一次。切换业务条件，检查系统承诺的恢复方式是否成立。',
      'Remove a project, then change your mind. Switch the recovery policy and test what is actually possible.',
    ],
    situations: [
      ['允许回收', 'Recoverable'],
      ['立即永久清除', 'Permanent'],
    ],
    options: [
      ['操作后撤销', 'Undo after'],
      ['操作前确认', 'Confirm first'],
    ],
    reasons: [
      [
        '系统可以完整恢复时，及时展示撤销入口，并保留回收站作为后路，减少对常规操作的打断。',
        'If full restoration works, offer immediate undo and a trash view for later recovery.',
      ],
      [
        '永久清除无法恢复。提交前展示项目名、影响和不可逆性，给用户一个安全退出的机会。',
        'Permanent removal cannot be reversed. Name the project and consequence and offer a safe way out before committing.',
      ],
    ],
    cards: [
      [
        ['错误预防', 'Error prevention'],
        [
          '在高后果操作前明确对象、范围和后果。确认按钮直接命名动作，降低习惯性点击的风险。',
          'For consequential actions, show the target, scope and impact. Name the action on the button to reduce reflexive clicks.',
        ],
        [
          '用户能在最终操作前说清对象和后果吗？',
          'Can users identify the target and impact before committing?',
        ],
      ],
      [
        ['可逆性', 'Reversibility'],
        [
          '撤销需要真实的恢复能力。核对关联对象和外部通知能否一起复原，在无法复原时提前说明。',
          'Undo depends on real recovery. Check linked objects and external notifications. Disclose any permanent effects in advance.',
        ],
        [
          '撤销是否会恢复关联信息，哪些影响会保留？',
          'Does undo restore linked data, and which effects remain?',
        ],
      ],
    ],
    check: [
      '能否用键盘安全取消，并返回原来的操作位置？',
      'Can keyboard users cancel safely and return to the original control?',
    ],
    metric: [
      '分别记录误删次数、成功恢复率和常规移除时间。演练时使用测试数据。',
      'Track mistakes, successful recoveries and routine removal time separately. Use test data.',
    ],
    ref: [
      'Nielsen Norman Group · User control and freedom',
      'https://www.nngroup.com/articles/user-control-and-freedom/',
    ],
  },
  ...cases,
  ...psychology,
]
