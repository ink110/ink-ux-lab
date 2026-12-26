export const cases = [
  {
    id: 'parts',
    group: 2,
    related: 'selection',
    title: ['开单先查编码，还是车型？', 'Part code or vehicle first?'],
    desc: [
      '前置仓接到两笔询价，最常用的入口为什么会带来误配？',
      'Test a popular shortcut against an order that needs a compatibility check.',
    ],
    task: [
      '先按编码找通用清洁剂，再切换到车型件，试着给 S2 选对滤芯。比较两种路径。',
      'Look up a cleaner by code, then choose a filter for an S2. Compare the two paths.',
    ],
    situations: [
      ['通用商品', 'Universal item'],
      ['适配车型', 'Model specific'],
    ],
    options: [
      ['编码直达', 'By code'],
      ['车型优先', 'By model'],
    ],
    reasons: [
      [
        '通用件有唯一编码，直接检索就能定位。强制填写车型会多出一道与报价无关的工序。',
        'A known universal part needs just one lookup. Requiring a model adds a step unrelated to the quote.',
      ],
      [
        '同名滤芯有多个规格。先锁定车型能排除不兼容零件，出单前还要核对型号。',
        'Two filters share a name. Scope by vehicle to remove incompatible parts, then verify the model before quoting.',
      ],
    ],
    cards: [
      [
        ['任务频次', 'Task frequency'],
        [
          '一个入口用得多，可能因为一次任务要反复试。把点击次数和开单成功的会话数分开看。',
          'Repeated attempts can inflate clicks. Count sessions with correct quotes alongside entry traffic.',
        ],
        ['高频点击里有多少是同一笔询价的重试？', 'How often are clicks retries on the same quote?'],
      ],
      [
        ['业务约束', 'Domain constraints'],
        [
          '把限制候选范围的属性放在列表之前，保留快速更正条件的途径。',
          'Put eligibility criteria before the shortlist and keep corrections within reach.',
        ],
        ['选中配件后还能辨认适配对象吗？', 'Can staff verify the vehicle after picking a part?'],
      ],
    ],
    check: [
      '错选后能直接改车型或重选配件吗？',
      'Can staff correct a mismatched part without starting over?',
    ],
    metric: [
      '分别记录两类订单的操作数和首次选对率。只比较最终成功的订单会漏掉放弃的任务。',
      'Compare actions and first-choice accuracy per order type. Include abandoned quotes.',
    ],
    source: ['葵今 · 新康众《B端工作台改版思路》', 'XKZ UX · Redesigning a parts workbench'],
    story: [
      '前置仓的编码入口点击多，现场观察又发现部分询价必须查车型。实验保留两类任务，用虚构库存重演选择成本。',
      'Field observation uncovered fit checks behind frequent code searches. The catalog and model codes here are fictional.',
    ],
  },
  {
    id: 'approval',
    group: 3,
    related: 'undo',
    title: ['审批被退回，要从头再走吗？', 'Which approvals still count?'],
    desc: [
      '一张采购单，两种退回理由。追踪签批何时失效。',
      'Trace the effect of a change on previous sign-offs.',
    ],
    task: [
      '财务已退回采购单。修正后重新提交，观察主管签批和下一位处理人。',
      'Finance returned a request. Fix it and resubmit. Check the manager’s sign-off and who acts next.',
    ],
    situations: [
      ['仅补附件', 'Missing file'],
      ['变更金额', 'Amount changed'],
    ],
    options: [
      ['回到退回人', 'Resume review'],
      ['重新签批', 'Restart review'],
    ],
    reasons: [
      [
        '这里主管只审金额和用途。补充附件不改变审批依据，保留已有签批可减少等待。',
        'The manager approved cost and purpose. Adding the requested file leaves both intact, so resume with finance.',
      ],
      [
        '金额从 800 变为 1,800，原签批不覆盖新金额。重新交主管确认，并保留旧记录供核查。',
        'The original sign-off covered 800, not 1,800. Route the revision to the manager and retain the history.',
      ],
    ],
    cards: [
      [
        ['审批依赖', 'Review dependencies'],
        [
          '为每个审批节点写下它判断的字段。修改字段后，只让受影响的判断失效。',
          'Specify the fields behind each decision. Invalidate the dependent approvals when those fields change.',
        ],
        [
          '能指出哪条修改让哪个节点失效吗？',
          'Can reviewers tell which change invalidated a decision?',
        ],
      ],
      [
        ['处理人可见性', 'Visible ownership'],
        [
          '把状态写成下一位处理人和待办动作，提交人便能判断需要自己补充还是等待他人。',
          'Pair each state with the next actor and action so the requester knows whether to act or wait.',
        ],
        ['申请人能找到当前处理人吗？', 'Can the requester identify the current owner?'],
      ],
    ],
    check: [
      '退回原因和两版差异是否保留？',
      'Can the team still inspect the reason and both revisions?',
    ],
    metric: [
      '让申请人说出下一步该谁处理，记录错误转交与无效重复签批。',
      'Ask who owns the next step. Count wrong handoffs and unnecessary repeated approvals.',
    ],
    source: ['腾讯 CDC《审批流设计指南》', 'Tencent CDC · Approval flow design'],
    story: [
      '从角色、情境和任务拆解流程。这里把“退回”具体化为补附件和改金额，签批规则为教学设定。',
      'The role and task analysis inspired two returns. The approval rules are specific to this exercise.',
    ],
  },
  {
    id: 'gaps',
    group: 1,
    related: 'filters',
    title: ['图表断了一天，能补零吗？', 'Zero or missing?'],
    desc: [
      '缺失值和真实零值，会给趋势和均值带来多大差异？',
      'See how a missing observation changes the trend and mean.',
    ],
    task: [
      '查看周三的采集记录，先判断能否计算五日均值。切换图表方案，再模拟补报。',
      'Inspect Wednesday’s evidence. Can you report a five-day mean? Compare plots, then backfill.',
    ],
    situations: [
      ['确认无订单', 'Verified no orders'],
      ['采集中断', 'Tracking outage'],
    ],
    options: [
      ['画零点', 'Plot zero'],
      ['留出缺口', 'Show a gap'],
    ],
    reasons: [
      [
        '营业结束并核对流水后，零单是有效观察。排除当天会抬高日均值。',
        'The closed ledger confirms zero. Excluding that day would overstate the mean.',
      ],
      [
        '周三没有可信记录，当前只能给出已知四天的均值并标明覆盖率。补报前不要推断业务骤降。',
        'Only four observations are known. Label the coverage and avoid suggesting a sudden drop until data arrives.',
      ],
    ],
    cards: [
      [
        ['数据缺失', 'Missing data'],
        [
          '零是数值，未采集是状态。区分两者才能判断该找运营还是找数据团队。',
          'Zero is a measurement. An outage is a state. They call for different follow-up owners.',
        ],
        [
          '图上能辨认真实零和未采集吗？',
          'Can readers distinguish an actual zero from a missing sample?',
        ],
      ],
      [
        ['分母口径', 'Denominator'],
        [
          '均值旁写清用了多少天。缺一天时，已知日均和完整周期均值回答两个问题。',
          'Show the number of days behind a mean. A partial observation average answers a different question from a full period.',
        ],
        ['统计卡和图线用了相同的样本吗？', 'Do the headline and plot use the same observations?'],
      ],
    ],
    check: [
      '补报后，标注、折线和汇总是否同步变化？',
      'After backfill, do annotations, plot and summary agree?',
    ],
    metric: [
      '请读者判断周三是否停业，并说出平均值的分母。统计误报异常的次数。',
      'Ask whether trade stopped and how many days were averaged. Track false alarms.',
    ],
    source: [
      'KEDC《数据可视化：从设计规则到构建平台》',
      'KEDC · Visualization rules and platforms',
    ],
    story: [
      '把图表极端状态的设计问题缩小为缺测一天，用同一组订单演示两种统计口径。',
      'This example applies chart edge-case thinking to one missing day in a fictional order series.',
    ],
  },
  {
    id: 'access',
    group: 2,
    related: 'approval',
    title: ['无权限的功能要不要露出？', 'Should people see a locked action?'],
    desc: [
      '在访客和临时协作者之间切换，试着拿到一份报表。',
      'Try a report as a guest and a temporary contributor.',
    ],
    task: [
      '先以访客身份查看报表，再换成项目成员。尝试申请导出权限，观察申请中和批准后的入口。',
      'View the report as a guest and a project member. Try requesting export and inspect pending and approved states.',
    ],
    situations: [
      ['外部访客', 'Guest'],
      ['项目成员', 'Project member'],
    ],
    options: [
      ['隐藏入口', 'Hide action'],
      ['说明并申请', 'Explain access'],
    ],
    reasons: [
      [
        '访客没有申请渠道。收起不属于该角色的功能，并保留允许的查看任务。界面隐藏不能代替实际权限校验。',
        'Guests have no route to access. Keep viewing available and omit the unusable action. Visibility never enforces authorization.',
      ],
      [
        '成员可以申请临时权限。显示申请范围和状态，批准前保持只读，避免对方反复寻找入口。',
        'Members can request temporary access. Show scope and status while keeping the report read-only until approval.',
      ],
    ],
    cards: [
      [
        ['角色边界', 'Role boundary'],
        [
          '区分永远不适用与暂时未获授权。后者需要一个能走通的申请路径。',
          'Distinguish ineligible roles from eligible people waiting for approval. Only the latter need a request path.',
        ],
        ['哪些角色有资格申请，哪些没有？', 'Which roles can request access?'],
      ],
      [
        ['权限生命周期', 'Access lifecycle'],
        [
          '未申请、审批中、已批准和到期分别对应不同操作，临时授权应标明作用范围。',
          'Requestable, pending, approved and expired access require distinct controls and scope cues.',
        ],
        ['审批中是否会重复申请？', 'Can a pending request be submitted twice?'],
      ],
    ],
    check: ['权限到期时，导出入口会回到正确状态吗？', 'Does expiry restore the correct control?'],
    metric: [
      '观察成员找到申请路径的时间和重复提交次数，另看访客误以为可以申请的比例。',
      'Observe time to a request, duplicate attempts and guests who wrongly expect access.',
    ],
    source: ['《权限设计指南》与《权限设计指南2》', 'Permission design guides I and II'],
    story: [
      '从岗位与功能的关系出发，把报表查看权和导出权拆开。演示不连接任何账号。',
      'Role-based permission patterns inform this separation of viewing and export. No account is connected.',
    ],
  },
  {
    id: 'edit',
    group: 1,
    related: 'forms',
    title: ['改完一个单元格就保存吗？', 'When should a cell save?'],
    desc: [
      '调整仓库配额，看看第一步修改会不会让总量失衡。',
      'Move capacity between depots without breaking a shared total.',
    ],
    task: [
      '把东仓从 60 调到 50，再把西仓从 40 调到 50。留意两个动作之间系统已经生效的总额。',
      'Reduce East from 60 to 50, then raise West from 40 to 50. Watch the live total between edits.',
    ],
    situations: [
      ['独立上限', 'Independent limits'],
      ['共享 100 件', 'Fixed pool of 100'],
    ],
    options: [
      ['逐项保存', 'Save each'],
      ['一起提交', 'Save together'],
    ],
    reasons: [
      [
        '两个仓的上限互不影响，单独写入可以即时确认每项结果，减少漏点保存。',
        'Independent limits can take effect separately. Immediate feedback reduces forgotten saves.',
      ],
      [
        '共享配额始终要分完 100 件。先暂存两处修改，总数正确时再一次提交。',
        'All 100 units must be assigned at every commit. Stage both edits and apply them as a unit.',
      ],
    ],
    cards: [
      [
        ['提交边界', 'Commit boundary'],
        [
          '看哪些数据必须同时成立，再决定保存一个值、一行还是整个集合。',
          'Identify which invariants must hold together to choose a cell, row or collection as the save unit.',
        ],
        ['中间状态能被其他使用者看到吗？', 'Can others see an intermediate invalid state?'],
      ],
      [
        ['草稿差异', 'Dirty state'],
        [
          '将待提交值和已生效值并列呈现，让操作者在离开前知道还欠哪一步。',
          'Keep draft and live values distinct so users know what remains before leaving.',
        ],
        ['没有保存的值能一眼认出来吗？', 'Can staff spot unsaved values?'],
      ],
    ],
    check: [
      '撤销草稿后，已生效数据是否保持原样？',
      'Does discarding a draft leave live data intact?',
    ],
    metric: [
      '记录失衡出现的次数、漏提交和修正步骤。仅看编辑速度可能奖励错误的保存时机。',
      'Track transient imbalance, missed saves and repair steps alongside editing speed.',
    ],
    source: [
      'LIZ设计夹《B端产品设计细节分析：编辑功能》',
      'LIZ Design · Editing in enterprise products',
    ],
    story: [
      '从内联编辑与显式保存的差异出发，用固定配额检验逐项提交的限制。',
      'Inline editing and explicit confirmation are applied to a fictional shared quota.',
    ],
  },
  {
    id: 'export',
    group: 3,
    related: 'import',
    title: ['导出任务，什么时候算完成？', 'Is the export really done?'],
    desc: [
      '模拟长任务，区分收到请求、生成文件与可下载。',
      'Separate submission, generation and file availability.',
    ],
    task: [
      '发起导出，尝试切去处理订单。推进模拟时间，在文件生成后找回结果。',
      'Start an export and try switching to orders. Advance simulated time and retrieve the file.',
    ],
    situations: [
      ['即时小表', 'Small report'],
      ['大型报表', 'Large report'],
    ],
    options: [
      ['原地等待', 'Stay in place'],
      ['后台任务', 'Background job'],
    ],
    reasons: [
      [
        '只有一步的小任务可以在原处给出文件，不必把用户带到另一个模块寻找结果。',
        'For a single-step job, deliver the file in place and avoid a trip to a task center.',
      ],
      [
        '大型导出跨越多个工作步骤。留下任务编号和可回访状态，让用户先继续别的工作。',
        'Long exports span tasks. Leave a durable job reference so users can continue elsewhere and return.',
      ],
    ],
    cards: [
      [
        ['异步反馈', 'Async feedback'],
        [
          '受理只说明系统收到请求。只有产物可用时才显示下载动作，避免让人把排队当完成。',
          'Acceptance means the job is queued. Offer retrieval only when a usable artifact exists.',
        ],
        ['任务进入队列时是否被误报为完成？', 'Is queue entry described as completion?'],
      ],
      [
        ['结果可寻性', 'Result retrieval'],
        [
          '短暂消息可以提醒，跨页面任务还需要一个可重复到达的结果入口。',
          'A toast can announce progress. A result that outlives the view needs a persistent destination.',
        ],
        ['离开页面后还能定位刚才的任务吗？', 'Can users locate the same job after leaving?'],
      ],
    ],
    check: ['用户能区分正在生成与已可取回吗？', 'Are generation and readiness visually distinct?'],
    metric: [
      '观察从受理到取回文件期间能否做其他工作，记录重复发起和找不到结果的次数。',
      'Observe interruptions before retrieval. Count duplicate starts and lost results.',
    ],
    source: ['小元《后台管理系统的消息反馈如何设计》', 'Xiao Yuan · Feedback in management tools'],
    story: [
      '将耗时操作的反馈原则应用到报表导出。时间由用户推进，所有数据和文件状态均为模拟。',
      'Long-running feedback patterns inform this export. The clock and file states are simulated.',
    ],
  },
  {
    id: 'pickup',
    group: 2,
    related: 'parts',
    title: ['上车点，哪一侧才对？', 'Which side of the road?'],
    desc: [
      '试着从两座相似的出口里，找到司机能停靠的一侧。',
      'Choose the meeting point from two similar exits.',
    ],
    task: [
      '你在展馆北门，要叫车。选一个上车点，再改为寻找附近咖啡馆，观察地标如何取舍。',
      'Pick a meeting point at the north exit. Then look for a café and compare which landmarks matter.',
    ],
    situations: [
      ['接驾会合', 'Meet a driver'],
      ['周边探索', 'Find a café'],
    ],
    options: [
      ['突出接驾点', 'Pickup focus'],
      ['展开周边', 'Local places'],
    ],
    reasons: [
      [
        '会合依赖道路两侧、出口与停靠关系。先交代这些，再弱化无关商铺。',
        'Show exits, road sides and stopping points. Reduce unrelated retail details during pickup.',
      ],
      [
        '探索依赖地标和品类。去掉商铺名称会让用户失去寻找目标的依据。',
        'Exploration needs names and categories. Hiding shops removes the evidence needed to choose.',
      ],
    ],
    cards: [
      [
        ['地图层级', 'Map hierarchy'],
        [
          '地图要回答当前在找什么。保留与动作相关的道路、方向和对象，缩小无关元素的干扰。',
          'Preserve the roads and objects needed for the current action. Reduce competing detail.',
        ],
        ['场景改变时，突出的图层会跟着改变吗？', 'Does emphasis follow the task?'],
      ],
      [
        ['空间参照', 'Spatial cues'],
        [
          '地址相同也可能隔着一条路。入口名和相对位置一起出现，双方更易核对。',
          'A shared address can hide a road crossing. Pair an entrance name with its relative position.',
        ],
        ['用户能描述目标在道路哪侧吗？', 'Can people describe the correct side?'],
      ],
    ],
    check: ['点错后能否保留视野重新选择？', 'Can users repick without losing their bearings?'],
    metric: [
      '分别测两类任务的首次选对率，记录误选另一侧和误选商铺的情况。',
      'Compare first-pick accuracy for each task. Count wrong sides and wrong venues separately.',
    ],
    source: ['CDX《国际化乘客端地图改版探求之路》', 'CDX · Passenger map redesign'],
    story: [
      '把地图改版中的主次图层转化为两类寻路任务。街区、门店和路线均为虚构。',
      'A fictional district illustrates how passenger maps prioritize landmarks.',
    ],
  },
  {
    id: 'search',
    group: 2,
    related: 'filters',
    title: ['搜索框该猜到哪一步？', 'How far should search predict?'],
    desc: [
      '输入相同前缀，比较直达记录与继续探索的成本。',
      'Use one prefix to compare recall and exploration.',
    ],
    task: [
      '输入“海”或 sea，先找到上次的海岸书店，再试着比较附近两家店。',
      'Type sea. Revisit Seaside Books, then compare two nearby places.',
    ],
    situations: [
      ['重访旧地点', 'Return visit'],
      ['发现新店', 'Discover places'],
    ],
    options: [
      ['最近访问', 'Recents'],
      ['分类联想', 'Suggestions'],
    ],
    reasons: [
      [
        '明确重访时，近期记录能缩短路径。历史记录的来源要明确，也要支持移除。',
        'Recents shorten repeat visits. Label personal history and provide removal.',
      ],
      [
        '目标还未明确时，展示多种相关候选和差异属性，让用户决定是否继续输入。',
        'Offer alternatives with distinguishing attributes while intent is still open.',
      ],
    ],
    cards: [
      [
        ['意图识别', 'Search intent'],
        [
          '已知目标靠识别，探索任务靠比较。相同前缀可能需要完全不同的候选集。',
          'Known targets need recognition. Exploration needs comparison, even for the same prefix.',
        ],
        ['首屏能否覆盖这两类意图？', 'Does the first view support both intents?'],
      ],
      [
        ['联想纠错', 'Suggestion recovery'],
        [
          '保留原始输入和查看全部的退路，误选后可以继续缩小范围。',
          'Preserve the query and a route to all matches so people can refine after a wrong turn.',
        ],
        ['误选后能回到原输入吗？', 'Does returning restore the query?'],
      ],
    ],
    check: ['历史记录能否主动移除？', 'Can people remove history?'],
    metric: [
      '记录找到目标前输入的字符数和误选后重输次数，同时关注候选偏向。',
      'Count keystrokes and re-entry after wrong picks. Check suggestion bias.',
    ],
    source: [
      '李悦 · VMIC UED《关于浏览器搜索的9个建议》',
      'VMIC UED · Browser search recommendations',
    ],
    story: [
      '把缩短搜索路径的思路应用在同前缀的本地门店上，候选均为本地示例。',
      'Local sample venues illustrate the trade-off between shortcuts and choice.',
    ],
  },
  {
    id: 'type',
    group: 2,
    related: 'feed',
    title: ['字号调大后，还看得全吗？', 'Can large text still fit?'],
    desc: [
      '把车票字号调到 160%，看检票口会不会被截掉。',
      'Scale the ticket to 160% and see if the gate stays visible.',
    ],
    task: [
      '拖动滑块，放大车站与检票口信息。试试哪种排版能让你一眼找到检票口。',
      'Drag the slider to enlarge the station details. Which layout keeps the gate in view?',
    ],
    situations: [
      ['常规阅读', 'Standard text'],
      ['大字阅读', 'Large text'],
    ],
    options: [
      ['只放一行', 'One line'],
      ['自动换行', 'Wrap text'],
    ],
    reasons: [
      [
        '一行能放下站名和检票口时，扫一眼就能读完。如果你的屏幕上已经看不到检票口，请换成自动换行。',
        'A single line is quick to scan when both the station and the gate fit. If the gate disappears on your screen, use wrapping.',
      ],
      [
        '找检票口时，多点一次「展开全文」就多耽误一步。让车票随文字增高，放大字号后也能直接读到检票口。',
        'When someone is looking for the gate, expanding the ticket costs an extra tap. Let the ticket grow with the text to keep the gate visible.',
      ],
    ],
    cards: [
      [
        ['文字缩放', 'Text scaling'],
        [
          '字号、行距和容器高度共同决定可读性。最大档位要用长文案检查。',
          'Type size, leading and container height interact. Test the longest message at maximum scale.',
        ],
        ['放大后关键信息会被截断吗？', 'Is critical text clipped at large sizes?'],
      ],
      [
        ['布局重排', 'Responsive reflow'],
        [
          '空间不足时改变元素的排列方向，避免靠缩小字或横向滚动补救。',
          'Switch layout direction before shrinking text or forcing horizontal scrolling.',
        ],
        ['放大后主操作还可触达吗？', 'Is the action reachable after scaling?'],
      ],
    ],
    check: ['用户能回到原字号吗？', 'Can people restore the original size?'],
    metric: [
      '把字号拉到 200%，不用点「展开全文」就能找到检票口吗？再用窄屏试一次。',
      'Test the narrowest view at maximum size. Track clipping and extra taps.',
    ],
    source: [
      '文娱设计中心《优酷字体调节能力与长辈模式搭建》',
      'Alibaba Design · Type controls and senior mode',
    ],
    story: [
      '将字体调节的适配问题迁移到出行票面，使用短标签和长地点测试不同字号。',
      'Travel tickets stress-test typography with long place names.',
    ],
  },
  {
    id: 'inbox',
    group: 3,
    related: 'export',
    title: ['六条提醒，要打扰几次？', 'Six events, how many alerts?'],
    desc: [
      '合并重复互动，观察紧急提醒是否被埋住。',
      'Group similar events without burying urgent ones.',
    ],
    task: [
      '生成 5 次点赞和 1 次改签通知。找到改签入口，再处理剩下的互动。',
      'Generate five likes and one change notice. Find the schedule change, then handle the likes.',
    ],
    situations: [
      ['社交互动为主', 'Social activity'],
      ['逐条核对', 'Individual review'],
    ],
    options: [
      ['同类聚合', 'Group likes'],
      ['逐条送达', 'Per event'],
    ],
    reasons: [
      [
        '相同对象的点赞可以合并，改签必须保留独立入口。展开摘要后仍能看见每条互动。',
        'Group likes on the same item and keep the change notice separate. Allow drill-down.',
      ],
      [
        '需要定位每个互动者时，逐条记录可直接打开目标，代价是列表变长。',
        'When reviewing each person, individual items give direct access at the cost of a longer list.',
      ],
    ],
    cards: [
      [
        ['通知聚合', 'Notification grouping'],
        [
          '相似事件按对象与意图分组。需要独立决策的事件即使同时到达也要分开。',
          'Group by object and intent. Keep independent decisions separate even when they arrive together.',
        ],
        ['聚合是否隐藏了需要单独处理的事件？', 'Did grouping hide an independent action?'],
      ],
      [
        ['阅读状态', 'Read state'],
        [
          '看到摘要和处理具体消息不同。明确已读标记会覆盖哪些子项。',
          'Opening a summary differs from acting on each event. Clarify what is marked read.',
        ],
        ['展开摘要会误清未读吗？', 'Does expansion incorrectly clear unread events?'],
      ],
    ],
    check: ['优先通知能否单独定位？', 'Can urgent items be found independently?'],
    metric: [
      '比较打开关键消息前的扫描条数、误清未读的次数和互动遗漏。',
      'Measure items scanned before the urgent notice, accidental clears and missed events.',
    ],
    source: ['《消息通知系统设计》', 'Message notification systems'],
    story: [
      '用同一批模拟事件检验通知合并与重要消息触达之间的张力。',
      'A fixed stream tests grouping against timely delivery.',
    ],
  },
  {
    id: 'feed',
    group: 2,
    related: 'type',
    title: ['资讯流里，先看标题还是图？', 'Headlines or previews?'],
    desc: [
      '给同一组内容换一种信息密度，看看找什么会更快。',
      'Reframe one feed for scanning or visual discovery.',
    ],
    task: [
      '找出图书馆闭馆消息，再切换到寻找夕阳摄影。选择卡片，看自己用了几次尝试。',
      'Find a library closure, then a sunset photograph. Pick a story and check your attempts.',
    ],
    situations: [
      ['快速查消息', 'Scan notices'],
      ['寻找摄影', 'Find a photo'],
    ],
    options: [
      ['标题列表', 'Headlines'],
      ['图片优先', 'Previews'],
    ],
    reasons: [
      [
        '查公告需要快速扫读明确的标题。减少重复标签和大图，能在同一视野展示更多线索。',
        'Scanning notices favors specific titles. Reducing large images frees room for more cues.',
      ],
      [
        '当用户依据画面选内容，预览图本身就是判断信息。单靠标题无法确认画面。',
        'For visual selection, the image is evidence. A title alone may not identify the scene.',
      ],
    ],
    cards: [
      [
        ['信噪比', 'Signal and noise'],
        [
          '同一张图片在查公告时可能分散注意，在找摄影时却不可替代。先定义目标再删减。',
          'The same image can distract from a notice yet be essential for photo selection.',
        ],
        ['删去元素后用户还凭什么判断？', 'Which decision cue survives simplification?'],
      ],
      [
        ['浏览密度', 'Scan density'],
        [
          '屏内可见的条目数要和每一条的可辨性一起考虑。文字过短会让相似内容更难区分。',
          'Balance visible item count with discriminability. Short labels can make two stories ambiguous.',
        ],
        ['相似条目能在打开前被区分吗？', 'Can similar entries be distinguished before opening?'],
      ],
    ],
    check: ['是否把决定性线索藏到了下一页？', 'Are essential cues hidden past the first view?'],
    metric: [
      '打乱条目顺序后重复任务，比较误开率和完成时间，排除记住位置的影响。',
      'Shuffle entries before repeating. Compare wrong opens and time to control for position memory.',
    ],
    source: [
      '《信息降噪在设计中的运用》与 vivo 浏览器新闻阅读案例',
      'Feed signal-to-noise and VMIC news reading',
    ],
    story: [
      '将阅读目标与视觉查找的关系做成两个小任务。图形和资讯均为原创模拟。',
      'Two search tasks apply visual scanning principles to fictional stories.',
    ],
  },
  {
    id: 'empty',
    group: 3,
    related: 'search',
    title: ['页面空了，该把用户送去哪？', 'What belongs in an empty state?'],
    desc: [
      '第一次来和筛选无结果，看起来都空，下一步却不同。',
      'An empty collection and zero matches need different exits.',
    ],
    task: [
      '在首次访问和筛选无结果两种情况下，试着让收藏夹出现内容。',
      'Populate a new collection, then recover a filtered one.',
    ],
    situations: [
      ['还没收藏', 'No saved items'],
      ['条件过严', 'No matches'],
    ],
    options: [
      ['去发现', 'Browse'],
      ['清除筛选', 'Clear filter'],
    ],
    reasons: [
      [
        '从未收藏时，说明内容从哪里来，并提供一次收藏的完整路径。',
        'A first-use empty view needs a source of content and a working save path.',
      ],
      [
        '已有收藏被条件遮住时，保留原始数据，解释范围并提供清除入口。',
        'Explain what is hidden and let people remove the constraint without losing data.',
      ],
    ],
    cards: [
      [
        ['空状态诊断', 'Empty-state diagnosis'],
        [
          '没有数据、没有匹配和加载失败在视觉上相似，能解决它们的动作完全不同。',
          'No data, no matches and load failures look similar but need different remedies.',
        ],
        ['用户知道内容不存在还是暂时看不见吗？', 'Can people tell absent from hidden content?'],
      ],
      [
        ['下一步引导', 'Actionable guidance'],
        [
          '让主按钮处理当前原因，行动成功后展示结果并解释状态变化。',
          'Tie the primary action to the cause and show what changed after success.',
        ],
        ['点击主按钮能走到有结果的页面吗？', 'Does the primary action lead to useful content?'],
      ],
    ],
    check: ['清空筛选会不会误删收藏？', 'Does clearing a filter preserve saved items?'],
    metric: [
      '观察空页到看见第一条内容的步骤数，并追问用户是否误以为资料丢失。',
      'Count steps to useful content and ask whether anything appeared lost.',
    ],
    source: ['Echo《设计规范 · 空数据类》', 'Echo · Empty states'],
    story: [
      '从初始、清空和错误状态的分类出发，比较一个空列表背后的两种事实。',
      'The exercise distinguishes first use from an empty filtered collection.',
    ],
  },
  {
    id: 'hotel',
    group: 2,
    related: 'membership',
    title: ['订酒店，先看低价还是退改？', 'Hotel price or flexibility?'],
    desc: [
      '比较两种房价，让行程变动后的成本也看得见。',
      'Compare two rates before and after a change of plan.',
    ],
    task: [
      '为两晚住宿选方案，再模拟提前一天取消，核对实际损失。',
      'Book two nights and simulate cancellation one day ahead. Compare the cost.',
    ],
    situations: [
      ['行程已定', 'Fixed dates'],
      ['可能改期', 'Uncertain dates'],
    ],
    options: [
      ['总价优先', 'Total first'],
      ['退改优先', 'Policy first'],
    ],
    reasons: [
      [
        '两晚总额直接关系预算。把完整费用放在比较位置，同时保留退改条款。',
        'Compare full two-night cost upfront while keeping the cancellation terms visible.',
      ],
      [
        '不确定能否成行时，先看取消时点和实际损失，再判断多付的差价是否值得。',
        'Show deadlines and losses before asking whether flexibility is worth the premium.',
      ],
    ],
    cards: [
      [
        ['政策可见性', 'Policy visibility'],
        [
          '影响选择的限制在比较时就要出现。提交之后才告知的限制会增加反悔成本。',
          'Show restrictions during comparison, while a different choice is still possible.',
        ],
        ['不可退的限制在选择前是否可见？', 'Is non-refundable status visible before selection?'],
      ],
      [
        ['价格可比性', 'Comparable prices'],
        [
          '用相同入住天数和费用范围展示价格，区分实际应付与取消损失。',
          'Use the same stay length and cost basis. Separate charge from cancellation loss.',
        ],
        ['用户能报出两晚总额和取消成本吗？', 'Can guests state total cost and cancellation loss?'],
      ],
    ],
    check: ['最终确认能再次核对房价规则吗？', 'Can the rate terms be verified before commitment?'],
    metric: [
      '选择后询问取消的实际代价，比较条款误读和用户返回查找次数。',
      'Ask about the cost of cancelling. Track misread terms and backtracking.',
    ],
    source: ['佐小小佐 · MFW UED《马蜂窝酒店预订流程升级》', 'MFW UED · Hotel booking redesign'],
    story: [
      '案例强调在支付前解释酒店政策。这里用虚构酒店与固定取消时点比较两种信息顺序。',
      'The booking case inspired a fictional comparison at a fixed cancellation time.',
    ],
  },
  {
    id: 'plate',
    group: 1,
    related: 'forms',
    title: ['车牌输入，键盘该自己切换吗？', 'Should the keypad switch itself?'],
    desc: [
      '把汉字、字母和数字连起来输入，再试试非标准编号。',
      'Enter a plate, then try a code that breaks the usual pattern.',
    ],
    task: [
      '按样例逐位输入，删掉最后一位再补回。比较需要手动切换字符组的次数。',
      'Enter the sample, remove the last character and retype it. Count manual keyboard changes.',
    ],
    situations: [
      ['固定车牌样例', 'Fixed sample'],
      ['临时编号', 'Temporary code'],
    ],
    options: [
      ['按位切换', 'Auto switch'],
      ['自由切换', 'Manual switch'],
    ],
    reasons: [
      [
        '已知结构时可以预判下一个字符组，让输入连续进行。退格时也要恢复该位对应的字符组。',
        'For a known pattern, advance the keys by position. Backspace should restore the matching group.',
      ],
      [
        '格式例外需要可见的手动入口。过强的自动切换会让操作者反复纠正键盘。',
        'Exceptions need explicit controls. Strong predictions can create repeated corrections.',
      ],
    ],
    cards: [
      [
        ['结构化输入', 'Structured entry'],
        [
          '按业务格式缩小可选字符，减少在键盘上找目标的时间。例外格式需要保留出口。',
          'Constrain likely characters for a known format while allowing exceptions.',
        ],
        ['自动预测错误后，能主动切到别的键组吗？', 'Can someone override a wrong prediction?'],
      ],
      [
        ['输入纠错', 'Correction cost'],
        [
          '退格要同步更新光标、字符组和校验状态，避免改一个字就重输整段。',
          'Update cursor, keys and validation together after a deletion.',
        ],
        ['退格后还保留前面的正确输入吗？', 'Does deletion keep the correct prefix?'],
      ],
    ],
    check: ['键盘输入是否覆盖例外样例？', 'Can the alternate code be entered?'],
    metric: [
      '记录完成两类样例的总点击数、手动切换数和错位字符数。',
      'Compare total taps, manual switches and mismatches across both examples.',
    ],
    source: ['新康众 UED《汽车行业 · 移动输入组件》', 'XKZ UED · Automotive mobile input'],
    story: [
      '原案例关注多套键盘之间的切换。实验使用简化键组与演示编号，不用于校验真实车牌。',
      'A small keypad demonstrates switching costs. It is not a real plate validator.',
    ],
  },
  {
    id: 'offline',
    group: 3,
    related: 'export',
    title: ['断网后，刚写的内容去哪了？', 'Where did my offline draft go?'],
    desc: [
      '断开模拟网络，区分保留草稿、等待发送和送达。',
      'Disconnect and distinguish a draft from a queued or sent message.',
    ],
    task: [
      '离线写一条消息并尝试发送。恢复网络，看看它会不会自动发出去。',
      'Try sending offline. Restore connectivity and see whether the message leaves automatically.',
    ],
    situations: [
      ['普通留言', 'Routine message'],
      ['时效性确认', 'Time-sensitive'],
    ],
    options: [
      ['排队补发', 'Queue'],
      ['重连再确认', 'Reconfirm'],
    ],
    reasons: [
      [
        '已明确要求发送的普通留言可以保留队列，标明等待并允许撤回排队。',
        'A routine message with clear send intent can wait in a visible, cancellable queue.',
      ],
      [
        '“现在出发”过几分钟就可能失效。保留文本并让用户在联网后重新确认。',
        'A message about leaving now may expire. Preserve it but ask again after reconnection.',
      ],
    ],
    cards: [
      [
        ['发送状态', 'Delivery state'],
        [
          '草稿仅存在本地，排队表示等待发送，送达需要明确回执。给三种状态不同文案。',
          'A draft is local, a queue awaits delivery, and receipt requires acknowledgment.',
        ],
        ['用户能判断对方是否已经收到吗？', 'Can senders tell if delivery is confirmed?'],
      ],
      [
        ['时效性', 'Freshness'],
        [
          '重新联网只恢复传输条件。原意是否仍成立，取决于内容和时间。',
          'A restored connection makes delivery possible. Intent may have changed during the outage.',
        ],
        ['重连后过期内容会自动发送吗？', 'Will stale content send on reconnect?'],
      ],
    ],
    check: ['反复重连会不会重复发送？', 'Can repeated reconnects cause duplicates?'],
    metric: [
      '分别统计消息丢失、重复送达和用户不再希望发送的次数。',
      'Track lost text, duplicate receipts and sends no longer wanted.',
    ],
    source: ['Echo《设计规范 · 网络异常类》', 'Echo · Network failures'],
    story: [
      '从断网与恢复的交互设计延伸到消息意愿是否过期。实验只模拟网络，不发送真实消息。',
      'A simulated connection tests expiring intent. No real messages leave the browser.',
    ],
  },
  {
    id: 'sale',
    group: 3,
    related: 'inbox',
    title: ['活动未开场，按钮能做什么？', 'Before a sale starts, what can I do?'],
    desc: [
      '推进模拟时钟，观察提醒、购买与售罄状态。',
      'Advance a simulated sale through reminder, purchase and sold-out states.',
    ],
    task: [
      '按当前时段操作，再推进一个阶段。核对按钮、提醒和实际库存。',
      'Try the current action and advance one phase. Compare reminders, button labels and stock.',
    ],
    situations: [
      ['活动预热', 'Before launch'],
      ['已在售', 'On sale'],
    ],
    options: [
      ['状态联动', 'Follow phase'],
      ['直接购买', 'Buy directly'],
    ],
    reasons: [
      [
        '未开售时提醒是可完成的任务。进入活动后及时切到购买或缺货反馈。',
        'Before release, a reminder is actionable. At launch, switch to purchase or stock feedback.',
      ],
      [
        '商品已可买时减少前置步骤，但仍须在提交时检查库存，也要覆盖售罄状态。',
        'Skip preliminary steps for available items. Recheck inventory at submission and handle sell-out.',
      ],
    ],
    cards: [
      [
        ['触发时机', 'Timing a prompt'],
        [
          '让操作跟随用户当前能够完成的事情。提醒应可取消，不能被误解成预订成功。',
          'Offer an achievable next action. A reminder is reversible and should not imply a reservation.',
        ],
        ['用户能区分设置提醒与锁定库存吗？', 'Is a reminder clearly different from a reservation?'],
      ],
      [
        ['库存反馈', 'Inventory feedback'],
        [
          '展示与执行之间库存可能变化，点击时还要反馈真实结果并给出下一步。',
          'Stock can change after rendering. Confirm the actual outcome when the action runs.',
        ],
        ['最后一件售出后按钮会同步变化吗？', 'Does the action change after the final item sells?'],
      ],
    ],
    check: ['未开售时会产生无效提交吗？', 'Can a premature purchase be submitted?'],
    metric: [
      '观察开场前无效点击和开场后完成任务的步骤，统计误以为已预订的人数。',
      'Track premature taps and post-launch steps. Ask if anyone expected reserved stock.',
    ],
    source: ['《FOGG模型在秒杀会场中的应用》', 'Fogg model in a timed sale'],
    story: [
      '从预热期提醒与开售期行动提炼时机差异。模拟活动不使用真实倒计时或交易。',
      'A simulated sale illustrates timing without real scarcity or transactions.',
    ],
  },
  {
    id: 'membership',
    group: 1,
    related: 'hotel',
    title: ['会员权益，能替我省多少？', 'What is this plan worth to me?'],
    desc: [
      '改变使用次数，比较权益列表和按次估算的差别。',
      'Change visit frequency and compare benefits with a personal estimate.',
    ],
    task: [
      '月费 18 元，每次最多省 4 元，每月限 6 次。试算不同使用次数，找出何时能省回月费。',
      'A plan costs ¥18 and saves ¥4 per eligible use, capped at six. Find where savings exceed cost.',
    ],
    situations: [
      ['初次了解', 'First look'],
      ['估算价值', 'Estimate value'],
    ],
    options: [
      ['权益清单', 'Benefits'],
      ['用量试算', 'Calculator'],
    ],
    reasons: [
      [
        '还不了解规则时，先把适用条件、上限和价格放在一起。不要替用户预设高频使用。',
        'Explain eligibility, limits and cost before projecting a usage pattern.',
      ],
      [
        '用户能估计用量时，按实际次数给出扣除月费后的差额，避免用最高优惠代替个人收益。',
        'When usage is known, show the net after fees and apply the cap instead of promising the maximum.',
      ],
    ],
    cards: [
      [
        ['价值表达', 'Value framing'],
        [
          '权益总额和用户能用上的金额不同。把算式、封顶和未覆盖的支出分开表达。',
          'Separate advertised benefits from attainable savings. Show the calculation and cap.',
        ],
        ['试算会超出使用上限吗？', 'Does the projection exceed the cap?'],
      ],
      [
        ['默认假设', 'Default assumptions'],
        [
          '低频和高频用户的决策可能相反。默认值要允许改，也应能看到不划算的情况。',
          'Different frequencies can reverse a choice. Let people change defaults and see negative returns.',
        ],
        ['零次使用时是否仍显示月费？', 'Does the plan still charge for zero use?'],
      ],
    ],
    check: ['费用和权益是否按相同周期比较？', 'Do cost and benefits cover the same period?'],
    metric: [
      '请用户解释第 5 次与第 7 次使用的差别，观察是否忽视封顶。',
      'Ask how the fifth and seventh uses differ. Track overlooked caps.',
    ],
    source: [
      '《浅谈付费会员模式中设计机会点》与百度文库会员体验优化案例',
      'Membership touchpoints and Baidu Wenku case',
    ],
    story: [
      '从会员价值理解的痛点构造简单试算。示例价格及权益均为虚构。',
      'Fictional benefits and pricing test how clearly personal value is communicated.',
    ],
  },
  {
    id: 'services',
    group: 2,
    related: 'pickup',
    title: ['找上门服务，谁应该排第一？', 'Which provider should rank first?'],
    desc: [
      '把“评价高”和“现在能来”放进同一个决策。',
      'Compare high ratings with near-term availability.',
    ],
    task: [
      '选一位师傅，在两小时内处理漏水。再把需求改成周末安装，看看首选是否变化。',
      'Pick someone for a leak within two hours, then schedule a weekend installation.',
    ],
    situations: [
      ['紧急维修', 'Urgent repair'],
      ['周末安装', 'Weekend install'],
    ],
    options: [
      ['可约优先', 'Earliest'],
      ['口碑优先', 'Best rated'],
    ],
    reasons: [
      [
        '先排除两小时内无法上门的服务。再比较费用与评价，对紧急任务更有用。',
        'Apply the two-hour constraint before comparing price and ratings.',
      ],
      [
        '都能预约周末时，再根据评价和样本量判断可靠程度，并让用户核对费用。',
        'When all have weekend slots, compare ratings with review counts and check the fee.',
      ],
    ],
    cards: [
      [
        ['硬性条件', 'Hard constraints'],
        [
          '先判断候选能不能完成任务，再按偏好排序。好评不能补救错过截止时间。',
          'Verify eligibility before ranking preferences. High ratings cannot undo a missed deadline.',
        ],
        [
          '不满足时段要求的候选能被识别吗？',
          'Can users spot providers outside the required window?',
        ],
      ],
      [
        ['证据权重', 'Evidence weight'],
        [
          '分数应配上评价数量与相关服务类型，便于比较同等条件下的选择。',
          'Pair scores with sample size and service type for meaningful comparisons.',
        ],
        ['评分是否带有评价样本量？', 'Do ratings include counts?'],
      ],
    ],
    check: [
      '选择后能再次核对预约时段和费用吗？',
      'Can people confirm the slot and charge after choosing?',
    ],
    metric: [
      '在相同供给下比较错约率、回退次数和找到首个可用服务所需时间。',
      'Compare wrong bookings, backtracking and time to the first eligible provider.',
    ],
    source: ['58UXD《如何利用场景化设计提升用户决策效率》', '58UXD · Local-service decisions'],
    story: [
      '将本地服务的可服务状态与评价层级转化为两次排序任务，商家均为模拟。',
      'Two fictional rankings test availability and review visibility.',
    ],
  },
]
