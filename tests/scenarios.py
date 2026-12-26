"""Interact with both designs in the 24 additional labs, including recovery paths."""
from playwright.sync_api import sync_playwright, expect
import os
import sys

url = sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:4173/'
cases = {
    'grouping': [('p1 p3','可以交接'),('p2 p4','可以交接')],
    'signals': [('a4 a6','选对了'),('a6 a4','选对了')],
    'defaults': [('invite','符合任务'),('r2 invite revoke r1 invite','符合任务')],
    'decoy': [('p0 third p1','多付 ¥12'),('p0 third p2','多付 ¥0')],
    'wallet': [('apply v24 v4','答对了'),('apply v4 v24','答对了')],
    'ending': [('file wait done','已在现场领回'),('file wait track','领取通知')],
    'parts': [('query clean','型号匹配'),('S2 query addS2','型号匹配')],
    'approval': [('advance advance','财务核对'),('advance advance advance','财务核对')],
    'gaps': [('inspect fill','24.0'),('point fill','30.0')],
    'access': [('why','仅内部'),('request approve get expire','申请')],
    'edit': [('minus0 plus1','已生效 100'),('minus0 plus1 save','已生效 100')],
    'export': [('start switch advance take','已取回'),('start switch advance advance advance switch take','已取回')],
    'pickup': [('p1 p0','已找到'),('p3 p2','已找到')],
    'search': [('p0 back remove','暂无匹配'),('find p1','海风咖啡')],
    'type': [('plus expand 06','正确'),('plus 06','正确')],
    'inbox': [('start expand msg0 msg1','未读 4'),('start msg0 msg3','未读 4')],
    'feed': [('post0','找到了'),('post1 post2','找到了')],
    'empty': [('act save','已显示'),('act','已显示')],
    'hotel': [('r0 cancel','¥680'),('r1 cancel','¥0')],
    'plate': [('k沪 kA k1 k2 k3 del k3','输入正确'),('g1 kB g2 k3 g1 kA g2 k1','输入正确')],
    'offline': [('send toggle','送达'),('send toggle send','送达')],
    'sale': [('act tick act','购买成功'),('act','购买成功')],
    'membership': [('show','−¥10'),('plus plus plus plus plus','+¥6')],
    'services': [('B A','时段可用'),('B','时段可用')],
}

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('BROWSER_PATH'))
    for width in [1280,390]:
        p=b.new_page(viewport={'width':width,'height':840},reduced_motion="reduce")
        p.set_default_timeout(4200)
        errors=[]
        p.on('pageerror',lambda e:errors.append(e))
        f=p.locator
        p.goto(url+'#library/b2b')
        expect(f('.labcard')).to_have_count(15)
        expect(f('.labcard a').first).to_have_attribute('href','#lab/selection')
        f('[data-act=audience][data-i="2"]').click()
        expect(f('.labcard')).to_have_count(15)
        assert p.url.endswith('#library/consumer')
        p.reload()
        expect(f('.labcard a').first).to_have_attribute('href','#lab/pickup')
        f('#category').click()
        p.locator('#ink-options [data-value="' + str('1') + '"]').click()
        expect(f('.labcard')).to_have_count(3)
        for id,paths in cases.items():
            p.goto(url+'#lab/'+id)
            f('.reading').wait_for()
            assert f('.trail a[href="#library"]').is_visible()
            for i,(steps,result) in enumerate(paths):
                f(f'[data-act=condition][data-i="{i}"]').click()
                for cmd in steps.split():
                    f(f'[data-do="{cmd}"]').click()
                expect(f('#sim')).to_contain_text(result,timeout=1000)
                if id == 'ending' and i == 1:
                    expect(f('.lost-result h3')).to_have_text('已找到，待领取')
                    expect(f('.journey .here')).to_contain_text('领取')
                    expect(f('.lost-result small')).to_contain_text('8 号柜台')
                    expect(f('#sim')).not_to_contain_text('查找中')
                if id == 'gaps':
                    f('[data-do=point]').click()
                    expect(f('.logline')).to_have_count(0)
                    f('[data-do=point]').click()
                    expect(f('.logline')).to_be_visible()
                assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),id
                f(f'.seg [data-i="{1-i}"]').click()
                f('#reason button').click()
                expect(f(f'.seg [data-i="{i}"]')).to_have_attribute('aria-pressed','true')
            f('.notes .concept').first.click()
            expect(f('dialog')).to_contain_text('案例线索')
            p.keyboard.press('Escape')
            print('OK',width,id,flush=True)
        p.goto(url+'#map')
        for n in range(5):
            f(f'.tracks [data-i="{n}"]').click()
            expect(f('.tree .concept')).to_have_count(12)
            expect(f('.tree .branch small').first).to_have_text(f'{n*6+1:02}')
        assert not errors,errors
        p.close()
    b.close()
