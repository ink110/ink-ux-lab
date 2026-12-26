// Each lab has two short, everyday explanations. Keep the original terminology searchable.
import { psychology } from './psychology.js'
export const plain = {
  ...Object.fromEntries(
    psychology.map((l) => [l.id, l.cards.map((card) => [...card[3], ...card[4]])]),
  ),
  selection: [
    [
      '会改 4 条还是 12 条？',
      'Which rows change?',
      '一份名单有 12 人，屏幕上只有 4 人。点「全选」后，按钮写着「给 4 人加标签」，你就知道另外 8 人不会被改到。',
      'You see 4 of 12 people. A button that says “Tag 4 people” tells you the other 8 will stay untouched.',
    ],
    [
      '翻页后，怎么知道漏选了谁？',
      'Who is left out?',
      '选了全部订单，又去下一页取消 1 条。写明「12 条里选了 11 条」，回到第一页也能看出有人被排除在外。',
      'Select all 12 orders and untick one on another page. “11 of 12 selected” keeps that exception visible when you return.',
    ],
  ],
  forms: [
    [
      '什么时候告诉顾客运费？',
      'What comes first?',
      '下单时，选了「送货上门」才需要填地址。运费会影响你选不选送货，就应该在选择前告诉你。',
      'Ask for a street address only after someone picks delivery. Show the delivery fee before they choose because it can change the decision.',
    ],
    [
      '回去改名字，地址会丢吗？',
      'Will edits stick?',
      '填到最后才发现姓名错了。回去改一个字，已经填好的电话和地址应该还在。',
      'You notice a typo on the last step. Going back to fix a name should leave your phone number and address intact.',
    ],
  ],
  surfaces: [
    [
      '怎样同时核对两个数字？',
      'Need a reference?',
      '核对订单时，如果编辑窗口把原来的金额挡住了，你就得靠记忆。把编辑区放在旁边，两个数字就能一起看。',
      'When an editor covers the original price you have to remember it. Put it alongside the order to compare both figures.',
    ],
    [
      '什么时候需要单独开一页？',
      'How many steps?',
      '改个备注，小窗口就够了。填写一份要分几次完成的申请，最好能单独打开、保存并继续。',
      'A small window may be enough to edit a note. A long application deserves a place you can save and revisit.',
    ],
  ],
  filters: [
    [
      '挑衣服和查账有什么区别？',
      'When to refresh?',
      '挑衣服时，点一下蓝色就想看到蓝色款。查一年账单时，可能更想先选完日期和门店，再查一次。',
      'You want blue shirts as soon as you tap blue. For a yearly report you might set dates and stores before running the search once.',
    ],
    [
      '先选上海再选北京，显示哪座城？',
      'Which result wins?',
      '先选上海，再选北京。即使上海的数据来得更晚，屏幕也该显示最后选的北京。',
      'Choose Shanghai, then Beijing. The screen should still show Beijing if Shanghai takes longer to load.',
    ],
  ],
  import: [
    [
      '同一批商品能分开调价吗？',
      'Can some go live?',
      '同一批商品约好一起调价。即使只有几行出错，也要等全部修好再一起生效，否则顾客可能同时看到新旧价格。',
      'If all prices must change together, one bad row can hold up the whole release. Otherwise shoppers may see old and new prices together.',
    ],
    [
      '怎样只改出错的 17 行？',
      'How to retry?',
      '导入 1,000 行，17 行有错。告诉我哪一行、哪一格错了，再让我只改那 17 行，已经成功的记录不要重复添加。',
      'If 17 of 1,000 rows fail, point to the exact cells. Let people fix those rows without creating duplicates.',
    ],
  ],
  undo: [
    [
      '怎样提醒大家删除后无法恢复？',
      'When to ask?',
      '清空回收站后不能找回。确认框写「永久删除 8 个文件」比只问「确定吗」更能提醒你看清后果。',
      'If a bin cannot be restored, “Permanently delete 8 files” makes the consequence easier to notice than “Are you sure?”',
    ],
    [
      '撤销后，发出的通知也能收回吗？',
      'Can I undo it?',
      '误删一条笔记能立即恢复，就可以给「撤销」。如果删除时还给别人发了通知，要说明哪些影响已经收不回来。',
      'An undo button can restore a note. If others were already notified, say what undo cannot take back.',
    ],
  ],
  parts: [
    [
      '搜了五次就说明好用吗？',
      'Why so many taps?',
      '一个人找对零件前搜了五次。只看搜索次数会觉得这个功能很受欢迎，也要看他最后有没有找到。',
      'Five searches might mean one person struggled to find a part. Check whether they eventually found it.',
    ],
    [
      '买清洁剂也要选车型吗？',
      'What to ask first?',
      '卖通用清洁剂不用先问车型。换成空调滤芯，先问车型就能少选错。',
      'A general cleaner fits any car. Asking for a model first helps when buying a particular air filter.',
    ],
  ],
  approval: [
    [
      '改金额和补发票有什么不同？',
      'Who signs again?',
      '主管同意花 800 元，改成 1,800 元后就得再问一次。只补一张发票时，原来的金额没有变。',
      'A manager approved 800. Raising the amount to 1,800 changes what they approved. Adding a receipt may not.',
    ],
    [
      '写着「处理中」，现在该谁做什么？',
      'Whose turn is it?',
      '只写「处理中」，提交人不知道该等还是该补材料。写成「等财务核对发票」就清楚了。',
      '“In progress” does not say whether you need to act. “Waiting for finance to check the receipt” does.',
    ],
  ],
  gaps: [
    [
      '没卖出去，还是收银机坏了？',
      'Missing or zero?',
      '周三没卖出一单和周三收银机坏了是两回事。前者能记 0，后者要等查清了再填。',
      'A shop with no sales has zero orders. A broken register leaves the count unknown.',
    ],
    [
      '缺一天记录，还能算平均数吗？',
      'Average of what?',
      '五天里只有四天有记录。把四天总数除以四，应该标明「有记录的四天日均」，否则容易被看成整周表现。',
      'If four of five days reported, divide their total by four and label the result “Average over four reported days.”',
    ],
  ],
  access: [
    [
      '谁应该看到「申请权限」？',
      'Who can apply?',
      '访客永远不能导出，没必要给他一个点不动的申请按钮。同事只是暂时没权限，可以告诉他找谁开通。',
      'A guest cannot use an application button if they are never eligible. A colleague awaiting access needs to know whom to ask.',
    ],
    [
      '谁能下载哪份文件，能用多久？',
      'When does it end?',
      '「已经申请」不能当成「已经获准」。获准后还要写清能下载哪份报表、能用到哪一天。',
      'A request is not approval. When access is granted, show the report it covers and the expiration date.',
    ],
  ],
  edit: [
    [
      '两个仓库调货，怎样让总数对得上？',
      'When to save?',
      '两个仓库共有 100 件配额。从东仓减 10 件，还得给西仓加 10 件。等两边都改好再保存，总数才不会暂时变成 90。',
      'Two depots share 100 units. Save a transfer only after subtracting 10 from one and adding 10 to the other.',
    ],
    [
      '同事看到的是新数字还是旧数字？',
      'What is pending?',
      '仓库目前是 60 件，准备改成 50 件。把「当前 60」和「待保存 50」放在一起，就知道同事现在看到的是哪个数。',
      'Show “Current 60” beside “Unsaved 50” so the editor knows which number colleagues still see.',
    ],
  ],
  export: [
    [
      '点「导出」就能下载了吗？',
      'Is it ready yet?',
      '点「导出」后，系统可能才开始整理报表。先显示「正在生成」，等文件真的能打开再显示「下载」。',
      'After a click, a report may still be building. Show “Preparing” until the file is actually ready to download.',
    ],
    [
      '错过了通知，去哪里找文件？',
      'Where is the file?',
      '你在等报表时去处理了别的订单。提示一闪就没了，最好还能在下载记录里找到同一个文件。',
      'If you switch tasks while a report loads, a brief notification is easy to miss. A download history gives you a way back.',
    ],
  ],
  pickup: [
    [
      '叫车和找咖啡店，地图该怎么变？',
      'What stands out?',
      '叫车时你需要看清门口和道路方向。找咖啡时你需要看清店名。地图可以根据你要做的事改变重点。',
      'For pickup you need entrances and roads. For coffee you need shop names. The map can highlight different things for each task.',
    ],
    [
      '同一个展馆，为什么见不到人？',
      'Which side?',
      '司机和乘客都到了同一个展馆，却隔着一条马路。「北门，滨海路北侧」比只写展馆名称更容易碰面。',
      'A driver and passenger can be at the same venue on opposite sides of a road. Add the entrance and side of the street.',
    ],
  ],
  search: [
    [
      '什么时候该显示搜索记录？',
      'Find or explore?',
      '搜上次去过的书店，历史记录最快。想挑家新店，就需要看看附近有哪些选择、分别多远。',
      'History helps you return to a familiar shop. Distances and options help you pick a new one.',
    ],
    [
      '搜索框猜错店名，怎么接着找？',
      'Wrong suggestion?',
      '输入「海」时，系统猜你想找海岸书店。猜错了，也要让你保留这个字，继续搜索别的地方。',
      'If a suggested bookstore is wrong, keep what you typed so you can refine your search.',
    ],
  ],
  type: [
    [
      '怎样检查车票上的字有没有被挡住？',
      'Does larger text fit?',
      '把车票的字放大，时间更清楚了，行尾的检票口却可能被省略。测试时要试着真的找一次检票口。',
      'A larger departure time helps little if the gate disappears. Try finding the gate at the largest text size.',
    ],
    [
      '一行放不下，怎么保留大字？',
      'What if it wraps?',
      '车站、楼层和检票口挤不下一行时，把检票口放到下一行，车票跟着变高。读者不必缩小字体就能找到它。',
      'Let the gate move to a second line and the ticket grow taller. Readers can keep their preferred text size.',
    ],
  ],
  inbox: [
    [
      '哪些提醒可以合成一条？',
      'Which alerts can be grouped?',
      '五个人给同一篇游记点赞，可以合并成一条。改签通知需要你确认，别把它藏在点赞里。',
      'Five likes on one post can share a line. A schedule change that needs confirmation should stand on its own.',
    ],
    [
      '看了一条，其余的也算读过吗？',
      'What was read?',
      '展开五条点赞，只是看到了列表。点进其中一条后，剩下四条要不要保持未读，应该让人一眼看明白。',
      'Opening a group reveals a list. After you read one item, make the status of the other four clear.',
    ],
  ],
  feed: [
    [
      '找闭馆通知需要看照片吗？',
      'Do photos help?',
      '找闭馆通知，看标题往往更快。找一张好看的日落照片，缩略图就很有用。',
      'Headlines help you find a closure notice. Thumbnails help you find a sunset photo.',
    ],
    [
      '一屏放十条，读起来更快吗？',
      'How much fits?',
      '一屏能放十条新闻，但每个标题都只剩前几个字，读者就得挨个点开。试试少放几条，让标题完整一些。',
      'Ten tiny headlines may force readers to open each one. Try fewer stories with more readable titles.',
    ],
  ],
  empty: [
    [
      '没收藏过，还是筛选条件太多？',
      'Why is it empty?',
      '收藏夹空了，可能是还没收藏，也可能只是筛选条件太严。先解释原因，用户才知道自己的东西还在不在。',
      'An empty collection may be new or filtered. Explaining why it is empty reassures people about their saved items.',
    ],
    [
      '怎样让原来的收藏再出现？',
      'What can I do?',
      '第一次用收藏夹，可以推荐去逛逛。筛选后没结果，就给「清除筛选」，带人找回原来的收藏。',
      'Suggest exploring for a first visit. Offer “Clear filters” when existing items are hidden.',
    ],
  ],
  hotel: [
    [
      '什么时候告诉顾客不能退款？',
      'When to explain?',
      '订酒店时，不能退款会影响你选哪一档。把退改条件放在房价旁边，付款前就能比较。',
      'A refund rule can change your choice. Show it next to each room rate while you are comparing.',
    ],
    [
      '每晚价格和两晚总价怎么比？',
      'Same total?',
      '一家写每晚价格，另一家写两晚含税价，很难直接比。把两家都换成两晚含税总价，再看取消要损失多少。',
      'Compare the same two-night total including taxes, then check the cost of cancellation separately.',
    ],
  ],
  plate: [
    [
      '怎样少切换几次键盘？',
      'Which keys help?',
      '车牌第一位选地区，第二位选字母。知道下一位要填什么，就能先把常用按键摆出来，也要允许特殊格式。',
      'If a plate starts with a region and a letter, show those keys in turn. Keep a way to enter exceptions.',
    ],
    [
      '最后一位错了，要从头输吗？',
      'Start over?',
      '车牌最后一位输错了，退格一次就应该能改。前面输对的内容和当前要用的键盘都应该保留。',
      'One wrong final character should take one correction. Keep the rest of the plate and the right keys available.',
    ],
  ],
  offline: [
    [
      '怎么知道消息到了对方手机上？',
      'Was it sent?',
      '断网时点了发送，消息可能还留在自己手机上。「等待联网」和「已送达」要写得不一样。',
      'After an offline send, a message may still be on your phone. Distinguish waiting for a connection from delivered.',
    ],
    [
      '两小时后还要发「我现在出发」吗？',
      'Send on reconnect?',
      '两小时前写的「我现在出发」，现在发出去可能让朋友白等。重新连上网时，可以先让你确认一下。',
      '“Leaving now” may be misleading two hours later. Ask before sending a time-sensitive message after reconnecting.',
    ],
  ],
  sale: [
    [
      '开卖前能不能先设个提醒？',
      'What is possible?',
      '商品十点才开卖，九点时可以让人设置提醒。到了十点再换成购买按钮，让人知道当前能做的事。',
      'Before a 10 am sale, offer a reminder. At 10, offer a purchase action.',
    ],
    [
      '下单时刚好卖完了，怎么告诉顾客？',
      'Still available?',
      '看到「最后一件」不代表已经买到。点下购买时若刚好售罄，要说清没有下单成功，别让人一直等。',
      'Seeing the last item does not reserve it. If it sells out before the order goes through, say so clearly.',
    ],
  ],
  membership: [
    [
      '月费 18 元，用两次能省多少？',
      'What do I save?',
      '会员每月 18 元，一次省 4 元。只用两次，省了 8 元，扣掉月费反而多花了 10 元。',
      'A plan costs 18 and saves 4 each time. Two visits save 8, leaving you 10 worse off after the fee.',
    ],
    [
      '怎样按自己的使用次数算账？',
      'Worth it for me?',
      '默认按每月用六次来算，看起来很划算。让人改成自己真正使用的次数，结论可能会变。',
      'A plan may look good at six visits a month. Let people enter how often they actually go.',
    ],
  ],
  services: [
    [
      '两小时内要上门，先看什么？',
      'What is essential?',
      '水管漏了，必须两小时内上门。再高的评分也不能让三小时后才到的师傅满足这个要求。',
      'For a leak with a two-hour deadline, a highly rated provider three hours away cannot meet the need.',
    ],
    [
      '只有一个人打的五星可信吗？',
      'How many ratings?',
      '一个五星好评和上百次评价的平均分，提供的信息不同。把评价数量和服务种类一起展示，方便判断。',
      'A single five-star review and an average across hundreds of jobs carry different information. Show the count and the type of work.',
    ],
  ],
}

// Questions used on the map and matched in site search.
export const labQuestions = {
  ...Object.fromEntries(psychology.map((l) => [l.id, l.question])),
  selection: ['点了「全选」，下一页也选中了吗？', 'Does “all” include the next page?'],
  forms: ['填资料时，分几步会更轻松吗？', 'Is a form easier in steps?'],
  surfaces: ['改订单时，还能看到原来的金额吗？', 'Can I still see the original order?'],
  filters: ['每选一个条件就要重新查一次吗？', 'When should a list update?'],
  import: ['表格只错了几行，要全部重来吗？', 'Do a few errors block the file?'],
  undo: ['删错了，能马上找回来吗？', 'Can I undo a deletion?'],
  parts: ['买汽车配件，先选车型还是先找货？', 'Pick a car or a part first?'],
  approval: ['报销单改了，谁得再签一次？', 'Who signs an edited claim?'],
  gaps: ['一天没记录，销量就算零吗？', 'No records or no sales?'],
  access: ['没有下载权限，该找谁开通？', 'Can I ask for access?'],
  edit: ['两处数字要一起改，何时保存？', 'When should both edits save?'],
  export: ['关掉页面，还能拿到报表吗？', 'Can I leave while a report runs?'],
  pickup: ['叫了车，怎样跟司机在同一侧碰面？', 'Where should I meet my driver?'],
  search: ['找老店和逛新店，搜索有何不同？', 'Return to a shop or find a new one?'],
  type: ['字放大了，还能看到检票口吗？', 'Does the gate fit in large text?'],
  inbox: ['一堆点赞里，怎么找出改签通知？', 'Will I miss an important alert?'],
  feed: ['浏览消息时，配图一定有用吗？', 'When do pictures help?'],
  empty: ['收藏夹空了，东西都没了吗？', 'Where did my saved items go?'],
  hotel: ['订酒店，哪种房价能免费取消？', 'Which rate lets me cancel?'],
  plate: ['输车牌时，键盘能自动切换吗？', 'Can the keyboard switch for me?'],
  offline: ['断网时发的消息，联网后会补发吗？', 'What happens if I send offline?'],
  sale: ['商品还没开卖，按钮能做什么？', 'What can I do before a sale?'],
  membership: ['一个月用几次，办会员才划算？', 'Will a membership save money?'],
  services: ['水管漏了，选评分高的还是来得快的？', 'Best rating or fastest arrival?'],
}
