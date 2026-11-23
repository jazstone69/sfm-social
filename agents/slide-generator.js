const { chromium } = require('playwright');
const fs = require('fs');
const css = `
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#14213d;color:#f5efe0;font-family:Inter,sans-serif;position:relative;overflow:hidden}
.frame{position:absolute;inset:36px;border:3px solid #d4a73a;border-radius:28px}
.dia{position:absolute;color:#d4a73a;font-size:56px}
.wrap{position:absolute;inset:110px 100px 150px 100px;display:flex;flex-direction:column;justify-content:center;gap:40px}
h1{font-family:'Inter Display',Inter;font-weight:900;font-size:92px;line-height:1.02;letter-spacing:-1px}
h2{font-family:'Inter Display',Inter;font-weight:800;font-size:66px;line-height:1.08}
.gold{color:#e8bd4f}
p{font-size:42px;line-height:1.35;color:#e6dcc4}
.box{background:#f5efe0;color:#14213d;border-radius:22px;padding:40px 44px;font-size:40px;line-height:1.4}
.mono{font-family:'JetBrains Mono',monospace;font-size:34px}
.row{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #d8ccb0;padding:18px 0}
.row:last-child{border:none}
.lab{font-weight:600;color:#6b6250;font-size:32px}
.val{font-weight:800}
.pill{display:inline-block;padding:10px 26px;border-radius:999px;font-weight:800;font-size:32px}
.list{font-size:46px;line-height:1.6;font-weight:600}
.foot{position:absolute;left:0;right:0;white-space:nowrap;bottom:66px;text-align:center;font-size:22px;letter-spacing:4px;color:#d4a73a;font-weight:700}
.n{position:absolute;right:80px;top:70px;font-size:28px;color:#d4a73a;font-weight:700}
.big{font-size:150px;line-height:1}
`;
const deco = `<div class="frame"></div><div class="dia" style="left:70px;top:58px">✦</div><div class="dia" style="right:70px;bottom:110px">✦</div>`;
const foot = `<div class="foot">STONE FAMILIA MEDIA ✦ STORIES WORTH PASSING DOWN</div>`;
const prompt = [
`<div class="big">🎄</div><h1>I asked AI for a cozy holiday card.</h1><p>It gave me Santa in a <span class="gold">beige void.</span> Here's the fix 👉</p>`,
`<h2>What I typed</h2><div class="box mono">holiday card, cozy</div><p>Two words. The AI had to guess <b class="gold">everything else.</b></p>`,
`<h2>Add 3 things 🎁</h2><div class="list">🪟 Warm window light, snow outside<br>🎞️ 35mm film, soft grain<br>🔍 Close-up, blurry tree lights behind</div>`,
`<h2>What I should have typed</h2><div class="box mono">Grandpa and grandkid decorating a tree, warm window light with snow outside, 35mm film with soft grain, close-up with blurry tree lights behind, cozy mood.</div>`,
`<h1>Prompt Studio helps you build prompts <span class="gold">piece by piece.</span></h1><p>Free to try. <b>Pro is $19.</b></p><div class="box" style="text-align:center;font-weight:800">stonefamiliamedia.com/prompt-studio</div><p>One word: what are you making this season? 👇</p>`];
const jha = [
`<div class="big">🪜</div><h1>Ladders: <span class="gold">#3</span> on OSHA's most-cited list.</h1><p>3 checks before you climb 👉</p>`,
`<h2>Check 1: <span class="gold">3 feet up.</span></h2><p>Going to a roof? The ladder sticks out at least 3 ft above the landing.</p>`,
`<h2>Check 2: <span class="gold">1 out for every 4 up.</span></h2><p>Extension ladder 16 ft up the wall? The feet go about 4 ft out.</p>`,
`<h2>Check 3: <span class="gold">the top isn't a step.</span></h2><p>Don't stand on the top cap or top step of a stepladder. Need higher? Get a taller ladder.</p>`,
`<h1><span class="gold">$9.99 once.</span> No monthly fee.</h1><p>Our Job Hazard Analysis form. Works offline, no sign-up. Extension or step: which do you use most? 👇</p><div class="box" style="text-align:center;font-weight:800;font-size:36px">stonefamiliamedia.com/safety-form</div>`];
(async()=>{
  const out=process.argv[2]||'/mnt/project-files/agents/posts-week-nov-2'; fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1080,height:1350}});
  for (const [name,set] of [['holiday-card',prompt],['ladder-checks',jha]]) {
    for (let i=0;i<set.length;i++){
      await pg.setContent(`<html><head><style>${css}</style></head><body>${deco}<div class="n">${i+1}/${set.length}</div><div class="wrap">${set[i]}</div>${foot}</body></html>`);
      await pg.waitForTimeout(150);
      await pg.screenshot({path:`${out}/${name}-${i+1}.png`});
    }
  }
  await b.close(); console.log('done');
})();
