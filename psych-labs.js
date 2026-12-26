import { icon } from './art.js?v=4'
import { btn, info, row, heading, fn } from './sim-ui.js'
import { chip, progress } from './workspace.js'
import { face, merch } from './places.js'
const result = (valid, label) => info(label, valid ? 'success' : 'warn')
const tag = (s) => `<span class="token">${s}</span>`
const pick = (key, text, on, cls) =>
  `<button class="${cls} ${on ? 'selected' : ''}" data-do="${key}" aria-pressed="${on}">${text}</button>`
function grouping(t, c, o) {
  const names = [t('林夏', 'Lin Xia'), t('林霞', 'Lin Xiá'), t('周宁', 'Zhou Ning')],
    phones = ['5186', '5618', '2820']
  const owners = [1, 2, 0, 2, 0, 1]
  let chosen = [],
    mistakes = 0
  return fn(
    () => {
      const codes = owners.map(
        (owner, i) =>
          `<button class="parcel ${chosen.includes(i) ? 'active' : ''}" data-do="p${i}" aria-pressed="${chosen.includes(i)}">${icon('layers', 17)}<b>SF · 80${i + 1}</b>${o ? '' : `<span>${names[owner]} · ${phones[owner]}</span>`}${chosen.includes(i) ? icon('check', 17) : ''}</button>`,
      )
      const good = c
        ? chosen.length === 2 && chosen.every((i) => owners[i] === 0)
        : chosen.length === 1 && chosen[0] === 3
      return (
        row(heading(t('出库核对', 'Dispatch check')), tag(t('选错 ', 'Errors ') + mistakes)) +
        info(
          c
            ? t(
                '选出林夏的两件包裹，手机尾号 5186。',
                'Select both parcels for Lin Xia, phone 5186.',
              )
            : t('选出运单尾号 804 的包裹。', 'Select the label ending in 804.'),
        ) +
        (o
          ? names
              .map(
                (name, k) =>
                  `<div class="parcel-group"><b>${name} · ${phones[k]}</b><div>${codes.filter((_, i) => owners[i] === k).join('')}</div></div>`,
              )
              .join('')
          : `<div class="parcel-list">${codes.join('')}</div>`) +
        (chosen.length
          ? result(
              good,
              good
                ? t('核对一致，可以交接。', 'Verified for handoff.')
                : chosen.some((i) => (c ? owners[i] !== 0 : i !== 3))
                  ? t(
                      '有一件不匹配，再点一下可取消。',
                      'A parcel is wrong. Tap it again to remove.',
                    )
                  : t('还有一件待选。', 'One more to find.'),
            )
          : '') +
        row(
          t('已选 ', 'Selected ') + chosen.length + ' / ' + (c ? 2 : 1),
          btn('clear', t('清除选择', 'Clear'), '', chosen.length ? '' : 'disabled'),
        )
      )
    },
    (k) => {
      if (k === 'clear') {
        chosen = []
        return
      }
      const i = +k[1]
      if (chosen.includes(i)) {
        chosen = chosen.filter((n) => n !== i)
        return
      }
      if (c ? owners[i] !== 0 : i !== 3) mistakes++
      chosen = c ? [...chosen, i] : [i]
    },
  )
}
function signals(t, c, o) {
  const queue = [34, 57, 72, 13, 41, 62, 86, 44, 35],
    wait = [6, 9, 3, 5, 18, 10, 4, 11, 9]
  let selected = -1,
    tries = 0
  return fn(
    () =>
      row(heading(t('配送站巡检', 'Station check')), tag(t('尝试 ', 'Tries ') + tries)) +
      `<div class="signal-task">${c ? t('找出等待超过 15 分钟的站点', 'Find the wait over 15 min') : t('找出积压订单最多的站点', 'Find the largest backlog')}<small>${t('柱长代表积压量，满格 100 单', 'Bar scale · 100 orders')}</small></div>
  <div class="alarms">${queue.map((n, i) => `<button data-do="a${i}" aria-pressed="${selected === i}" class="alarm ${o && wait[i] > 15 ? 'urgent' : ''} ${selected === i ? 'chosen' : ''}"><span>S0${i + 1}${o && wait[i] > 15 ? '　!' : ''}</span><b>${n}<small> ${t('单', '')}</small></b><i><em style="width:${n}%"></em></i><small>${o && wait[i] > 15 ? t('超时 ', 'Late ') : ''}${wait[i]} min</small></button>`).join('')}</div>` +
      (selected === -1
        ? ''
        : result(
            selected === (c ? 4 : 6),
            `S0${selected + 1} · ${queue[selected]} ${t('单', 'orders')} · ${wait[selected]} min · ${selected === (c ? 4 : 6) ? t('选对了', 'Correct') : t('再核对任务', 'Check the task')}`,
          )),
    (k) => {
      selected = +k[1]
      tries++
    },
  )
}
function defaults(t, c, o) {
  let choice = o ? -1 : 2,
    sent = false,
    actions = 0
  const roles = [t('查看', 'View'), t('评论', 'Comment'), t('编辑', 'Edit')]
  return fn(
    () =>
      row(heading(t('邀请协作者', 'Invite collaborator')), tag(t('操作 ', 'Actions ') + actions)) +
      `<div class="invite">${face(c ? 'C' : 'A')}<span><b>${c ? t('叶青 · 外部审稿', 'Qing · Guest') : t('陈晨 · 内容组', 'Chen · Editor')}</b><small>${c ? t('只需要评论，不能改原稿。', 'Can comment, must not edit.') : t('需要直接修改原稿。', 'Needs to edit the draft.')}</small></span></div>` +
      (sent
        ? result(
            choice === (c ? 1 : 2),
            t('已模拟授予', 'Simulated role') +
              ' · ' +
              roles[choice] +
              ' · ' +
              (choice === (c ? 1 : 2)
                ? t('符合任务。', 'Matches the task.')
                : c && choice === 2
                  ? t('权限过大，对方能修改原稿。', 'Too broad. Guest can edit the draft.')
                  : t('权限不足，无法完成任务。', 'Insufficient access.')),
          ) + btn('revoke', t('撤回并重选', 'Revoke and retry'))
        : `<div class="roles">${roles.map((r, i) => pick('r' + i, r, choice === i, 'role-select')).join('')}</div>` +
          info(
            choice < 0
              ? t('请选择一种权限。', 'Choose a permission.')
              : t('可以', 'Can') + ' · ' + roles.slice(0, choice + 1).join(' / '),
          ) +
          btn('invite', t('模拟邀请', 'Simulate invite'), 'primary', choice < 0 ? 'disabled' : '')),
    (k) => {
      actions++
      if (k === 'invite') sent = true
      else if (k === 'revoke') {
        sent = false
        choice = -1
      } else choice = +k[1]
    },
  )
}
function decoy(t, c, o) {
  const size = [50, 200, 180],
    cost = [6, 18, 18],
    need = c ? 160 : 40
  let third = false,
    first = -1,
    last = -1
  return fn(
    () =>
      row(heading(t('云相册', 'Cloud album')), tag(t('需要 ', 'Need ') + need + ' GB')) +
      `<div class="plans">${size
        .slice(0, third ? 3 : 2)
        .map((s, i) =>
          pick(
            'p' + i,
            `<small>${'ABC'[i]}</small><b>${s} GB</b><strong>¥${cost[i]} / ${t('月', 'mo')}</strong><small>${o ? '¥' + (cost[i] / s).toFixed(2) + '/GB' : s >= need ? t('够用', 'Fits') : t('容量不足', 'Too small')}</small>`,
            last === i,
            'plan ' + (i === 2 ? 'third' : ''),
          ),
        )
        .join('')}</div>` +
      (first < 0
        ? info(t('先选一档，记下你的第一次选择。', 'Pick a plan to record your first choice.'))
        : row(
            t('初选', 'First') + ' · ' + 'ABC'[first],
            btn(
              'third',
              third ? t('撤下第三档', 'Hide third') : t('加入第三档', 'Add third'),
              'primary',
            ),
          )) +
      (last >= 0
        ? result(
            size[last] >= need,
            `${t('本次', 'Now')} ${'ABC'[last]} · ${size[last] < need ? t('还少 ', 'Short by ') + (need - size[last]) + ' GB' : t('比够用的最低价每月多付 ¥', 'Extra per month vs cheapest fit ¥') + (cost[last] - (c ? 18 : 6))}`,
          )
        : first >= 0
          ? info(t('原有两档没变，请再选一次。', 'Original offers unchanged. Choose again.'))
          : '') +
      (third && last >= 0
        ? info(
            c
              ? t(
                  'A 容量不够，B 和 C 同价，B 多 20 GB。',
                  'A is too small. B includes 20 GB more than C for the same price.',
                )
              : t(
                  'B、C 同价，C 少 20 GB。再看看 A 是否已经够用。',
                  'B and C cost the same. C has 20 GB less. Does A already fit?',
                ),
          )
        : ''),
    (k) => {
      if (k === 'third') {
        third = !third
        last = -1
        return
      }
      last = +k[1]
      if (first < 0) first = last
    },
  )
}
function wallet(t, c, o) {
  let applied = false,
    guess = -1
  return fn(
    () =>
      row(heading(t('海风咖啡', 'Sea Café')), tag(t('一杯', 'One drink'))) +
      `<div class="coffee">${merch}<b>${t('冰拿铁', 'Iced latte')}</b><strong>¥24</strong></div>` +
      pick(
        'apply',
        `<span>${c ? t('个人储值', 'Prepaid balance') : t('店家赠券', 'Shop voucher')}　¥20</span>${icon(applied ? 'check' : 'plus', 18)}`,
        applied,
        'coupon',
      ) +
      (applied && o
        ? row(c ? t('消耗个人余额', 'Own credit used') : t('商家承担', 'Shop covers'), '¥20')
        : '') +
      row(t('现在需支付', 'Due now'), heading(applied ? '¥4' : '¥24')) +
      (applied
        ? row(
            t('共用掉自己的钱？', 'Your total cost?'),
            `<div class="row">${[4, 24].map((n) => btn('v' + n, '¥' + n, guess === n ? 'selected' : '')).join('')}</div>`,
          )
        : info(t('先点上面的 ¥20 抵扣。', 'Apply the ¥20 above.'))) +
      (guess < 0
        ? ''
        : `<div class="cash-out">${result(guess === (c ? 24 : 4), (guess === (c ? 24 : 4) ? t('答对了。', 'Correct. ') : t('再算一次。', 'Check again. ')) + (c ? t('余额 ¥20 ＋ 补付 ¥4 ＝ 个人支出 ¥24。', 'Prepaid ¥20 + ¥4 = ¥24 of your funds.') : t('商家承担 ¥20，你只花了 ¥4。', 'The shop covers ¥20. Your cost is ¥4.')))}</div>`),
    (k) => {
      if (k === 'apply') {
        applied = !applied
        guess = -1
      } else guess = +k.slice(1)
    },
  )
}
function ending(t, c, o) {
  let filed = false,
    pick = '',
    tracked = false
  return fn(
    () => {
      const awaiting = c && !tracked
      return (
        row(heading(t('行李服务', 'Baggage desk')), tag('INK AIR')) +
        `<div class="bag-slip"><i></i><div><small>GATE 08　/　T2</small><b>${t('蓝色登机箱', 'Blue cabin bag')}</b><small>${c ? (tracked ? t('已送至 8 号柜台', 'At desk 8') : t('上报时尚未找回', 'Missing at filing')) : t('已在现场交还', 'Returned at the desk')}</small></div></div>` +
        (!filed
          ? btn('file', t('提交记录', 'File report'), 'primary')
          : `<div class="lost-result"><h3>${icon('check', 20)}${!o ? t('提交成功', 'Submitted') : awaiting ? t('已受理，查找中', 'Filed · Searching') : tracked ? t('已找到，待领取', 'Found · Ready') : t('已领回，流程结束', 'Returned · Closed')}</h3>
 ${o ? `<div class="journey">${progress([t('受理', 'Filed'), t('寻找', 'Search'), t('领取', 'Pickup')], awaiting ? 1 : tracked ? 2 : 3)}</div><small>#BG-2706　·　${awaiting ? t('16:30 前更新', 'Update by 16:30') : tracked ? t('凭证件至 8 号柜台领取', 'Show ID at desk 8') : t('已签收', 'Signed')}</small>` : ''}</div>` +
            (tracked
              ? result(
                  true,
                  t('已查到领取通知，带证件到 8 号柜台。', 'Ready for pickup. Bring ID to desk 8.'),
                )
              : row(
                  btn('done', t('已拿回，无需跟进', 'Bag in hand')),
                  btn('wait', t('等待后续', 'Wait for news')),
                ) +
                (!pick
                  ? ''
                  : result(
                      (pick === 'wait') === !!c,
                      c
                        ? t(
                            '登记时仍在寻找，16:30 可查进度。',
                            'Still missing at filing. Check at 16:30.',
                          )
                        : t(
                            '已在现场领回，不需要继续等待。',
                            'Already collected. No need to wait.',
                          ),
                    )) +
                (c && (o || pick)
                  ? btn('track', t('模拟 16:30 查询', 'Check at 16:30'), 'primary')
                  : '')))
      )
    },
    (k) => {
      if (k === 'file') filed = true
      else if (k === 'track') tracked = true
      else pick = k
    },
  )
}
export const psychLabs = { grouping, signals, defaults, decoy, wallet, ending }
