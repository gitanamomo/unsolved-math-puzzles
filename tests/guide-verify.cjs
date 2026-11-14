let chromium;try{({chromium}=require('playwright'))}catch{({chromium}=require('/Users/gitana/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'))};
const fs=require('fs'),path=require('path');
(async()=>{
  const report={date:new Date().toISOString().slice(0,10),engine:'Chromium',checks:[],errors:[],externalRequests:[]};
  let browser;
  const check=(v,n)=>{if(!v)throw Error(n);report.checks.push(n)};
  try{
    browser=await chromium.launch({headless:true});
    const page=await browser.newPage({viewport:{width:1440,height:1050}});
    page.on('pageerror',e=>report.errors.push(e.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))report.externalRequests.push(r.url())});
    await page.goto('file://'+path.resolve('index.html')+'?topic=gold#lab');
    await page.waitForFunction(()=>document.querySelector('#lab'));
    await page.waitForTimeout(300);
    // 单题 3 步导航
    check(await page.locator('[data-guide]').count()===3,'Each topic guide has three step tabs');
    // 点击第 3 步标签 -> 高亮 + 读数 03 + 面板显示边界内容
    await page.locator('[data-guide]').nth(2).click();
    check(await page.locator('[data-guide]').nth(2).getAttribute('aria-pressed')==='true','Selected step tab is pressed');
    check((await page.locator('#guideReadout').innerText()).trim()==='03','Step readout reflects selected step');
    check((await page.locator('.guide-panel').innerText()).includes('AVOID THE TRAP'),'Step 3 panel shows the trap-avoidance content');
    // 下一步循环推进 01 -> 02 -> 03 -> 01
    await page.locator('[data-guide]').nth(0).click();
    await page.locator('#guideNext').click();
    check((await page.locator('#guideReadout').innerText()).trim()==='02','Next advances to step 2');
    await page.locator('#guideNext').click();
    check((await page.locator('#guideReadout').innerText()).trim()==='03','Next advances to step 3');
    await page.locator('#guideNext').click();
    check((await page.locator('#guideReadout').innerText()).trim()==='01','Next wraps back to step 1');
    // 遍历全部 16 题,确认导读正文真实渲染(非空 + 中文 + 互不雷同)
    const topics=['gold','riemann','twin','collatz','pnp','navier','hodge','bsd','yang','poincare','fermat','fourcolor','kepler','catalan','hilbert10','weakgold'];
    const sig=[];
    for(const k of topics){
      await page.evaluate(t=>go(t),k);
      await page.waitForTimeout(200);
      const t=(await page.locator('.guide-panel').innerText()).replace(/\s+/g,'');
      check(t.length>20,'Guide text renders for '+k);
      check(/[一-鿿]/.test(t),'Guide text is real Chinese content for '+k);
      sig.push(k+':'+t.slice(0,12));
    }
    check(new Set(sig).size===topics.length,'All 16 topic guides render distinct content');
    // 进度计数
    check((await page.locator('#progressText').innerText()).includes('/ 16'),'Progress counter tracks 16 problems');
    // reduced-motion 下导读装饰停用
    const reduced=await browser.newContext({reducedMotion:'reduce',viewport:{width:390,height:844}});
    const rp=await reduced.newPage();
    await rp.goto('file://'+path.resolve('index.html')+'?topic=gold#lab');
    check(await rp.locator('html').evaluate(e=>e.classList.contains('motion-off')),'Reduced-motion disables guide decoration by default');
    await reduced.close();
    check(report.errors.length===0,'No script errors from beginner guide');
    check(report.externalRequests.length===0,'No external network requests');
    await browser.close();browser=null;
    report.result='PASS';
    fs.writeFileSync('qa/guide-verification.json',JSON.stringify(report,null,2));
    console.log(JSON.stringify({result:report.result,checks:report.checks.length,errors:report.errors},null,2));
  }catch(e){
    report.result='FAIL';report.failure=e.message;
    fs.writeFileSync('qa/guide-verification.json',JSON.stringify(report,null,2));
    if(browser)await browser.close();
    console.error(e);process.exitCode=1;
  }
})();
