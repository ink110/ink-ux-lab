// Each source names the design note behind an original fictional task.
// Each card holds a term, explanation, check, everyday question and concrete example.
function lesson(
  id,
  audience,
  group,
  related,
  source,
  title,
  question,
  task,
  situations,
  options,
  reasons,
  cards,
  check,
  metric,
  story,
) {
  return {
    id,
    audience,
    group,
    related,
    source,
    title,
    question,
    desc: question,
    task,
    situations,
    options,
    reasons,
    cards,
    check,
    metric,
    story,
  }
}
export const psychology = [
  lesson(
    'grouping',
    1,
    2,
    'selection',
    ['格式塔 7 大原则 · 接近法则', 'Gestalt · Proximity'],
    ['哪件包裹属于林夏？', 'Which parcel is Lin’s?'],
    ['拣货看编号，发货看收件人，怎么排更好找？', 'Scan by code or check by recipient?'],
    [
      '按任务单选包裹，再核对收件人。换一个场景，看同样六件货怎么排更顺手。',
      'Select a parcel from the job slip and verify the name. Switch tasks with the same six parcels.',
    ],
    [
      ['按尾号拣货', 'Pick by number'],
      ['按收件人复核', 'Verify by name'],
    ],
    [
      ['按编号平铺', 'By number'],
      ['收件人分组', 'By recipient'],
    ],
    [
      [
        '编号从小到大排，拿着面单就能一路往下找。按人拆开后，连续的编号会散到各组。',
        'Ascending numbers make a label easy to locate. Grouping by person breaks that order.',
      ],
      [
        '把同一人的包裹放在一起，收件人写在组首。两个相似的名字仍要靠手机号尾号核对。',
        'Group parcels by name and verify similar names with the last four phone digits.',
      ],
    ],
    [
      [
        ['接近法则', 'Proximity'],
        [
          '相近的物件容易被看成一组。让组内间距小于组间距，并用标题明确边界。',
          'Keep related items close and separate groups with space and explicit headings.',
        ],
        ['组内和组间的间距能区分吗？', 'Is spacing tighter within groups?'],
        ['这两件是同一个人的吗？', 'Do these belong together?'],
        [
          '把林夏的两件货放在同一张面单下面，交接时就能一次指认两件。',
          'Placing both of Lin’s parcels under one label makes the handoff easier to verify.',
        ],
      ],
      [
        ['辨别线索', 'Distinguishing cues'],
        [
          '分组依据不同，容易看错的字段也不同。把核验字段放在选择点附近。',
          'Place a second identifier where the choice happens.',
        ],
        ['同名订单能用另一个字段核验吗？', 'Can similar names be disambiguated?'],
        ['名字只差一个字怎么办？', 'What if names look alike?'],
        [
          '林夏与林霞同音。把手机尾号和姓名写在一起，少一次翻看详情的操作。',
          'Similar names can be checked against the phone suffix without opening details.',
        ],
      ],
    ],
    ['切换任务后，排序还适合现在的找法吗？', 'Does the sort still match the task?'],
    [
      '分别用尾号和姓名找件，记录每次点错的件数。换一组数据再试，排除记住答案的影响。',
      'Count wrong picks for each task, then repeat with fresh data.',
    ],
    [
      '分拣员手里有编号，取件人常常只说姓名。同一批货需要两种查找顺序。',
      'A sorter has a number. A customer often gives a name. The useful order changes.',
    ],
  ),
  lesson(
    'signals',
    1,
    3,
    'gaps',
    ['信息降噪在设计中的运用 · 视觉搜寻', 'Signal and noise · Visual search'],
    ['九个站点，先处理哪一个？', 'Which station needs attention?'],
    ['最忙的站点和最晚的站点是同一个吗？', 'Is the busiest site also the latest?'],
    [
      '值班时要么找积压最多的站点，要么处理超时。点开一个站点，看你用的线索是否合适。',
      'Pick the site with the biggest queue or the longest delay, then inspect its details.',
    ],
    [
      ['比积压量', 'Compare queues'],
      ['找超时', 'Spot delays'],
    ],
    [
      ['等权展示', 'Equal weight'],
      ['突出超时', 'Flag delays'],
    ],
    [
      [
        '容量评估需要横向比较。统一的条形刻度能看出谁的积压最多，红色超时标志容易分走注意力。',
        'Use bars with a shared scale to compare queues. An unrelated alert can distract.',
      ],
      [
        '值班要找超过 15 分钟的记录。文字、图标和底色同时提示，避免只靠颜色。',
        'Flag waits over 15 minutes with text and an icon as well as color.',
      ],
    ],
    [
      [
        ['视觉显著性', 'Visual salience'],
        [
          '差异明显的元素容易吸引注意。优先给需要采取行动的例外留出区别。',
          'Reserve strong visual differences for exceptions that require action.',
        ],
        ['最显眼的信号指向当前任务吗？', 'Does the strongest signal match the task?'],
        ['红色那格一定最重要吗？', 'Is the red cell important?'],
        [
          '队列最长的站点可能处理很快。如果要救急，先看等待时间。',
          'The biggest queue might be moving quickly. When triaging, check the wait.',
        ],
      ],
      [
        ['共同尺度', 'Common scale'],
        [
          '同样宽的条形应对应同样的量。比较前统一单位和起点。',
          'Identical bar lengths should mean the same thing. Keep units and origins aligned.',
        ],
        ['九个站点共用同一量程吗？', 'Do sites share a scale?'],
        ['两根一样长的条代表一样多吗？', 'Same length, same queue?'],
        [
          '每格都按一百单画满，八十六单和四十三单就能直接比较。',
          'With a fixed maximum of 100 orders, 86 is visibly twice 43.',
        ],
      ],
    ],
    ['去掉颜色后还能识别超时吗？', 'Can a delay be spotted without color?'],
    [
      '切换任务后，记录第一次选择是否正确。不要把颜色当成唯一的告警信号。',
      'Measure the first choice after a task switch, including a grayscale trial.',
    ],
    [
      '运营看板常同时服务调度和排障。紧急程度要由当下要做的事决定。',
      'A dashboard can support both dispatch and incident response. Each has a different priority.',
    ],
  ),
  lesson(
    'defaults',
    1,
    3,
    'access',
    ['默认效应如何影响用户决策', 'Default effect'],
    ['上次给了编辑权，这次也给？', 'Reuse the last permission?'],
    ['邀请外部同事时，沿用上次权限安全吗？', 'Should guests inherit the last role?'],
    [
      '模拟邀请一位协作者。读清楚任务，确认对方最终能做什么，再试试切换身份。',
      'Invite a collaborator. Check what the recipient can actually do, then switch identity.',
    ],
    [
      ['同组编辑', 'Team editor'],
      ['外部审稿', 'External review'],
    ],
    [
      ['沿用上次', 'Reuse last'],
      ['主动选择', 'Explicit choice'],
    ],
    [
      [
        '同岗位连续录入时可复用上次的编辑权限，但必须露出当前角色和修改入口。',
        'For repeated internal invitations, keep the previous role visible and editable.',
      ],
      [
        '外部审稿只需要评论。要求主动选角色，提交前说明哪些操作会被开放。',
        'Ask explicitly for external reviewers. Show exactly which actions a role allows.',
      ],
    ],
    [
      [
        ['默认效应', 'Default effect'],
        [
          '预先选中的选项可能被直接接受。涉及授权时，沿用旧值要有明确边界。',
          'A preselection can be accepted without review. Limit reuse for sensitive decisions.',
        ],
        ['换成外部身份后是否清除旧权限？', 'Are old rights cleared for a guest?'],
        ['上次选的还合适吗？', 'Is last time still right?'],
        [
          '昨天邀请的是写稿人，今天是外部审稿人。沿用编辑权限会让他也能改原稿。',
          'Yesterday’s writer could edit. An outside reviewer needs comments only.',
        ],
      ],
      [
        ['最小权限', 'Least privilege'],
        [
          '从任务需要反推可执行的动作，检查多给和少给的能力。',
          'Map each task to necessary actions. Check for excessive and missing rights.',
        ],
        ['角色说明有写能否修改原稿吗？', 'Does the role explain edit rights?'],
        ['能看就能改吗？', 'Can a viewer make edits?'],
        [
          '只读者能核对内容，评论者能提意见，编辑者可以直接改动正文。',
          'A viewer reads, a commenter leaves feedback and an editor changes the draft.',
        ],
      ],
    ],
    ['发出邀请后能收回或重新配置吗？', 'Can an invitation be revoked?'],
    [
      '分别统计多给编辑权和少给评论权的次数。角色切换后再检查一次。',
      'Count excessive edits and missing comment access separately.',
    ],
    [
      '记住偏好能减少重复操作，也可能把一个人的权限误给另一个人。这里的邀请只在模拟页面生效。',
      'Remembering a role can save time or pass a privilege to the wrong person. Invitations are simulated.',
    ],
  ),
  lesson(
    'decoy',
    2,
    2,
    'membership',
    ['诱饵效应 · 选项与比较基准', 'Attraction effect · Choice sets'],
    ['多一个套餐，你会改主意吗？', 'Does a third plan change your pick?'],
    [
      '多出一个同价的小套餐，大套餐就更值吗？',
      'Does another plan make the larger one a better buy?',
    ],
    [
      '先选能装下相册的套餐，再加入第三档。看看自己的选择有没有变，以及每月多付了多少。',
      'Choose enough space for the album. Add the third plan and check the difference in monthly cost.',
    ],
    [
      ['只需 40 GB', 'Need 40 GB'],
      ['要存 160 GB', 'Need 160 GB'],
    ],
    [
      ['按需比较', 'Fit first'],
      ['展示单价', 'Unit cost'],
    ],
    [
      [
        '40 GB 用基础档就够。只比较每 GB 价格，容易忽略每月多花的钱。',
        'The basic tier fits 40 GB. A unit price can hide a higher bill.',
      ],
      [
        '两档都够用时，对比容量和月费。相同价格下，容量更小的一档没有额外好处。',
        'Compare cost and storage for qualifying plans. At the same price, less space adds no benefit here.',
      ],
    ],
    [
      [
        ['诱饵效应', 'Decoy effect'],
        [
          '加入一项明显弱于某个方案的选择，可能改变另外两项的吸引力。一次点击不能证明偏好受影响。',
          'An inferior alternative can shift comparisons. One choice cannot establish that effect.',
        ],
        ['是否有同价却全面更差的档位？', 'Is one tier strictly worse at the same price?'],
        ['价格没变，怎么突然想升级？', 'Why upgrade at the same prices?'],
        [
          '当 180 GB 和 200 GB 都卖 18 元，你可能只比较这两档，忘了 6 元那档也够用。',
          'A 180 GB tier at ¥18 can draw attention to the 200 GB tier and away from a cheaper fit.',
        ],
      ],
      [
        ['需求基准', 'Need baseline'],
        [
          '先确定必须满足的用量，再比较够用方案的支出。',
          'Set the required capacity first, then compare qualifying prices.',
        ],
        ['是否能看出最低够用的月费？', 'Is the lowest sufficient price clear?'],
        ['买了便宜的容量，省钱了吗？', 'Does a lower rate save money?'],
        [
          '用量只有 40 GB 时，从 6 元换到 18 元，每月账单仍多 12 元。',
          'For a 40 GB album, moving from ¥6 to ¥18 still adds ¥12 to the monthly bill.',
        ],
      ],
    ],
    [
      '移除第三档后，初选与复选能对照吗？',
      'Can you compare picks with and without the third plan?',
    ],
    [
      '保留第一次选择，添加第三档后再选一次。观察达标情况与差价，不用单次体验推断人群行为。',
      'Keep the first pick, then add a third option. Compare fit and cost without generalizing.',
    ],
    [
      '这里所有套餐只有容量不同，故意放入同价低配档，练习识别比较陷阱。',
      'The plans differ only in space. The weaker tier helps you spot a misleading comparison.',
    ],
  ),
  lesson(
    'wallet',
    2,
    1,
    'hotel',
    ['常用设计模型 · 心理账户', 'Design models · Mental accounting'],
    ['只付了 4 元，咖啡就只花了 4 元？', 'Did that coffee cost just ¥4?'],
    ['赠券和自己充的钱，抵扣后一样吗？', 'Is a gift the same as prepaid credit?'],
    [
      '用 20 元抵扣一杯 24 元的咖啡，猜一猜自己一共花了多少钱，再打开明细。',
      'Apply ¥20 to a ¥24 drink. Guess your own cost, then inspect the receipt.',
    ],
    [
      ['店家赠券', 'Gift voucher'],
      ['个人储值', 'Prepaid balance'],
    ],
    [
      ['本次付款', 'Due now'],
      ['拆分来源', 'By source'],
    ],
    [
      [
        '无门槛赠券由商家承担。本次自付 4 元，在结算时突出应付金额即可。',
        'The shop funds the voucher. Show the ¥4 charge at checkout.',
      ],
      [
        '储值余额来自你以前充的钱。把余额消耗与补付金额并列，才能看懂总支出。',
        'Prepaid funds are yours. Show both the balance used and the new charge.',
      ],
    ],
    [
      [
        ['心理账户', 'Mental accounting'],
        [
          '人们可能按资金来源把钱分开看。设计应说明资金从哪里来、去了哪里。',
          'People may treat money differently by source. Clarify where each amount came from.',
        ],
        ['储值和赠金有分开写吗？', 'Are purchased and gifted funds distinct?'],
        ['余额用掉也算花钱吗？', 'Does spending a balance count?'],
        [
          '昨天充了 20 元，今天补了 4 元。这一杯消耗的个人资金合计 24 元。',
          'Using ¥20 of your own preload plus ¥4 today consumes ¥24 of personal funds.',
        ],
      ],
      [
        ['账单拆分', 'Itemized receipt'],
        [
          '把商品价、商家承担、余额支付和新增付款分别列出，避免重复计入。',
          'Separate retail price, gifts, balance payments and new charges to avoid double counting.',
        ],
        ['明细相加能对上原价吗？', 'Do the amounts reconcile?'],
        ['扣了 20 元就是优惠吗？', 'Is every deduction a discount?'],
        [
          '同样少刷 20 元，商家送的券才是这两种情形中的优惠。',
          'Both reduce the new charge by ¥20. Only the shop voucher is a discount here.',
        ],
      ],
    ],
    ['小票能核对个人资金的总消耗吗？', 'Can the receipt explain total personal cost?'],
    [
      '分别问“现在支付多少”和“共用掉自己多少钱”，看回答是否混在一起。',
      'Ask separately about the immediate payment and the total personal cost.',
    ],
    [
      '模拟抵扣不连接支付。假定储值没有赠金，店家券无需购买，没有额外条件。',
      'No payment is taken. The voucher is free and the prepaid balance has no bonus.',
    ],
  ),
  lesson(
    'ending',
    2,
    3,
    'offline',
    ['峰终定律 · 服务结束体验', 'Peak-end rule · Service endings'],
    ['报失成功，行李找到了吗？', 'Reported or recovered?'],
    ['看到成功提示，下一步该等还是去领？', 'After success, wait or collect?'],
    [
      '提交行李报失单，读完回执再选下一步。如果判断错了，回看状态和领取凭证。',
      'File a lost bag report. Read the receipt and choose what to do next.',
    ],
    [
      ['现场已领回', 'Already collected'],
      ['仍在查找', 'Still searching'],
    ],
    [
      ['简短确认', 'Confirmation'],
      ['进度回执', 'Trackable receipt'],
    ],
    [
      [
        '已经拿回实物时，明确写出“已领回”就能结束流程。',
        'Once the bag is physically returned, a concise confirmation closes the task.',
      ],
      [
        '登记成功只意味着收到请求。留下单号、反馈时间和查询入口，用户离开页面后也知道该怎么做。',
        'Acceptance only starts a search. Give a reference, next update and a way to check.',
      ],
    ],
    [
      [
        ['峰终定律', 'Peak-end rule'],
        [
          '人们回忆经历时，强烈的时刻和结尾可能格外突出。收尾要交代事实，避免用庆祝遮盖未完成的事。',
          'Intense moments and endings may stand out in memory. State what actually happened at the end.',
        ],
        ['回执有没有区分受理和办结？', 'Does the receipt distinguish acceptance from completion?'],
        ['绿色对勾代表哪件事完成了？', 'What did the check confirm?'],
        [
          '柜台登记成功时，包可能还没找到。看到单号后应该能查到下一次反馈。',
          'A filed report does not mean the bag has been found. A reference should lead to the next update.',
        ],
      ],
      [
        ['后续行动', 'Next action'],
        [
          '让用户知道由谁继续处理，什么时候回来，以及到哪里查询。',
          'State who acts next, when to return and how to track the case.',
        ],
        ['用户离开页面后能继续查询吗？', 'Can the user check again later?'],
        ['关掉页面后还能查吗？', 'Can I check again later?'],
        [
          '保存报失编号和下一次更新时间，等候时就不必重新描述行李。',
          'Keep a reference and a promised update so you do not need to describe the lost bag all over again.',
        ],
      ],
    ],
    ['未办结时有下一次反馈的时间吗？', 'Is a pending update time available?'],
    [
      '读完回执后说出当前状态和下一步。再隔一会儿复述，看是否把登记当成找回。',
      'Ask for the status and next step immediately and again later.',
    ],
    [
      '把服务结束时的感受和任务完成情况分开核对。这个案例只测量用户能否判断下一步。',
      'Separate the feeling of closure from completion. This exercise checks the next action only.',
    ],
  ),
]
