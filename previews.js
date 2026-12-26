// Each illustration is a compact, non-interactive view of its own exercise.
export function poster(i, en = false) {
  const t = (zh, eng) => (en ? eng : zh)
  const dark = '#151b2d',
    mute = '#59647a',
    light = '#ebeff8',
    blue = '#264ff5'
  const box = (x, y, w, h, c = '#fff', r = 6) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    c +
    '"/>'
  const text = (str, x, y, size = 15, c = dark, weight = 500, anchor = 'start') =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="' +
    anchor +
    '" font-size="' +
    size +
    '" fill="' +
    c +
    '" font-weight="' +
    weight +
    '">' +
    str +
    '</text>'
  const line = (d, col = '#dce2f0', w = 1) =>
    '<path d="' +
    d +
    '" fill="none" stroke="' +
    col +
    '" stroke-linecap="round" stroke-linejoin="round" stroke-width="' +
    w +
    '"/>'
  const badge = (str, x, y, w, c = blue, fg = 'white') =>
    box(x, y, w, 29, c, 6) + text(str, x + w / 2, y + 19, 13.5, fg, 600, 'middle')
  const split = (title, tag, content) =>
    text(title, 75, 76, 16, dark, 600) +
    text(tag, 305, 76, 14, blue, 600, 'end') +
    line('M75 89H305') +
    content
  const pair = (left, right, col = blue, y = 125) =>
    text(left, 76, y, 15, mute) + text(right, 304, y, 16, col, 600, 'end')
  const rows = (a, b, c, d) => pair(a, b, dark, 112) + pair(c, d, blue, 142)
  const check = (x, y, on = true) =>
    box(x, y, 17, 17, on ? blue : light, 4) +
    (on ? line('M' + (x + 4) + ' ' + (y + 8) + 'l3 3 6-6', '#fff', 2) : '')
  const miniTable = [0, 1]
    .map(
      (k) =>
        check(76, 98 + 29 * k) +
        text('#IN-' + (1852 + k), 104, 112 + 29 * k) +
        text(k ? '¥896' : '¥256', 303, 112 + 29 * k, 15, dark, 500, 'end'),
    )
    .join('')
  const card = (name, amount, title, value, accent) =>
    split(
      name,
      amount,
      text(title, 75, 124, 15, mute) + text(value, 303, 128, 23, accent || blue, 620, 'end'),
    )
  const deck = (n, topic, section) => {
    const color = ['#244ce3', '#08665f', '#5634ad'][n]
    const mark = Array.from({ length: 3 }, (_, j) => {
      const x = 234 + j * 20
      const fill = ['#ffffff50', '#ffffff95', '#fff'][j]
      return n === 0
        ? `<path d="M263 ${123 - j * 14}l34 -16 -34 -16 -34 16Z" fill="${fill}"/>`
        : n === 1
          ? box(x, 107 - 14 * j, 15, 24 + 14 * j, fill, 2)
          : `<path d="M${x - 9} 76h16l14 22 -14 22h-16l14-22Z" fill="${fill}"/>`
    }).join('')
    return (
      box(58, 46, 264, 116, color, 12) +
      text('01 / 06', 76, 73, 13, '#eff4ff') +
      text('PPTX', 304, 73, 12, '#eff4ff', 600, 'end') +
      text(topic, 76, 106, 18, '#fff', 650) +
      text(section, 76, 139, 13, '#f1f5ff') +
      mark
    )
  }
  const frames = [
    () => split(t('订单列表', 'Orders'), t('已选 4 / 12', '4 of 12 selected'), miniTable),
    () =>
      split(
        t('配送规则', 'Shipping rule'),
        '01 / 02',
        text(t('发货仓库', 'Warehouse'), 76, 111, 13, mute) +
          box(75, 119, 145, 32, light) +
          text(t('上海一仓', 'Shanghai 01'), 84, 140, 14) +
          badge(t('下一步', 'Next'), 228, 120, 77),
      ),
    () =>
      text(t('订单列表', 'Orders'), 76, 77, 15, dark, 600) +
      text('#IN-1852', 76, 110, 14, mute) +
      box(67, 120, 100, 30, light) +
      text('#IN-1853', 76, 140, 14, blue, 600) +
      box(176, 46, 146, 116, '#eaf0ff', 9) +
      line('M176 47V161') +
      text(t('订单详情', 'Details'), 192, 74, 14) +
      text('¥896', 192, 111, 26, dark, 650) +
      text(t('下一条 →', 'Next →'), 192, 141, 14, blue, 600),
    () =>
      split(
        t('订单筛选', 'Order filters'),
        t('清空', 'Clear'),
        badge(t('华东 ×', 'East ×'), 75, 106, 68, light, blue) +
          badge(t('待发货 ×', 'Pending ×'), 149, 106, 85, light, blue) +
          badge(t('查询', 'Find'), 240, 106, 65),
      ),
    () =>
      split(
        'products.csv',
        t('1,000 条', '1,000 rows'),
        box(76, 102, 230, 9, '#df6b28') +
          box(76, 102, 225, 9, blue) +
          pair(t('缺少商品编号', 'Missing IDs'), '17', '#ad460f', 141),
      ),
    () =>
      split(
        t('春季企划', 'Spring plan'),
        '',
        box(70, 101, 240, 43, '#152039') +
          text(t('已移至回收站', 'In Trash'), 82, 128, 15, 'white') +
          text(t('撤销', 'Undo'), 295, 128, 16, '#b5ceff', 600, 'end'),
      ),
    () =>
      split(
        t('零件查询', 'Part lookup'),
        'S2',
        rows(t('适配车型', 'Vehicle'), 'S2', t('匹配结果', 'Match'), t('空调滤芯', 'Air filter')),
      ),
    () =>
      split(
        t('采购单', 'Purchase order'),
        '¥800',
        rows(
          t('主管', 'Manager'),
          t('已签批', 'Signed'),
          t('财务', 'Finance'),
          t('退回补发票', 'Invoice needed'),
        ),
      ),
    () =>
      text(t('每日订单', 'Daily orders'), 75, 74, 15, dark, 600) +
      line('M78 130L134 103M246 91L301 141', blue, 3) +
      [24, 36, '?', 42, 18]
        .map((v, n) =>
          text(
            v,
            78 + 56 * n,
            [121, 94, 123, 82, 132][n],
            14,
            n === 2 ? '#ca5311' : dark,
            600,
            'middle',
          ),
        )
        .join('') +
      line('M190 86v19m0 27v14', '#ee914c', 2),
    () =>
      split(
        t('导出报表', 'Export report'),
        t('只读', 'Read only'),
        text(t('当前账号没有权限', 'Access required'), 76, 124, 14, mute) +
          badge(t('申请权限', 'Request'), 222, 105, 83),
      ),
    () =>
      split(
        t('分配库存', 'Allocation'),
        t('合计 100', 'Total 100'),
        rows(t('东仓', 'East'), '60  →  50', t('西仓', 'West'), '40  →  50'),
      ),
    () =>
      split(
        t('后台任务', 'Background'),
        t('导出完成', 'Ready'),
        text('orders.csv', 76, 124, 16, dark, 600) + badge(t('下载', 'Download'), 214, 105, 91),
      ),
    () =>
      split(
        t('海湾展馆', 'Bay Hall'),
        t('接驾点', 'Pick-up'),
        badge(t('A  北门', 'A  North'), 76, 106, 105) +
          badge(t('B  南门', 'B  South'), 194, 106, 110, light, dark),
      ),
    () =>
      box(73, 59, 234, 32, light) +
      text(t('海', 'sea'), 86, 80, 16, dark, 550) +
      line('M112 65v20', blue, 1.7) +
      text(t('海岸书店', 'Seaside Books'), 80, 116, 15) +
      text(t('海风咖啡', 'Sea Café'), 80, 142, 15, mute),
    () =>
      split(
        'G204',
        '08:30',
        text(t('海岸北站', 'Coast North'), 76, 124, 18, dark, 620) +
          text(t('检票口 …', 'Gate …'), 305, 126, 20, blue, 600, 'end'),
      ),
    () =>
      split(
        t('消息中心', 'Inbox'),
        t('6 条未读', '6 unread'),
        rows(t('收到点赞', 'Likes'), '5', t('车票改签', 'Ticket change'), '1'),
      ),
    () =>
      split(
        t('今日资讯', 'Today'),
        '',
        text(t('周六图书馆闭馆维护', 'Library closed Saturday'), 76, 114, 16, dark, 600) +
          text(t('海边散步日记 · 上', 'Coast walk · I'), 76, 141, 14, mute),
      ),
    () =>
      split(
        t('收藏夹', 'Saved'),
        t('0 条', '0 results'),
        text(t('没有匹配结果', 'No matches'), 75, 125, 15, mute) +
          badge(t('清除筛选', 'Clear filters'), 201, 106, 104),
      ),
    () =>
      split(
        t('两晚总价', 'Two nights'),
        '',
        rows(t('不可退订', 'Non-refundable'), '¥680', t('提前一天可退', '1-day refund'), '¥780'),
      ),
    () =>
      split(
        t('输入车牌号', 'License plate'),
        '',
        Array.from('沪A123', (x, k) =>
          badge(x, 76 + k * 47, 106, 39, k === 4 ? blue : light, k === 4 ? 'white' : dark),
        ).join(''),
      ),
    () =>
      split(
        t('本地对话', 'Local chat'),
        t('已离线', 'Offline'),
        text(t('正在排队', 'Queued'), 77, 123, 14, mute) +
          badge(t('谢谢推荐', 'Thanks!'), 189, 105, 116),
      ),
    () =>
      split(
        t('随行杯', 'Travel cup'),
        '¥39',
        text(t('10:00 开售', 'Starts 10:00'), 76, 124, 16) +
          badge(t('设置提醒', 'Remind me'), 204, 105, 101),
      ),
    () =>
      card(
        t('月度会员', 'Monthly plan'),
        '¥18',
        t('使用 6 次，净省', 'Net at 6 uses'),
        '+¥6',
        '#067248',
      ),
    () =>
      split(
        t('上门预约', 'Home service'),
        t('两小时内', 'Within 2 h'),
        rows('A　★ 4.6', t('45 分钟', '45 min'), 'B　★ 4.9', t('210 分钟', '210 min')),
      ),
    () =>
      split(
        t('首次入会', 'First visit'),
        'A / B',
        rows(
          t('云会 A', 'Cloud A'),
          t('下载客户端', 'Install app'),
          t('连线 B', 'Meet B'),
          t('浏览器直达', 'Join online'),
        ),
      ),
    () =>
      card(t('付款转化率', 'View to pay'), t('本期', 'Current'), t('上期 30%', 'Prior 30%'), '24%'),
    () =>
      split(
        t('访谈招募', 'Recruitment'),
        '',
        rows(
          t('目标门店', 'Restaurants'),
          t('2 至 5 家分店', '2–5 sites'),
          t('任务', 'Task'),
          t('跨店调班', 'Shift swaps'),
        ),
      ),
    () =>
      split(
        t('车票信息层级', 'Ticket hierarchy'),
        'A / B',
        text('A    G204   08:30', 76, 112, 14, mute) +
          text('B    08:30', 76, 143, 21, blue, 600) +
          text('G204', 204, 142, 14),
      ),
    () =>
      deck(0, t('产品升级汇报', 'Product update'), t('旧版问题与设计取舍', 'Design trade-offs')),
    () =>
      deck(1, t('年度工作总结', 'Annual review'), t('目标、结果与差距', 'Goals, results, gaps')),
    () => deck(2, t('晋升答辩', 'Promotion case'), t('个人贡献与团队复用', 'Impact and adoption')),

    () =>
      split(
        t('夜班交接', 'Shift change'),
        t('需求澄清', 'Brief'),
        box(76, 98, 153, 24, '#edf2ff', 7) +
          text(t('想加一张大屏', 'Add a dashboard'), 86, 115, 14, blue) +
          box(115, 128, 188, 24, '#e1f6ee', 7) +
          text(t('要解决的具体问题是？', 'Which problem?'), 127, 145, 14, '#076051'),
      ),
    () =>
      split(
        t('可用 10 人天', '10 days available'),
        '',
        [135, 120, 40]
          .map(
            (x, j) =>
              box(76, 99 + 19 * j, x, 12, ['#3159ec', '#13a28e', '#c3cce2'][j], 4) +
              text(['135', '120', '40'][j], 302, 110 + 19 * j, 13, dark, 600, 'end'),
          )
          .join(''),
      ),
    () =>
      split(
        t('交付排期', 'Timeline'),
        '06 / 08',
        [0, 1, 2, 3, 4, 5, 6]
          .map((j) => box(76 + j * 33, 97, 28, 55, j > 4 ? '#edf1fa' : '#f3f6fd', 3))
          .join('') +
          box(76, 99, 75, 13, blue, 4) +
          box(151, 117, 103, 13, '#14a389', 4) +
          box(238, 135, 65, 13, '#e17945', 4),
      ),
    () =>
      split(
        t('评审纪要', 'Review log'),
        t('已采纳', 'Accepted'),
        check(76, 99) +
          text(t('保留快速开通', 'Keep quick setup'), 104, 113, 15, dark) +
          check(76, 128, false) +
          text(t('补充完整数据', 'Confirm the data'), 104, 142, 15, mute),
      ),
    () =>
      split(
        t('反馈原文', 'Feedback'),
        t('导出', 'Export'),
        text(t('“导出后一直转圈”', '“Export keeps spinning”'), 76, 127, 17, dark, 550),
      ),
    () => card(t('独立完成率', 'Task success'), '50%', t('用时中位数', 'Median time'), '27 s'),
    () =>
      box(72, 64, 107, 80, '#fff') +
      text('Aa', 89, 122, 44, '#000', 600) +
      box(190, 60, 116, 88, '#000') +
      text('Aa', 217, 121, 44, '#fff', 600),
    () =>
      split(
        t('按钮宽度', 'Button width'),
        'ZH / EN',
        badge('确认订单', 76, 105, 100) + badge('Confirm order', 184, 105, 123),
      ),
    () =>
      card(
        t('组件复用', 'Components'),
        t('替换建议', 'Audit'),
        t('可替换实例', 'Replaceable'),
        '47',
      ),
    () =>
      split(
        t('异常状态', 'Edge states'),
        '',
        check(76, 98) +
          text(t('连续提交两次', 'Double submit'), 104, 112) +
          check(76, 127, false) +
          text(t('提交后超时', 'Timeout'), 104, 141),
      ),
    () =>
      split(
        t('还原走查', 'Design QA'),
        'A / B',
        badge(t('确认', 'Confirm'), 76, 105, 100) +
          box(201, 105, 104, 29, '#456bcc', 14) +
          text(t('确认', 'Confirm'), 253, 124, 14, 'white', 600, 'middle') +
          line('M190 93V152', '#202a44', 2),
      ),
    () =>
      split(
        t('订单导出', 'Export orders'),
        '',
        rows(t('访客', 'Guest'), t('禁止', 'Deny'), t('运营', 'Operator'), t('申请', 'Request')),
      ),
    () =>
      split(
        t('优惠券领取', 'Claim event'),
        '',
        rows(t('点击', 'Tap'), 'coupon_click', t('结果', 'Result'), 'coupon_result'),
      ),
    () =>
      split(
        t('出库核对', 'Pick parcels'),
        t('6 件', '6 items'),
        check(76, 98, false) +
          text('SF · 801', 104, 112) +
          check(76, 127, false) +
          text('SF · 802', 104, 141) +
          text(t('林霞 · 5618', 'Lin · 5618'), 297, 112, 14, blue, 600, 'end') +
          text(t('周宁 · 2820', 'Zhou · 2820'), 297, 141, 14, blue, 600, 'end'),
      ),
    () =>
      split(
        t('配送站巡检', 'Station check'),
        '09:30',
        [34, 57, 72, 13, 41, 62, 86, 44, 35]
          .map((n, j) =>
            box(75 + j * 26, 150 - n * 0.6, 18, n * 0.6, j === 4 ? '#507df9' : blue, 3),
          )
          .join(''),
      ),
    () =>
      split(
        t('邀请成员', 'Invite member'),
        t('外部', 'Guest'),
        [t('查看', 'View'), t('评论', 'Notes'), t('编辑', 'Edit')]
          .map((v, i) =>
            badge(v, 76 + i * 78, 108, 72, i === 2 ? blue : light, i === 2 ? 'white' : mute),
          )
          .join(''),
      ),
    () => split(t('云相册', 'Cloud album'), '160 GB', rows('50 GB', '¥6', '200 GB', '¥18')),
    () =>
      split(
        t('海风咖啡', 'Sea Café'),
        '¥24',
        rows(t('个人储值', 'Prepaid'), '¥20', t('现在支付', 'Pay now'), '¥4'),
      ),
    () =>
      split(
        t('行李服务', 'Baggage desk'),
        'BG-2706',
        badge(t('查找中', 'Searching'), 76, 109, 101) +
          text('16:30', 292, 130, 18, dark, 630, 'end'),
      ),
  ]
  const base =
    i < 28 || i > 30
      ? box(58, 51, 264, 116, '#25386012', 12) + box(58, 46, 264, 116, '#fff', 12)
      : ''
  return (
    '<svg class="art" viewBox="0 0 380 184" aria-hidden="true" font-family="Helvetica Neue,Arial,PingFang SC,sans-serif"><g>' +
    base +
    (frames[i]?.() || '') +
    '</g></svg>'
  )
}
