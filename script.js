/* =========================================================
 * 配置区
 * ========================================================= */
const CONFIG = {
  music: { frog: 'music/小猫学长 _ 难拉罐罐 - 奶蛙全家福 (奶蛙之歌钢琴弹唱版).ogg', spiral: 'music/陈致逸 _ HOYO-MiX - Moonlike Smile 皎洁的笑颜.ogg', cover: 'music/HOYO-MiX - 别夜寻月 Catching the Glow.ogg', quiz: 'music/HOYO-MiX - 将世事高枕 The World at Bay Beyond the Pillow.ogg', end: 'music/HOYO-MiX - 银花玉鉴逐人来 Where Tender Night Embraceth Thee.ogg' },
  sfx: { envelope: '', firework: '' },
  images: {
    meme: 'photo/8f495a73718e71d2bd55abdee046006f.jpg'
  },
  supabase: { url: 'https://spjbnuoouvmcfozlfqlp.supabase.co/rest/v1/wishes', anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwamJudW9vdXZtY2ZvemxmcWxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3Nzk4MjMsImV4cCI6MjExMzM1NTgyM30.0ddiK7B7LPHqaBsUlVek-p9hJE4PoADpxFsbZ9uxFYo', table: 'wishes' }
};
/* =========================================================
 * 信件配置：1-10 个名字位置 + 最后一封默认信
 * ========================================================= */
const LETTERS = [
  { name: '校雨涵2952', content: `校雨涵圣诞快乐！
    首先我祝愿你顺遂 希望你往后的路途四通八达 不会有迷茫与苦痛 也当然希望你有一份即使困难也能创造顺利的勇气 去开拓 去赢得 去争取 能到达想抵达的彼岸 领略渴望的风景  见到想见的人 
    其次我祝愿你健康 希望你夜夜得享安眠 （虽然深夜极其容易感性 不要像我学习） 希望你永远远离伤病 永远能品尝得了食物的每一种滋味 永远能感受任何色彩与音乐 不仅如此 还希望你永远保持你的内心 无论面对什么都会发自内心地认可自己 理所当然地享受获得的爱 也毫无顾虑地懂得如何爱人
    最后我祝愿你快乐 只是希望你发自内心地 没有任何定义的快乐
“从明天起 做一个幸福的人
喂马、劈柴 周游世界”
算了 不如 从此刻起` },
  { name: '张庆庆', content: `庆庆圣诞快乐！
    突然煽情起来还挺诡异的 本来想在文本里戏弄你一下的 刚才洗澡的时候突然感慨了
    我觉得缘分真是一种奇妙的东西 让两个如此相像的人在第一次英语小组遇见（哦不绷不住了） 我其实那天就在感慨 曾经的我丝毫没有开智 我不能体味什么是朋友之间需要维系的东西 我多次打着真理的名义对世界挑衅 你都接住了 然后反过来挑衅我 我靠笑死了
    其实上了大学才发现 这种毫不顾忌的表达来之不易 好像这种渴望会使其变本加厉（）好想吵架啊 哈哈哈
    不过 圣诞快乐 想看到这个倔强的女孩一生的变化` },
  { name: '赵宵旭', content: `圣诞快乐！真没给你说过这么煽情的话啊我去 不过距离滋生了亲昵 让我来恶心你一把
    我感觉我其实是一个开智很晚的人 因为此时此刻我动笔时 我竟对初中以及高一的世界没有任何认知 
    可能这也是我想对你说的吧 你无须纠结太多 敢想敢做就好 我感觉我没开智的时候过得挺爽的哈哈
    希望明年的你能摆脱过分的悲伤` },
  { name: '郑路遥', content: `圣诞快乐啊NO姐 话说你会过这种小洋节吗（）
    不过洋节也无妨 这只是一个不像过年一样有着负担 又能借此与朋友相聚的好日子
    我很幸运我能在高中结束之前真的去了解了你 哈哈 我作为一个扭曲封闭式的社交人格 在这个群里真正感受到一群人成为朋友的氛围感 （话说我之前好像没给耗子说过话）
    我也看到了一个与我这种疯狂表达胡思乱想的文青病截然不同的 从另一种角度思考人生的 坚强的精神与灵魂
    NO姐 我想着想着给自己写感性了 从这一刻你就是我偶像了 笑死我了` },
  { name: '肖文通', content: `大头圣诞快乐啊 很感慨这一年的后半才匆匆了解了你 才发现大头健壮的拳头（我之前就发现你的手真的很大！）中间包裹的是非常细腻的心灵
    ——当然还有超级有趣的冷笑话 哎哟笑死我了
    但真的很难得 希望头哥能带着这种认知的感性 去品味更广大的世界` },
  { name: '孙豪', content: `耗子圣诞快乐！ 说实在的我高中时没想到我能了解你这么多 不过我也很幸运还是赶上了最后一步
    尤其是在一点点发现耗子内心其实有一个少女的时候（）
    话说我真的很好奇耗子会谈一个什么样的女朋友 到时候记得分享到群里让我们都欣赏欣赏哈哈哈哈哈哈哈` },
  { name: '王亚', content: `亚亚大王圣诞快乐！！！唉 虽然是洋节 但此刻我仍然记得你的锅贴哈哈哈哈哈
    像我这样之前这么社交封闭的人 如果没有几块锅贴（）的机遇 可能要在不知情的情况下后悔终生了
    亚亚 其实 我们彼此此生都要与计算机为伴了 那就是我们结伴了（？）
    希望我们有朝一日能踏上同一个战场 一起冲锋 （什么百日誓师氛围？我去` },
  { name: '皮子玉', content: `小皮圣诞快乐！我勒个感觉上次和你说话已经过去很久了 哈哈哈 在那个我最忧郁的高三
    其实不得不说 小皮你身上总有一股诡异的气质吸引着我 比如《你名谁起的？——我自己起的》哎哟笑死我了笑了我一年了
    不过在那次猫咖之后我才更加深入地了解你 听到你诉说你从前惊艳的自我蜕变 我到现在回忆起来还是感觉 啊 让我啧啧赞叹
    希望往后的每一年你都坚守着自己倔强的内心 像暗涌的地下泉水` },
  { name: '褚红蕾', content: `蕾哥圣诞快乐！你怎么不在群里冒泡 那我只好赌一把了
    蕾哥是我长这么大 唯一一个可以完完全全用细腻与豁达兼备来形容的人 可恶 我竟滋生了想喊蕾哥妈妈的冲动
    我也很好奇长大的蕾哥会活出怎样的风度 希望往后的日子你都如此坚定地走你的道路` },
  { name: '肖元菊', content: `焗鸽圣诞快乐 哎哟 我可要抒情一下来恶心你了
    世界真的好快 咱俩认识了得有七年了 哎哟笑死我了 我不行了太肉麻了
    那我就祝焗鸽与老婆们99
    好诡异啊
    不过还是要说一句 希望我们能见证更多的圣诞节 见证我更多优质的《母亲》
    奥对 是不是还得祝俺妹圣诞快乐   圣诞快乐！` }
];
const DEFAULT_LETTER = {
  name: '',
  content: `圣诞快乐！
  很幸运能在简短的人生与你相遇 而且还很有幸遇见一个会做我发癫小游戏的人（）
  鹅少不善表达 那就祝你年年岁岁顺遂 日日夜夜无忧！`
};
/* =========================================================
 * 全局状态
 * ========================================================= */
const state = {
  audioEnabled: true,
  currentPage: 'frog',
  starsLit: [false, false, false, false],
  gooseStep: 0,
  dialogNode: 'start',
  waitingOption: false
};
const htmlEl = document.documentElement;
/* ========== 横屏与坐标 ========== */
function updateOrientation() {
  const w = window.innerWidth, h = window.innerHeight;
  const isPortrait = h > w;
  const isSmall = Math.min(w, h) < 520;
  htmlEl.classList.remove('landscape-mode', 'rotate-landscape');
  if (isPortrait && isSmall) {
    htmlEl.classList.add('landscape-mode', 'rotate-landscape');
  } else if (!isPortrait && h < 560) {
    htmlEl.classList.add('landscape-mode');
  }
}
function isRotated() { return htmlEl.classList.contains('rotate-landscape'); }
function toLocal(clientX, clientY) {
  if (isRotated()) return { x: clientY, y: window.innerWidth - clientX };
  return { x: clientX, y: clientY };
}
/* ========== 音频 ========== */
const audioEls = {
  bgmFrog: document.getElementById('bgm-frog'),
  bgmSpiral: document.getElementById('bgm-spiral'),
  bgmCover: document.getElementById('bgm-cover'),
  bgmQuiz: document.getElementById('bgm-quiz'),
  bgmEnd: document.getElementById('bgm-end'),
  sfxEnvelope: document.getElementById('sfx-envelope'),
  sfxFirework: document.getElementById('sfx-firework')
};
function applyAudioSrc() {
  if (CONFIG.music.frog) audioEls.bgmFrog.src = CONFIG.music.frog;
  if (CONFIG.music.spiral) audioEls.bgmSpiral.src = CONFIG.music.spiral;
  if (CONFIG.music.cover) audioEls.bgmCover.src = CONFIG.music.cover;
  if (CONFIG.music.quiz) audioEls.bgmQuiz.src = CONFIG.music.quiz;
  if (CONFIG.music.end) audioEls.bgmEnd.src = CONFIG.music.end;
  if (CONFIG.sfx.envelope) audioEls.sfxEnvelope.src = CONFIG.sfx.envelope;
  if (CONFIG.sfx.firework) audioEls.sfxFirework.src = CONFIG.sfx.firework;
}
const allBgm = () => [audioEls.bgmFrog, audioEls.bgmSpiral, audioEls.bgmCover, audioEls.bgmQuiz, audioEls.bgmEnd];
function playMusic(which) {
  if (!state.audioEnabled) return;
  const map = { frog: audioEls.bgmFrog, spiral: audioEls.bgmSpiral, cover: audioEls.bgmCover, quiz: audioEls.bgmQuiz, end: audioEls.bgmEnd };
  const target = map[which];
  allBgm().forEach(a => { if (a !== target) a.pause(); });
  if (target && target.src) target.play().catch(() => {});
}
function playSfx(el) {
  if (!state.audioEnabled || !el.src) return;
  try { el.currentTime = 0; el.play().catch(() => {}); } catch (e) {}
}
const audioToggle = document.getElementById('audio-toggle');
audioToggle.addEventListener('click', () => {
  state.audioEnabled = !state.audioEnabled;
  audioToggle.textContent = state.audioEnabled ? '🔊' : '🔇';
  audioToggle.classList.toggle('muted', !state.audioEnabled);
  if (!state.audioEnabled) allBgm().forEach(a => a.pause());
  else playMusic(state.currentPage);
});
/* ========== 页面切换 ========== */
const pages = {
  frog: document.getElementById('page-frog'),
  spiral: document.getElementById('page-spiral'),
  cover: document.getElementById('page-cover'),
  quiz: document.getElementById('page-quiz'),
  end: document.getElementById('page-end')
};
const flashEl = document.getElementById('flash');
const blackoutEl = document.getElementById('blackout');
function stopAllLoops() {
  stopFrog(); stopSpiral(); stopCloud(); stopScene(); stopFire();
}
function switchPage(name) {
  stopAllLoops();
  Object.values(pages).forEach(p => p.classList.remove('active'));
  pages[name].classList.add('active');
  state.currentPage = name;
  if (name === 'frog') startFrog();
  if (name === 'spiral') startSpiral();
  if (name === 'cover') startCloud();
  if (name === 'quiz') startScene();
  if (name === 'end') initFirework();
  playMusic(name);
}
/* =========================================================
 * 第一页：奶蛙圣诞树（绕树干轴旋转 + 弹簧摆动）
 * ========================================================= */
const frogCanvas = document.getElementById('page-frog').querySelector('#frog-canvas');
let frogCtx = null, frogW = 0, frogH = 0, frogDpr = 1;
let frogRunning = false, frogRaf = 0, frogLastT = 0;
let frogs = [], frogOrbs = [];
let frogMouse = { x: null, y: null, px: null, py: null, vx: 0, vy: 0, down: false };
let frogWind = 0;
let frogRot = 0;
let frogRotVel = 0;
function resizeFrogCanvas() {
  frogDpr = Math.min(window.devicePixelRatio || 1, 2);
  frogW = frogCanvas.clientWidth || window.innerWidth;
  frogH = frogCanvas.clientHeight || window.innerHeight;
  frogCanvas.width = Math.round(frogW * frogDpr);
  frogCanvas.height = Math.round(frogH * frogDpr);
  frogCtx.setTransform(frogDpr, 0, 0, frogDpr, 0, 0);
  buildFrogTree();
}
function buildFrogTree() {
  frogs = []; frogOrbs = [];
  const cx = frogW * 0.5;
  const topY = frogH * 0.09;
  const botY = frogH * 0.84;
  const maxR = Math.min(frogW * 0.36, frogH * 0.46);
  const total = 54;
  for (let i = 0; i < total; i++) {
    const t = i / (total - 1);
    const y = topY + (botY - topY) * Math.pow(t, 0.92);
    const radius = maxR * (0.06 + 0.94 * Math.pow(t, 1.08));
    const baseAngle = t * Math.PI * 9.5 + (i % 2) * 0.35;
    const scale = 0.58 + 0.55 * t;
    frogs.push({
      baseAngle, radius,
      ay: y - 28 * scale,
      x: cx, y,
      z: 0, scale,
      theta: (Math.random() - 0.5) * 0.12,
      omega: 0,
      phase: Math.random() * Math.PI * 2,
      kind: i % 5
    });
  }
  for (let i = 0; i < 46; i++) {
    const ang = Math.random() * Math.PI * 2;
    const t = Math.pow(Math.random(), 0.75);
    const rr = maxR * (0.15 + 0.85 * t) * (0.88 + Math.random() * 0.22);
    frogOrbs.push({
      ang, t, r: rr,
      size: 2 + Math.random() * 4.2,
      sp: 0.25 + Math.random() * 0.55,
      yOff: (Math.random() - 0.5) * 12,
      col: ['#ffe9a8', '#ffffff', '#a8d8ff', '#ffb4d8', '#b8ffd0'][i % 5]
    });
  }
}
function drawFrogCreature(g, x, y, sc, angle, t, kind) {
  g.save();
  g.translate(x, y);
  g.rotate(angle);
  g.scale(sc, sc);
  g.strokeStyle = 'rgba(255,240,180,.75)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(0, -34, 5, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(0, -29);
  g.lineTo(0, -20);
  g.stroke();
  if (kind % 2 === 0) {
    g.fillStyle = '#b52b2b';
    g.beginPath();
    g.ellipse(0, 4, 29, 24, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#f6efe2';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(0, 2, 25, 0.15 * Math.PI, 0.85 * Math.PI);
    g.stroke();
  }
  const bodyGrad = g.createRadialGradient(-8, -8, 4, 0, 4, 30);
  bodyGrad.addColorStop(0, '#ffe87a');
  bodyGrad.addColorStop(0.55, '#ffd23f');
  bodyGrad.addColorStop(1, '#e8a614');
  g.fillStyle = bodyGrad;
  g.beginPath();
  g.ellipse(0, 2, 24, 21, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(170,105,10,.55)';
  g.lineWidth = 2;
  g.stroke();
  g.fillStyle = 'rgba(255,246,208,.75)';
  g.beginPath();
  g.ellipse(0, 11, 14, 9.5, 0, 0, Math.PI * 2);
  g.fill();
  const blink = (Math.sin(t * 1.1 + x * 0.03) > 0.965) ? 0.14 : 1;
  [-10, 10].forEach(ox => {
    g.save();
    g.translate(ox, -7);
    g.scale(1, blink);
    g.fillStyle = '#7ed957';
    g.beginPath();
    g.ellipse(0, 0, 6.8, 6.2, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#121212';
    g.beginPath();
    g.ellipse(0, 0.4, 4.2, 4, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(-1.4, -1.5, 1.4, 0, Math.PI * 2);
    g.fill();
    g.restore();
  });
  g.strokeStyle = '#b86a10';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(-5, 2);
  g.lineTo(5, 2.4);
  g.stroke();
  g.fillStyle = '#d62f2f';
  g.beginPath();
  g.moveTo(-18, -17);
  g.quadraticCurveTo(-10, -42, 12, -38);
  g.quadraticCurveTo(20, -36, 20, -22);
  g.closePath();
  g.fill();
  g.fillStyle = '#f8f3e8';
  g.beginPath();
  g.ellipse(0, -19, 21, 6.5, -0.06, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.arc(18, -36, 6.5, 0, Math.PI * 2);
  g.fill();
  if (kind % 3 === 0) {
    g.fillStyle = '#c62a2a';
    g.beginPath();
    g.arc(0, 12, 8.2, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#ffd76a';
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-4, 12); g.lineTo(4, 12);
    g.moveTo(0, 8); g.lineTo(0, 16);
    g.stroke();
    g.fillStyle = '#f2c14e';
    g.fillRect(-2.5, 3, 5, 3);
  } else {
    g.fillStyle = '#ffcf3a';
    g.beginPath();
    g.arc(-13, 10, 5.5, 0, Math.PI * 2);
    g.arc(13, 10, 5.5, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#f0a818';
  g.beginPath();
  g.ellipse(-10, 21, 7, 4, 0.15, 0, Math.PI * 2);
  g.ellipse(10, 21, 7, 4, -0.15, 0, Math.PI * 2);
  g.fill();
  g.restore();
}
function frogLoop(now) {
  if (!frogRunning || !frogCtx) return;
  const g = frogCtx;
  const dt = Math.min(0.033, Math.max(0.008, (now - frogLastT) / 1000 || 0.016));
  frogLastT = now;
  const t = now * 0.001;
  const W = frogW, H = frogH;
  const cx = W * 0.5;
  if (frogMouse.x !== null && frogMouse.px !== null) {
    frogMouse.vx = frogMouse.x - frogMouse.px;
    frogMouse.vy = frogMouse.y - frogMouse.py;
  } else {
    frogMouse.vx *= 0.8; frogMouse.vy *= 0.8;
  }
  frogWind = Math.sin(t * 0.8) * 0.012 + Math.sin(t * 1.9) * 0.007;
  // 拖拽旋转：松手后靠惯性缓停，不再自动旋转
  if (frogMouse.down) {
    frogRot += frogRotVel;
  } else {
    frogRot += frogRotVel;
    frogRotVel *= 0.90;
  }
  const bg = g.createRadialGradient(cx, H * 0.45, 40, cx, H * 0.45, Math.max(W, H) * 0.75);
  bg.addColorStop(0, '#1c2232');
  bg.addColorStop(0.55, '#111520');
  bg.addColorStop(1, '#070a12');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  const topSpot = g.createRadialGradient(cx, H * 0.1, 8, cx, H * 0.1, Math.min(W, H) * 0.42);
  topSpot.addColorStop(0, 'rgba(255,244,190,.26)');
  topSpot.addColorStop(0.45, 'rgba(190,220,255,.08)');
  topSpot.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = topSpot;
  g.fillRect(0, 0, W, H);
  g.save();
  g.translate(cx, H * 0.86);
  for (let i = 0; i < 4; i++) {
    g.strokeStyle = `rgba(130,210,190,${0.16 - i * 0.03})`;
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(0, 0, Math.min(W * 0.44, 260) * (0.45 + i * 0.2), 26 + i * 14, 0, 0, Math.PI * 2);
    g.stroke();
  }
  g.restore();
  const trunkTop = H * 0.12, trunkBot = H * 0.86;
  const trunkGrad = g.createLinearGradient(cx - 18, 0, cx + 18, 0);
  trunkGrad.addColorStop(0, '#5e432a');
  trunkGrad.addColorStop(0.45, '#c99c62');
  trunkGrad.addColorStop(1, '#4c3420');
  g.fillStyle = trunkGrad;
  g.beginPath();
  g.moveTo(cx - 8, trunkTop);
  g.lineTo(cx + 8, trunkTop);
  g.lineTo(cx + 17, trunkBot);
  g.lineTo(cx - 17, trunkBot);
  g.closePath();
  g.fill();
  g.save();
  g.translate(cx, H * 0.075);
  const starGlow = g.createRadialGradient(0, 0, 2, 0, 0, 54);
  starGlow.addColorStop(0, 'rgba(255,255,235,.95)');
  starGlow.addColorStop(0.35, 'rgba(255,240,170,.45)');
  starGlow.addColorStop(1, 'rgba(255,240,170,0)');
  g.fillStyle = starGlow;
  g.beginPath(); g.arc(0, 0, 54, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fffbe6';
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = (Math.PI * 2 * i) / 8 + t * 0.25;
    const rr = i % 2 === 0 ? 18 : 6.5;
    g.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
  }
  g.closePath(); g.fill();
  g.restore();
  // 旋转光环
  for (let i = 0; i < 5; i++) {
    const yy = H * (0.24 + i * 0.12);
    const rx = Math.min(W * 0.34, H * 0.42) * (0.26 + i * 0.16);
    g.strokeStyle = `rgba(255,255,255,${0.22 + 0.08 * Math.sin(t * 1.6 + i)})`;
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(cx, yy, rx, rx * 0.22, 0.04 * Math.sin(t * 0.7 + i), 0, Math.PI * 2);
    g.stroke();
  }
  // 漂浮装饰球（随树一起旋转）
  frogOrbs.forEach((o, idx) => {
    const a = o.ang + frogRot + t * o.sp;
    const ox = cx + Math.cos(a) * o.r;
    const oy = H * (0.15 + 0.68 * o.t) + o.yOff + Math.sin(t * 1.5 + idx) * 6;
    g.fillStyle = o.col;
    g.globalAlpha = 0.55 + 0.35 * Math.sin(t * 2.2 + idx);
    g.beginPath();
    g.arc(ox, oy, o.size, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = 1;
  });
  // 更新并按深度排序奶蛙
  frogs.forEach(f => {
    let push = 0;
    if (frogMouse.x !== null) {
      const dx = f.x - frogMouse.x;
      const dy = f.y - frogMouse.y;
      const dist = Math.hypot(dx, dy);
      const R = 160;
      if (dist < R && dist > 0.1) {
        const influence = (1 - dist / R);
        const dir = dx >= 0 ? 1 : -1;
        push += dir * influence * (0.9 + Math.min(6, Math.hypot(frogMouse.vx, frogMouse.vy) * 0.08));
      }
    }
    const gravity = -0.0085;
    const spring = 0.045;
    const damping = 0.975;
    f.omega += (gravity * Math.sin(f.theta) - spring * f.theta + frogWind + push) * dt * 32;
    f.omega *= damping;
    f.theta += f.omega * dt * 3.2;
    f.theta = Math.max(-0.65, Math.min(0.65, f.theta));
    const ang = f.baseAngle + frogRot;
    const ax = cx + Math.cos(ang) * f.radius;
    f.z = Math.sin(ang);
    const len = 28 * f.scale;
    f.x = ax + Math.sin(f.theta) * len;
    f.y = f.ay + Math.cos(f.theta) * len;
  });
  frogs.sort((a, b) => a.z - b.z);
  frogs.forEach((f, i) => {
    drawFrogCreature(g, f.x, f.y, f.scale * (0.9 + 0.12 * (f.z + 1) * 0.5), f.theta * 0.65, t + f.phase, f.kind + i);
  });
  g.fillStyle = 'rgba(255,255,255,.55)';
  for (let i = 0; i < 36; i++) {
    const sx = (i * 97.3 + t * 14) % W;
    const sy = (i * 53.7 + t * 26) % H;
    g.fillRect(sx, sy, 1.6, 1.6);
  }
  frogMouse.px = frogMouse.x;
  frogMouse.py = frogMouse.y;
  frogRaf = requestAnimationFrame(frogLoop);
}
function bindFrogInput() {
  const move = (cx, cy) => {
    const p = toLocal(cx, cy);
    if (frogMouse.px === null) frogMouse.px = p.x;
    const dx = p.x - frogMouse.px;
    frogMouse.x = p.x; frogMouse.y = p.y;
    if (frogMouse.down) {
      frogRotVel = dx * 0.008;
      frogs.forEach(f => {
        const d = Math.hypot(f.x - p.x, f.y - p.y);
        if (d < 220) {
          const k = (1 - d / 220);
          f.omega += (f.x >= p.x ? 1 : -1) * k * 0.42;
        }
      });
    }
  };
  window.addEventListener('mousemove', e => { if (state.currentPage === 'frog') move(e.clientX, e.clientY); });
  window.addEventListener('mousedown', e => {
    if (state.currentPage !== 'frog') return;
    frogMouse.down = true; move(e.clientX, e.clientY);
  });
  window.addEventListener('mouseup', () => { frogMouse.down = false; frogRotVel *= 0.35; });
  window.addEventListener('mouseleave', () => { frogMouse.down = false; frogMouse.x = null; frogMouse.px = null; frogRotVel *= 0.35; });
  window.addEventListener('touchstart', e => {
    if (state.currentPage === 'frog' && e.touches[0]) { frogMouse.down = true; move(e.touches[0].clientX, e.touches[0].clientY); }
  }, { passive: true });
  window.addEventListener('touchmove', e => {
    if (state.currentPage === 'frog' && e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('touchend', () => { frogMouse.down = false; frogMouse.x = null; frogMouse.px = null; frogRotVel *= 0.35; });
}
function startFrog() {
  frogCtx = frogCanvas.getContext('2d');
  resizeFrogCanvas();
  if (frogRunning) return;
  frogRunning = true;
  frogLastT = performance.now();
  frogRaf = requestAnimationFrame(frogLoop);
}
function stopFrog() {
  frogRunning = false;
  cancelAnimationFrame(frogRaf);
}
/* =========================================================
 * 第二页：星光螺旋圣诞树（颗粒 + 云状漂移雾效）
 * ========================================================= */
const spiralCanvas = document.getElementById('page-spiral').querySelector('#spiral-canvas');
let spiralCtx = null, spiralW = 0, spiralH = 0, spiralDpr = 1;
let spiralRunning = false, spiralRaf = 0, spiralStart = 0, spiralLastT = 0, spiralRot = 0;
let spiralParts = [], spiralStars = [], spiralRibbons = [], spiralFogs = [], spiralGrain = [];
let spiralOrnaments = [], spiralBranches = [], spiralLights = [], spiralGeom = null;
function resizeSpiralCanvas() {
  spiralCtx = spiralCanvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  spiralDpr = dpr;
  spiralW = spiralCanvas.clientWidth; spiralH = spiralCanvas.clientHeight;
  spiralCanvas.width = Math.round(spiralW * dpr); spiralCanvas.height = Math.round(spiralH * dpr);
  spiralCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function buildSpiralTree() {
  spiralParts = []; spiralStars = []; spiralRibbons = []; spiralFogs = []; spiralGrain = [];
  spiralOrnaments = []; spiralBranches = []; spiralLights = [];
  const W = spiralW, H = spiralH;
  const cx = W * 0.5;
  const topY = H * 0.12;
  const botY = H * 0.72;
  const treeH = botY - topY;
  const maxR = Math.min(W * 0.29, treeH * 0.45);
  spiralGeom = { cx, topY, botY, treeH, maxR };

  for (let i = 0; i < 90; i++) {
    spiralStars.push({
      x: Math.random() * W,
      y: Math.random() * H * 0.85,
      r: 0.4 + Math.random() * 1.1,
      ph: Math.random() * 6.28,
      sp: 0.6 + Math.random() * 1.6
    });
  }

  const coneR = (tt) => maxR * (0.05 + 0.95 * Math.pow(tt, 1.08));

  const branchCount = 26;
  for (let b = 0; b < branchCount; b++) {
    const t0 = 0.04 + Math.random() * 0.55;
    const len = 0.22 + Math.random() * 0.34;
    spiralBranches.push({
      phase: Math.random() * Math.PI * 2,
      turns: 2.1 + Math.random() * 1.7,
      t0,
      t1: Math.min(1, t0 + len),
      radiusK: 0.84 + Math.random() * 0.28,
      w: 0.5 + Math.random() * 0.8,
      bright: 0.65 + Math.random() * 0.35,
      ph: Math.random() * 6.28
    });
  }

  const count = Math.max(1000, Math.min(1800, Math.floor(W * H / 170)));
  for (let i = 0; i < count; i++) {
    let t, radius, baseAngle;
    if (Math.random() < 0.62) {
      const br = spiralBranches[(Math.random() * spiralBranches.length) | 0];
      const u = Math.random();
      t = br.t0 + (br.t1 - br.t0) * u;
      baseAngle = br.phase + u * br.turns * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      radius = coneR(t) * br.radiusK * (0.9 + Math.random() * 0.22);
    } else {
      t = Math.pow(Math.random(), 0.9);
      baseAngle = Math.random() * Math.PI * 2;
      radius = coneR(t) * (0.72 + Math.random() * 0.34);
    }
    if (Math.random() < 0.12) radius *= 1.05 + Math.random() * 0.22;
    const gold = Math.random() < 0.035;
    spiralParts.push({
      t, radius, baseAngle,
      yOff: (Math.random() - 0.5) * 6,
      size: 0.5 + Math.random() * 1.1,
      col: gold ? '#ffd98a' : (Math.random() < 0.18 ? '#b9d6ff' : (Math.random() < 0.5 ? '#ffffff' : '#dce8ff')),
      ph: Math.random() * 6.28,
      delay: Math.random() * 0.9,
      sweep: 0.7 + Math.random() * 0.6,
      gold
    });
  }

  for (let s = 0; s < 3; s++) {
    const turns = 3.1 + s * 0.35;
    const n = 52;
    const pts = [];
    for (let k = 0; k < n; k++) {
      const u = k / (n - 1);
      const tt = 0.06 + u * 0.9;
      pts.push({ u, t: tt, phase: s * (Math.PI * 2 / 3) + u * turns * Math.PI * 2, radiusK: 0.99, ph: Math.random() * 6.28 });
    }
    spiralLights.push({ pts });
  }

  const ornCount = 14;
  for (let i = 0; i < ornCount; i++) {
    const t = 0.14 + Math.pow(Math.random(), 0.8) * 0.78;
    const isGift = Math.random() < 0.22;
    spiralOrnaments.push({
      t,
      baseAngle: Math.random() * Math.PI * 2,
      radiusK: 0.94 + Math.random() * 0.06,
      size: (isGift ? 6.5 : 5.8) + t * 6.2,
      kind: isGift ? 'gift' : 'ball',
      ph: Math.random() * 6.28
    });
  }
}

function spiralShade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const gg = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return 'rgb(' + r + ',' + gg + ',' + b + ')';
}

function drawSpiralTrunk(g, cx, botY, maxR, H, t, rot) {
  const w = Math.max(9, maxR * 0.13);
  const h = H * 0.062;
  const x = cx - w / 2, y = botY - H * 0.012;
  const lean = Math.sin(rot) * w * 0.05;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + w, y);
  g.lineTo(x + w * 0.84, y + h);
  g.lineTo(x + w * 0.16, y + h);
  g.closePath();
  const cyl = g.createLinearGradient(x, 0, x + w, 0);
  cyl.addColorStop(0, '#241307');
  cyl.addColorStop(0.18, '#5a3717');
  cyl.addColorStop(0.42, '#c88a48');
  cyl.addColorStop(0.55 + lean / w, '#e8b46a');
  cyl.addColorStop(0.72, '#7a4d22');
  cyl.addColorStop(1, '#1a0e05');
  g.fillStyle = cyl;
  g.fill();
  g.strokeStyle = 'rgba(10,6,2,.6)';
  g.lineWidth = 1;
  g.stroke();
  g.save();
  g.beginPath();
  g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w * 0.84, y + h); g.lineTo(x + w * 0.16, y + h);
  g.closePath(); g.clip();
  for (let i = 0; i < 4; i++) {
    const vx = x + w * (0.18 + i * 0.2);
    g.strokeStyle = i % 2 ? 'rgba(60,34,12,.45)' : 'rgba(255,196,120,.18)';
    g.lineWidth = 1.1;
    g.beginPath();
    g.moveTo(vx, y + 1);
    g.quadraticCurveTo(vx + Math.sin(t * 1.3 + i) * 1.5, y + h * 0.5, vx + (i % 2 ? 1.2 : -1.2), y + h - 1);
    g.stroke();
  }
  const bot = g.createLinearGradient(0, y + h * 0.6, 0, y + h);
  bot.addColorStop(0, 'rgba(0,0,0,0)');
  bot.addColorStop(1, 'rgba(0,0,0,.5)');
  g.fillStyle = bot;
  g.fillRect(x, y + h * 0.6, w, h * 0.4);
  g.restore();
}

function drawSpiralLights(g, lights, rot, cx, topY, treeH, coneR, t, prog, back) {
  lights.forEach((L) => {
    L.pts.forEach((p) => {
      const ang = p.phase + rot;
      const z = Math.sin(ang);
      const dz = (z + 1) / 2;
      if ((z < 0) !== back) return;
      const rr = coneR(p.t) * p.radiusK;
      const x = cx + Math.cos(ang) * rr;
      const y = topY + treeH * p.t;
      const tw = 0.55 + 0.45 * Math.abs(Math.sin(t * 3 + p.ph));
      const a = (back ? 0.20 : 0.70) * tw * prog * (0.5 + 0.5 * dz);
      const r = (back ? 0.9 : 1.5) * (0.7 + 0.5 * dz);
      g.globalAlpha = a;
      g.fillStyle = '#ffd27a';
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      if (!back) {
        g.globalAlpha = a * 0.30;
        g.beginPath(); g.arc(x, y, r * 2.0, 0, Math.PI * 2); g.fill();
      }
    });
  });
  g.globalAlpha = 1;
}

function drawSpiralOrnament(g, op, prog) {
  const { o, x, y, dz, z, r } = op;
  const appear = Math.max(0, Math.min(1, (prog - 0.25) / 0.5));
  if (appear <= 0) return;
  const light = 0.42 + 0.58 * dz;
  g.save();
  g.globalAlpha = appear * (0.55 + 0.45 * dz);
  g.strokeStyle = 'rgba(220,225,240,.55)';
  g.lineWidth = 0.8;
  g.beginPath();
  g.moveTo(x, y - r * 1.6);
  g.quadraticCurveTo(x + Math.sin(z * 2) * r * 0.12, y - r * 1.1, x, y - r * 0.92);
  g.stroke();
  g.fillStyle = 'rgba(0,0,0,.30)';
  g.beginPath(); g.ellipse(x + r * 0.12, y + r * 0.25, r * 0.85, r * 0.5, 0, 0, Math.PI * 2); g.fill();

  if (o.kind === 'gift') {
    const s = r * 1.5;
    const d = s * 0.32;
    g.fillStyle = '#7d1539';
    g.beginPath();
    g.moveTo(x + s / 2, y - s / 2);
    g.lineTo(x + s / 2 + d, y - s / 2 - d * 0.6);
    g.lineTo(x + s / 2 + d, y + s / 2 - d * 0.6);
    g.lineTo(x + s / 2, y + s / 2);
    g.closePath(); g.fill();
    g.fillStyle = '#d63a72';
    g.beginPath();
    g.moveTo(x - s / 2, y - s / 2);
    g.lineTo(x - s / 2 + d, y - s / 2 - d * 0.6);
    g.lineTo(x + s / 2 + d, y - s / 2 - d * 0.6);
    g.lineTo(x + s / 2, y - s / 2);
    g.closePath(); g.fill();
    const fg = g.createLinearGradient(x, y - s / 2, x, y + s / 2);
    fg.addColorStop(0, '#c42a63');
    fg.addColorStop(1, '#8f1746');
    g.fillStyle = fg;
    g.fillRect(x - s / 2, y - s / 2, s, s);
    g.strokeStyle = '#ffd27a';
    g.lineWidth = Math.max(1.2, s * 0.12);
    g.beginPath();
    g.moveTo(x, y - s / 2); g.lineTo(x, y + s / 2);
    g.moveTo(x - s / 2, y); g.lineTo(x + s / 2, y);
    g.stroke();
    g.beginPath();
    g.moveTo(x + s / 2 + d * 0.5, y - s / 2 - d * 0.3);
    g.lineTo(x + s / 2 + d * 0.5, y + s / 2 - d * 0.3);
    g.stroke();
    g.fillStyle = '#ffd27a';
    g.beginPath(); g.arc(x, y - s / 2 - d * 0.6, Math.max(1.4, s * 0.13), 0, Math.PI * 2); g.fill();
  } else {
    const hl = x - r * (0.3 + 0.1 * (1 - dz));
    const hy = y - r * 0.38;
    const rg = g.createRadialGradient(hl, hy, r * 0.08, x, y, r);
    rg.addColorStop(0, spiralShade('#ff9ec4', light));
    rg.addColorStop(0.42, spiralShade('#e0447f', light));
    rg.addColorStop(0.8, spiralShade('#a01d4e', light));
    rg.addColorStop(1, spiralShade('#5c0d2c', light));
    g.fillStyle = rg;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(40,5,20,.5)';
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = 'rgba(40,5,20,.25)';
    g.beginPath(); g.ellipse(x, y + r * 0.45, r * 0.8, r * 0.45, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#8a6a2e';
    g.fillRect(x - r * 0.28, y - r * 1.12, r * 0.56, r * 0.22);
    g.fillStyle = '#e0bd6a';
    g.fillRect(x - r * 0.28, y - r * 1.12, r * 0.56, r * 0.1);
    g.fillStyle = 'rgba(255,255,255,' + (0.75 * light) + ')';
    g.beginPath(); g.arc(hl, hy, r * 0.16, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

function drawSpiralTopStar(g, cx, topY, H, t, prog) {
  const sy = topY - H * 0.015;
  g.save();
  g.globalCompositeOperation = 'lighter';
  const beam = g.createLinearGradient(cx, sy - H * 0.16, cx, sy);
  beam.addColorStop(0, 'rgba(255,255,255,0)');
  beam.addColorStop(1, 'rgba(230,240,255,' + (0.26 * prog) + ')');
  g.fillStyle = beam;
  g.beginPath();
  g.moveTo(cx - 2.2, sy - H * 0.16);
  g.lineTo(cx + 2.2, sy - H * 0.16);
  g.lineTo(cx + 1.2, sy);
  g.lineTo(cx - 1.2, sy);
  g.closePath();
  g.fill();
  const glow = g.createRadialGradient(cx, sy, 2, cx, sy, 52);
  glow.addColorStop(0, 'rgba(255,255,255,.95)');
  glow.addColorStop(0.3, 'rgba(200,225,255,.4)');
  glow.addColorStop(1, 'rgba(200,225,255,0)');
  g.fillStyle = glow;
  g.beginPath(); g.arc(cx, sy, 58, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff';
  g.beginPath();
  const R = 17 + Math.sin(t * 2) * 1.3;
  for (let i = 0; i < 16; i++) {
    const a = Math.PI * 2 * i / 16 + t * 0.15;
    const rr = i % 2 === 0 ? R : R * 0.32;
    g.lineTo(cx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
  }
  g.closePath();
  g.fill();
  g.restore();
}

function spiralLoop(now) {
  if (!spiralRunning || !spiralCtx) return;
  const g = spiralCtx;
  const W = spiralW, H = spiralH;
  const dt = Math.min(0.033, Math.max(0.008, (now - spiralLastT) / 1000 || 0.016));
  spiralLastT = now;
  const t = (now - spiralStart) * 0.001;
  spiralRot += dt * 0.18;
  const G = spiralGeom;
  const cx = G.cx, topY = G.topY, botY = G.botY, treeH = G.treeH, maxR = G.maxR;
  const coneR = (tt) => maxR * (0.05 + 0.95 * Math.pow(tt, 1.08));
  const prog = Math.min(1, t / 1.8);

  const bg = g.createRadialGradient(cx, H * 0.46, 10, cx, H * 0.46, Math.max(W, H) * 0.75);
  bg.addColorStop(0, '#0a0f1c');
  bg.addColorStop(0.45, '#05080f');
  bg.addColorStop(1, '#010204');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  const halo = g.createRadialGradient(cx, topY + treeH * 0.5, 10, cx, topY + treeH * 0.5, maxR * 2.3);
  halo.addColorStop(0, 'rgba(130,160,220,.07)');
  halo.addColorStop(0.5, 'rgba(90,110,180,.04)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = halo;
  g.fillRect(0, 0, W, H);

  spiralStars.forEach((s) => {
    const a = 0.15 + 0.5 * Math.abs(Math.sin(t * s.sp + s.ph));
    g.fillStyle = 'rgba(210,225,255,' + a + ')';
    g.fillRect(s.x, s.y, s.r, s.r);
  });

  const groundY = botY + H * 0.012;
  g.save();
  g.globalCompositeOperation = 'lighter';
  const gr = g.createRadialGradient(cx, groundY, 4, cx, groundY, maxR * 1.25);
  gr.addColorStop(0, 'rgba(70,130,96,.20)');
  gr.addColorStop(0.5, 'rgba(40,80,60,.06)');
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr;
  g.beginPath(); g.ellipse(cx, groundY, maxR * 1.25, maxR * 0.22, 0, 0, Math.PI * 2); g.fill();
  g.restore();
  g.fillStyle = 'rgba(0,0,0,.55)';
  g.beginPath(); g.ellipse(cx, groundY + 2, maxR * 0.42, maxR * 0.07, 0, 0, Math.PI * 2); g.fill();

  drawSpiralTrunk(g, cx, botY, maxR, H, t, spiralRot);

  const drawn = [];
  spiralParts.forEach((p) => {
    const ang = p.baseAngle + spiralRot;
    const z = Math.sin(ang);
    const dz = (z + 1) / 2;
    const x = cx + Math.cos(ang) * p.radius;
    const y = topY + treeH * p.t + p.yOff;
    const localT = t - p.delay;
    const pr = Math.max(0, Math.min(1, localT / p.sweep));
    let px, py, alpha;
    if (pr < 1) {
      const e = pr * pr;
      px = cx + (x - cx) * e;
      py = groundY + (y - groundY) * e;
      alpha = 0.25 * pr;
    } else {
      px = x + Math.sin(t * 1.2 + p.ph) * 1.4;
      py = y + Math.cos(t * 1.05 + p.ph) * 1.4;
      alpha = (0.42 + 0.52 * dz) * (0.7 + 0.3 * Math.abs(Math.sin(t * 2.2 + p.ph)));
    }
    drawn.push({ px, py, z, dz, size: p.size * (0.5 + 0.55 * dz), col: p.col, alpha, gold: p.gold });
  });
  drawn.sort((a, b) => a.z - b.z);

  const backBranches = [], frontBranches = [];
  spiralBranches.forEach((br) => {
    const seg = [];
    const N = 46;
    for (let k = 0; k <= N; k++) {
      const u = k / N;
      const tt = br.t0 + (br.t1 - br.t0) * u;
      const ang = br.phase + u * br.turns * Math.PI * 2 + spiralRot;
      const rr = coneR(tt) * br.radiusK;
      seg.push({
        x: cx + Math.cos(ang) * rr,
        y: topY + treeH * tt + Math.sin(t * 1.1 + br.ph + u * 3) * 1.6,
        z: Math.sin(ang),
        dz: (Math.sin(ang) + 1) / 2
      });
    }
    for (let k = 1; k < seg.length; k++) {
      const a = seg[k - 1], b = seg[k];
      const depth = (a.dz + b.dz) / 2;
      (depth < 0.5 ? backBranches : frontBranches).push({ a, b, depth, w: br.w, bright: br.bright });
    }
  });

  g.save();
  g.globalCompositeOperation = 'lighter';
  backBranches.forEach((sg) => {
    g.strokeStyle = 'rgba(180,205,240,' + (0.15 * prog * sg.bright) + ')';
    g.lineWidth = sg.w * 0.7;
    g.beginPath(); g.moveTo(sg.a.x, sg.a.y); g.lineTo(sg.b.x, sg.b.y); g.stroke();
  });
  drawn.filter((d) => d.z < 0).forEach((d) => {
    g.globalAlpha = d.alpha * (0.5 + 0.4 * d.dz);
    g.fillStyle = d.col;
    g.beginPath(); g.arc(d.px, d.py, d.size, 0, Math.PI * 2); g.fill();
  });
  drawSpiralLights(g, spiralLights, spiralRot, cx, topY, treeH, coneR, t, prog, true);
  g.restore();

  const ornProj = spiralOrnaments.map((o) => {
    const ang = o.baseAngle + spiralRot;
    const z = Math.sin(ang);
    const dz = (z + 1) / 2;
    const rr = coneR(o.t) * o.radiusK;
    return { o, x: cx + Math.cos(ang) * rr, y: topY + treeH * o.t, z, dz, r: o.size * (0.55 + 0.6 * dz) };
  }).sort((a, b) => a.z - b.z);
  ornProj.forEach((op) => { if (op.z < 0) drawSpiralOrnament(g, op, prog); });

  g.save();
  g.globalCompositeOperation = 'lighter';
  frontBranches.forEach((sg) => {
    g.strokeStyle = 'rgba(225,238,255,' + (0.34 * prog * sg.bright) + ')';
    g.lineWidth = sg.w;
    g.beginPath(); g.moveTo(sg.a.x, sg.a.y); g.lineTo(sg.b.x, sg.b.y); g.stroke();
  });
  drawn.filter((d) => d.z >= 0).forEach((d) => {
    g.globalAlpha = d.alpha;
    g.fillStyle = d.col;
    g.beginPath(); g.arc(d.px, d.py, d.size, 0, Math.PI * 2); g.fill();
    if (d.gold && d.dz > 0.55) {
      g.globalAlpha = d.alpha * 0.5;
      g.beginPath(); g.arc(d.px, d.py, d.size * 2.4, 0, Math.PI * 2); g.fill();
    }
  });
  drawSpiralLights(g, spiralLights, spiralRot, cx, topY, treeH, coneR, t, prog, false);
  g.restore();
  g.globalAlpha = 1;

  ornProj.forEach((op) => { if (op.z >= 0) drawSpiralOrnament(g, op, prog); });

  drawSpiralTopStar(g, cx, topY, H, t, prog);

  spiralRaf = requestAnimationFrame(spiralLoop);
}

function startSpiral() {
  spiralCtx = spiralCanvas.getContext('2d');
  resizeSpiralCanvas();
  buildSpiralTree();
  if (spiralRunning) return;
  spiralRunning = true;
  spiralStart = performance.now();
  spiralRaf = requestAnimationFrame(spiralLoop);
}
function stopSpiral() {
  spiralRunning = false;
  cancelAnimationFrame(spiralRaf);
}
/* ========== 前两页按钮事件 ========== */
document.getElementById('frog-next-btn').addEventListener('click', e => {
  e.stopPropagation();
  flashEl.classList.add('show');
  setTimeout(() => {
    switchPage('spiral');
    setTimeout(() => flashEl.classList.remove('show'), 280);
  }, 240);
});
document.getElementById('spiral-accept-btn').addEventListener('click', () => {
  flashEl.classList.add('show');
  setTimeout(() => {
    switchPage('cover');
    setTimeout(() => flashEl.classList.remove('show'), 280);
  }, 260);
});
const rejectModal = document.getElementById('reject-modal');
const memeSlot = document.getElementById('meme-slot');
document.getElementById('spiral-reject-btn').addEventListener('click', () => {
  rejectModal.classList.add('show');
  memeSlot.innerHTML = CONFIG.images.meme
    ? `<img src="${CONFIG.images.meme}" alt="表情包">`
    : `<div class="img-placeholder">[ 在此插入表情包图片 ]</div>`;
});
document.getElementById('force-accept-btn').addEventListener('click', () => {
  rejectModal.classList.remove('show');
  flashEl.classList.add('show');
  setTimeout(() => {
    switchPage('cover');
    setTimeout(() => flashEl.classList.remove('show'), 280);
  }, 260);
});
/* =========================================================
 * 第三页：原封面（WebGL 粉云 + 城堡 + 星星）
 * ========================================================= */
const cloudCanvas = document.getElementById('cloud-canvas');
let gl = null, cloudProgram = null, cloudUniforms = {}, cloudRunning = false, cloudRaf = 0;
let cloudStart = performance.now();
let trails = [];
let lastTrailTime = 0;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CLOUD_VS = `attribute vec2 aPos; void main(){ gl_Position=vec4(aPos,0.0,1.0); }`;
const CLOUD_FS = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec4 uTrail[12];
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);float a=hash(i),b=hash(i+vec2(1.0,0.0)),c=hash(i+vec2(0.0,1.0)),d=hash(i+vec2(1.0,1.0));return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
float fbm4(vec2 p){float v=0.0,a=0.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*noise(p);p=m*p;a*=0.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/uRes; float aspect=uRes.x/uRes.y; vec2 q=vec2(uv.x*aspect,uv.y); float t=uTime*0.045;
 vec2 disp=vec2(0.0); float open=0.0;
 for(int i=0;i<12;i++){vec4 tr=uTrail[i];if(tr.w<=0.001)continue;vec2 d=uv-tr.xy;d.x*=aspect;float r=tr.z;float f=exp(-dot(d,d)/(r*r))*tr.w;vec2 dir=normalize(d+1e-5);disp+=dir*f*0.11+vec2(-dir.y,dir.x)*f*0.085;open+=f;}
 open=clamp(open,0.0,1.0);
 vec2 cp=q*1.25+disp*2.4;
 float warp=fbm4(cp*1.05+vec2(t*0.25,-t*0.12));
 vec2 cp2=cp+vec2(warp*0.75,fbm4(cp*1.15+3.7-vec2(t*0.1,t*0.06))*0.75+disp.y*0.6);
 float f=fbm4(cp2*1.55+vec2(t*0.16,-t*0.07)+disp*1.8);
 float detail=noise(cp2*5.2-vec2(t*0.3,0.0));
 float bias=uv.x*0.62+(1.0-uv.y)*0.56;
 float dens=smoothstep(0.32,0.80,f*0.78+warp*0.26+bias*0.42-0.10);
 dens*=0.78+detail*0.34; dens*=1.0-smoothstep(0.12,0.85,open)*0.78;
 vec3 skyTop=vec3(0.93,0.84,0.95), skyMid=vec3(0.82,0.68,0.93), skyBot=vec3(0.45,0.34,0.68);
 vec3 sky=mix(skyBot,skyMid,smoothstep(0.0,0.55,uv.y)); sky=mix(sky,skyTop,smoothstep(0.45,1.0,uv.y)); sky=mix(sky,vec3(0.86,0.80,0.98),uv.x*0.35);
 vec3 cloudShadow=mix(vec3(0.55,0.38,0.78),vec3(0.78,0.42,0.72),uv.x);
 vec3 cloudMain=mix(vec3(0.98,0.56,0.80),vec3(1.0,0.57,0.56),smoothstep(0.30,0.92,uv.x+(1.0-uv.y)*0.30));
 vec3 cloudLight=vec3(1.0,0.88,0.95);
 float shade=smoothstep(0.08,0.82,f*0.9+(warp-0.5)*0.9);
 vec3 col=mix(cloudShadow,cloudMain,shade);
 float rim=smoothstep(0.70,0.97,dens)*smoothstep(0.42,0.9,detail+warp*0.55);
 col=mix(col,cloudLight,rim*0.85); col=mix(sky,col,dens); col+=vec3(1.0,0.86,0.92)*0.10*dens;
 vec2 sg=uv*vec2(aspect,1.0)*95.0; vec2 sid=floor(sg); float sr=hash(sid);
 if(sr>0.986){vec2 sf=fract(sg)-0.5;float sdist=length(sf);float tw=0.55+0.45*sin(uTime*2.2+sr*60.0);float star=smoothstep(0.16,0.0,sdist)*tw*smoothstep(0.15,0.9,uv.y);col+=vec3(1.0,0.97,1.0)*star*0.9*(1.0-dens*0.7);}
 col*=1.0-smoothstep(0.16,0.0,uv.y)*0.38;
 float vig=smoothstep(0.92,0.25,length((uv-0.5)*vec2(1.0,1.15)));
 col*=0.86+vig*0.14; gl_FragColor=vec4(col,1.0);
}`;
function compileShader(type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src); gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(sh));
  return sh;
}
function initCloudGL() {
  if (gl) return true;
  gl = cloudCanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }) || cloudCanvas.getContext('experimental-webgl');
  if (!gl) return false;
  const vs = compileShader(gl.VERTEX_SHADER, CLOUD_VS);
  const fs = compileShader(gl.FRAGMENT_SHADER, CLOUD_FS);
  cloudProgram = gl.createProgram();
  gl.attachShader(cloudProgram, vs); gl.attachShader(cloudProgram, fs); gl.linkProgram(cloudProgram);
  if (!gl.getProgramParameter(cloudProgram, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(cloudProgram)); gl = null; return false; }
  gl.useProgram(cloudProgram);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(cloudProgram, 'aPos');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  cloudUniforms = {
    uRes: gl.getUniformLocation(cloudProgram, 'uRes'),
    uTime: gl.getUniformLocation(cloudProgram, 'uTime'),
    uTrail: gl.getUniformLocation(cloudProgram, 'uTrail[0]')
  };
  return true;
}
function resizeCloud() {
  if (!gl) return;
  const small = Math.min(window.innerWidth, window.innerHeight) < 520;
  const dpr = Math.min(window.devicePixelRatio || 1, small ? 0.85 : 1.25);
  const w = Math.max(1, Math.round(cloudCanvas.clientWidth * dpr));
  const h = Math.max(1, Math.round(cloudCanvas.clientHeight * dpr));
  if (cloudCanvas.width !== w || cloudCanvas.height !== h) { cloudCanvas.width = w; cloudCanvas.height = h; }
  gl.viewport(0, 0, w, h);
}
function startCloud() {
  if (!gl && !initCloudGL()) { cloudCanvas.style.display = 'none'; return; }
  cloudCanvas.style.display = 'block'; resizeCloud();
  if (cloudRunning) return;
  cloudRunning = true; cloudStart = performance.now();
  cloudRaf = requestAnimationFrame(cloudLoop);
}
function stopCloud() { cloudRunning = false; cancelAnimationFrame(cloudRaf); }
const trailData = new Float32Array(12 * 4);
function cloudLoop(now) {
  if (!cloudRunning || !gl) return;
  resizeCloud();
  const t = (now - cloudStart) * 0.001;
  const decay = Math.pow(0.935, reduceMotion ? 0.25 : 1);
  for (let i = 0; i < trails.length; i++) trails[i].life *= decay;
  while (trails.length && trails[0].life < 0.02) trails.shift();
  trailData.fill(0);
  for (let i = 0; i < Math.min(12, trails.length); i++) {
    const tr = trails[i];
    trailData[i*4] = tr.x; trailData[i*4+1] = tr.y; trailData[i*4+2] = 0.135; trailData[i*4+3] = tr.life;
  }
  gl.uniform2f(cloudUniforms.uRes, cloudCanvas.width, cloudCanvas.height);
  gl.uniform1f(cloudUniforms.uTime, reduceMotion ? t * 0.25 : t);
  gl.uniform4fv(cloudUniforms.uTrail, trailData);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  cloudRaf = requestAnimationFrame(cloudLoop);
}
function addTrail(clientX, clientY) {
  const local = toLocal(clientX, clientY);
  const w = cloudCanvas.clientWidth || window.innerWidth;
  const h = cloudCanvas.clientHeight || window.innerHeight;
  const nx = Math.max(0, Math.min(1, local.x / w));
  const ny = Math.max(0, Math.min(1, 1 - local.y / h));
  const now = performance.now();
  if (trails.length && now - lastTrailTime < 32) {
    const last = trails[trails.length - 1]; last.x = nx; last.y = ny; last.life = 1;
  } else {
    trails.push({ x: nx, y: ny, life: 1 });
    if (trails.length > 12) trails.shift();
    lastTrailTime = now;
  }
}
function bindCloudInput() {
  window.addEventListener('mousemove', e => { if (state.currentPage === 'cover') addTrail(e.clientX, e.clientY); });
  window.addEventListener('touchmove', e => { if (state.currentPage === 'cover' && e.touches[0]) addTrail(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  window.addEventListener('touchstart', e => { if (state.currentPage === 'cover' && e.touches[0]) addTrail(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
}
/* ========== 封面星星 ========== */
const STAR_TEXTS = [
  '“看看那些星星，过去伟大的君王们，正在星星上俯视着我们。……所以每当你感到孤单的时候，记住，那些君王永远会在那里指引你，我也一样。”——《狮子王》',
  '“右边第二颗星，一直飞到天亮。这就是通往永无岛的路线，超梦幻。”——《彼得潘》',
  '“此刻我在这里，在星光里眨着眼；此刻我在这里，忽然看清了一切。”——《魔发奇缘》',
  '“纵使相隔遥远，我仍把你放在心里；在我们分开的每一夜，我都为你唱一首秘密的歌。”——《寻梦环游记》'
];
const starTextEl = document.getElementById('star-text');
const disneyLine = document.getElementById('disney-line');
const castleSilhouette = document.querySelector('.castle-silhouette');
const goBtn = document.getElementById('go-btn');
let starTextTimer = null;
function showStarText(text) {
  starTextEl.textContent = text; starTextEl.classList.add('show');
  clearTimeout(starTextTimer);
  starTextTimer = setTimeout(() => starTextEl.classList.remove('show'), 5200);
}
function bindStars() {
  document.querySelectorAll('.star').forEach(el => {
    const hint = document.createElement('div');
    hint.className = 'star-hint';
    hint.textContent = '点我！';
    el.appendChild(hint);
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.index);
      if (state.starsLit[idx]) return;
      state.starsLit[idx] = true; el.classList.add('lit');
      showStarText(STAR_TEXTS[idx]);
      if (state.starsLit.every(Boolean)) {
        setTimeout(() => {
          castleSilhouette.classList.add('lit');
          disneyLine.classList.add('show');
          goBtn.classList.remove('hidden');
          goBtn.classList.add('show');
        }, 600);
      }
    });
  });
}
goBtn.addEventListener('click', () => {
  playSfx(audioEls.sfxEnvelope);
  flashEl.classList.add('show');
  setTimeout(() => {
    switchPage('quiz');
    startQuiz();
    setTimeout(() => flashEl.classList.remove('show'), 300);
  }, 350);
});
/* =========================================================
 * 第四页：像素小屋 Canvas
 * ========================================================= */
const sceneCanvas = document.getElementById('scene-canvas');
let sceneCtx = null, sceneStatic = null, sceneMeta = null;
let sceneW = 480, sceneH = 270, sceneRunning = false, sceneRaf = 0, sceneStart = 0;
function seededRand(seedObj) { seedObj.s = (seedObj.s * 1664525 + 1013904223) >>> 0; return seedObj.s / 4294967296; }
function buildPixelScene(W, H) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const R = (x,y,w,h,col) => { g.fillStyle = col; g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); };
  const seed = { s: 20241225 }; const rnd = () => seededRand(seed);
  const B = 46, F = 206;
  R(0,B,W,F-B,'#263b49'); R(0,B,W,14,'#20323e');
  for (let y=B+16; y<F; y+=7) for (let x=0; x<W; x+=9) {
    if (rnd()<0.18) R(x+rnd()*4,y+rnd()*3,2+rnd()*3,1+rnd()*2,'#2e4656');
    else if (rnd()<0.12) R(x,y,2,2,'#1e303c');
  }
  R(0,F-18,W,18,'#1c2c38'); R(0,F-18,W,2,'#2f4655');
  R(0,0,W,B,'#362115');
  for (let y=0; y<36; y+=6) {
    R(0,y,W,5,y%12===0?'#4b2e1b':'#412818'); R(0,y+4,W,1,'#2a180d');
    for (let x=0; x<W; x+=34) if (rnd()<0.5) R(x+rnd()*22,y+1,10+rnd()*16,1,'#5a3a22');
  }
  for (let i=0; i<W; i+=40) R(i,2,3,30,'#2c1a0e');
  R(0,30,W,12,'#6b4226'); R(0,30,W,2,'#8a5a34'); R(0,40,W,2,'#3a2212'); R(0,B-4,W,4,'#1e120a');
  R(0,F,W,H-F,'#3b2617');
  for (let y=F; y<H; y+=11) {
    R(0,y,W,1,'#2a180d'); R(0,y+1,W,1,'#4a3120');
    for (let x=0; x<W; x+=44) {
      R(x+(y%22===0?0:18),y,1,10,'#2a180d');
      if (rnd()<0.3) R(x+rnd()*30,y+3,12+rnd()*14,1,'#543a25');
    }
  }
  R(0,F-5,W,6,'#5a3a22'); R(0,F-5,W,1,'#8a5a34'); R(0,F,W,2,'#24140b');
  const rugX=108, rugW=Math.max(160,W-270), rugY=224, rugH=34;
  R(rugX,rugY,rugW,rugH,'#6e2a26'); R(rugX+4,rugY+4,rugW-8,rugH-8,'#c9a878');
  R(rugX+8,rugY+8,rugW-16,rugH-16,'#9c4436'); R(rugX+14,rugY+12,rugW-28,rugH-24,'#7a2e2a');
  for (let x=rugX+16; x<rugX+rugW-16; x+=18) {
    R(x,rugY+10,8,3,'#d9b88a'); R(x+5,rugY+16,8,3,'#3f6e6a'); R(x+1,rugY+22,8,3,'#c96a4a');
  }
  R(rugX,rugY,3,rugH,'#4a1c18'); R(rugX+rugW-3,rugY,3,rugH,'#4a1c18');
  for (let x=rugX; x<rugX+rugW; x+=5) R(x,rugY+rugH,2,2,'#d9b88a');
  const win = { x:22, y:62, w:100, h:108 };
  R(win.x-6,win.y-6,win.w+12,win.h+12,'#6b4226'); R(win.x-6,win.y-6,win.w+12,3,'#8a5a34');
  R(win.x-2,win.y-2,win.w+4,win.h+4,'#3e2414');
  R(win.x,win.y,win.w,win.h,'#9fc2dc'); R(win.x,win.y,win.w,34,'#b8d6ea'); R(win.x,win.y+60,win.w,48,'#dcecf6');
  for (let i=0; i<win.w; i+=6) { const hgt=10+Math.round(8*Math.sin(i*0.08)+6*Math.sin(i*0.21)); R(win.x+i,win.y+win.h-hgt-6,6,hgt+6,'#eef7fc'); }
  R(win.x+66,win.y+72,4,26,'#5b6b78'); R(win.x+56,win.y+78,24,5,'#7f93a2'); R(win.x+58,win.y+70,20,8,'#6d7f8d');
  R(win.x+12,win.y+10,4,70,'rgba(255,255,255,.35)'); R(win.x+20,win.y+14,2,54,'rgba(255,255,255,.25)');
  R(win.x+48,win.y,4,win.h,'#6b4226'); R(win.x,win.y+52,win.w,4,'#6b4226'); R(win.x+48,win.y,1,win.h,'#8a5a34');
  for (let y=win.y; y<win.y+30; y+=5) { R(win.x,y,win.w,4,'#b48656'); R(win.x,y+3,win.w,1,'#7a5434'); }
  R(win.x,win.y+30,win.w,2,'#6b4226');
  R(win.x-10,win.y-8,12,win.h+20,'#7a3b4a'); R(win.x-7,win.y-8,3,win.h+20,'#9a5262');
  R(win.x+win.w-2,win.y-8,12,win.h+20,'#7a3b4a'); R(win.x+win.w+2,win.y-8,3,win.h+20,'#9a5262');
  R(win.x-12,win.y+win.h,win.w+24,8,'#8a5a34'); R(win.x-12,win.y+win.h,win.w+24,2,'#b48656'); R(win.x-12,win.y+win.h+8,win.w+24,3,'#3a2212');
  const deskX=24, deskY=182, deskW=112, deskH=26;
  R(deskX,deskY,deskW,6,'#7a4e2c'); R(deskX,deskY,deskW,2,'#a87446');
  R(deskX+4,deskY+6,4,deskH,'#5a3822'); R(deskX+deskW-8,deskY+6,4,deskH,'#5a3822');
  R(deskX+26,deskY+8,52,16,'#5a3822'); R(deskX+30,deskY+11,20,4,'#7a4e2c'); R(deskX+54,deskY+11,20,4,'#7a4e2c'); R(deskX+44,deskY+18,16,3,'#3a2212');
  const lamp={x:116,y:158};
  R(lamp.x,lamp.y+14,4,12,'#3a2a1e'); R(lamp.x-5,lamp.y+24,14,3,'#2a1a10'); R(lamp.x-9,lamp.y,22,14,'#3a7a9a');
  R(lamp.x-9,lamp.y,22,3,'#5aa0c0'); R(lamp.x-5,lamp.y+12,14,2,'#ffd76a');
  R(deskX+10,deskY-5,18,5,'#b84a3a'); R(deskX+14,deskY-9,14,4,'#3a6e9a');
  const bx1=152, bx2=W-152, bw=Math.max(88,bx2-bx1);
  R(bx1,50,9,F-50,'#6b4226'); R(bx1,50,2,F-50,'#8a5a34'); R(bx1+7,50,2,F-50,'#3a2212');
  R(bx2-9,50,9,F-50,'#6b4226'); R(bx2-9,50,2,F-50,'#8a5a34'); R(bx2-2,50,2,F-50,'#3a2212');
  R(bx1+12,50,bw-24,22,'#4a2e1c'); R(bx1+14,52,bw-28,18,'#2a1a10');
  for (let x=bx1+18; x<bx2-28; x+=6) {
    const cols=['#c94a4a','#e0a83a','#4a8ac9','#4aa86a','#9a5ac9','#d97a4a'];
    const hh=10+Math.round(rnd()*7);
    R(x,68-hh,4,hh,cols[Math.floor(rnd()*cols.length)]);
  }
  R(bx2-56,46,18,22,'#7a4a2a'); R(bx2-60,50,6,8,'#7a4a2a'); R(bx2-40,50,6,8,'#7a4a2a');
  R(bx2-52,54,3,3,'#1a120c'); R(bx2-45,54,3,3,'#1a120c'); R(bx2-50,59,6,3,'#c99a6a');
  R(bx1+9,78,bw-18,6,'#7a4e2c'); R(bx1+9,78,bw-18,2,'#a87446');
  R(bx1+12,66,bw-24,12,'#c9c2a0'); R(bx1+12,66,bw-24,3,'#e6e0c4');
  R(bx1+16,62,30,6,'#f0ead8'); R(bx1+50,66,bw-62,4,'#b84a3a');
  for (let x=bx1+14; x<bx2-14; x+=18) R(x,58,3,14,'#8a5a34');
  R(bx1+12,56,bw-24,4,'#8a5a34'); R(bx1+12,56,bw-24,1,'#b48656');
  R(bx1+9,104,bw-18,48,'#3a2212'); R(bx1+9,104,bw-18,3,'#7a4e2c'); R(bx1+9,126,bw-18,3,'#7a4e2c'); R(bx1+9,149,bw-18,3,'#7a4e2c');
  for (let row=0; row<2; row++) {
    const ry=112+row*22;
    for (let x=bx1+14; x<bx2-22; x+=5) {
      if (rnd()<0.15) continue;
      const cols=['#c94a4a','#e0a83a','#4a8ac9','#4aa86a','#9a5ac9','#d97a4a','#e8dcc0'];
      const hh=12+Math.round(rnd()*6);
      R(x,ry+(20-hh),4,hh,cols[Math.floor(rnd()*cols.length)]); R(x,ry+(20-hh),4,1,'rgba(255,255,255,.25)');
    }
  }
  R(bx1+9,152,bw-18,6,'#7a4e2c'); R(bx1+9,152,bw-18,2,'#a87446');
  R(bx1+12,158,bw-24,34,'#4a2e1c'); R(bx1+14,160,bw-28,14,'#b7c49a'); R(bx1+14,160,bw-28,3,'#d3ddb8');
  R(bx1+18,156,30,6,'#f0ead8'); R(bx1+18,166,bw-36,8,'#b84a3a'); R(bx1+14,174,bw-28,4,'#8a5a34');
  R(bx1+22,180,bw-44,22,'#5a3822');
  R(bx1+28,184,(bw-60)/2,6,'#7a4e2c'); R(bx1+34+(bw-60)/2,184,(bw-60)/2,6,'#7a4e2c');
  R(bx1+32+(bw-60)/2,187,3,2,'#ffd84d'); R(bx1+bw/2-8,187,3,2,'#ffd84d');
  const lx=bx2-22; R(lx,96,3,F-96,'#8a5a34'); R(lx+12,96,3,F-96,'#8a5a34');
  for (let y=106; y<F-10; y+=16) R(lx,y,15,3,'#7a4e2c');
  const frame=(fx,fy,fw,fh,inner)=>{ R(fx,fy,fw,fh,'#6b4226'); R(fx+2,fy+2,fw-4,fh-4,inner); R(fx,fy,fw,1,'#9a6a40'); };
  frame(138,58,26,22,'#3a6e7a'); R(144,64,6,6,'#ffd84d'); R(153,68,5,5,'#e8dcc0');
  frame(W-190,60,24,20,'#3e6e4a'); R(W-184,65,6,5,'#e8dcc0'); R(W-174,64,4,8,'#d97a4a');
  frame(W-232,56,28,24,'#5a4a7a'); R(W-226,62,6,8,'#ffd84d'); R(W-216,66,6,4,'#7fd8ff');
  const fire={x:W-148,y:128,w:62,h:78};
  R(fire.x-4,fire.y+6,fire.w+8,fire.h-6,'#4a2e1c');
  for (let y=fire.y+8; y<fire.y+fire.h; y+=10) for (let x=fire.x; x<fire.x+fire.w; x+=14) {
    R(x,y,12,8,(Math.floor(x/14)+Math.floor(y/10))%2===0?'#7a3e2a':'#693424'); R(x,y,12,1,'#93503a');
  }
  R(fire.x+10,fire.y+26,fire.w-20,fire.h-26,'#120c0a'); R(fire.x+8,fire.y+24,fire.w-16,4,'#2a1a12');
  R(fire.x-10,fire.y-4,fire.w+20,8,'#8a5a34'); R(fire.x-10,fire.y-4,fire.w+20,2,'#b48656'); R(fire.x-10,fire.y+4,fire.w+20,2,'#3a2212');
  R(fire.x+4,fire.y-16,8,12,'#c94a4a'); R(fire.x+4,fire.y-16,8,3,'#f0ead8');
  R(fire.x+fire.w-16,fire.y-14,6,10,'#e8dcc0'); R(fire.x+fire.w-15,fire.y-18,4,4,'#ffd84d');
  const tree={cx:W-44,top:66,bottom:204};
  R(tree.cx-6,186,12,20,'#5a3822'); R(tree.cx-6,186,3,20,'#7a4e2c');
  const layers=[{y:66,h:44,hw:22},{y:94,h:48,hw:30},{y:124,h:52,hw:38},{y:156,h:46,hw:44}];
  layers.forEach(ly=>{
    for (let row=0; row<ly.h; row++) {
      const frac=row/ly.h, half=Math.round(ly.hw*frac)+2;
      const col=row%8===0?'#1f6b3a':(row<ly.h*0.4?'#2f8f4f':'#257a43');
      R(tree.cx-half,ly.y+row,half*2,1,col);
      R(tree.cx-half,ly.y+row,Math.max(2,Math.round(half*0.35)),1,'#3aa05e');
      R(tree.cx+half-Math.max(2,Math.round(half*0.3)),ly.y+row,Math.max(2,Math.round(half*0.3)),1,'#1b5a32');
    }
  });
  R(tree.cx-3,tree.top-10,6,6,'#ffd84d'); R(tree.cx-1,tree.top-14,2,10,'#ffe9a0'); R(tree.cx-5,tree.top-8,10,2,'#ffe9a0');
  const treeLights=[
    {x:tree.cx-10,y:84,c:'#ffd84d'},{x:tree.cx+12,y:100,c:'#ff6b6b'},{x:tree.cx-20,y:112,c:'#7fd8ff'},
    {x:tree.cx+20,y:128,c:'#ff9ecb'},{x:tree.cx-26,y:142,c:'#ffd84d'},{x:tree.cx+8,y:152,c:'#8fff9e'},
    {x:tree.cx-32,y:164,c:'#ff6b6b'},{x:tree.cx+28,y:174,c:'#7fd8ff'},{x:tree.cx-12,y:186,c:'#ff9ecb'}
  ];
  treeLights.forEach(l=>R(l.x,l.y,3,3,l.c));
  const gifts=[
    {x:W-142,y:192,w:20,h:16,c:'#c94a4a',r:'#f0ead8'},
    {x:W-118,y:188,w:24,h:20,c:'#2a9d8f',r:'#ffd84d'},
    {x:W-90,y:194,w:18,h:14,c:'#f4a261',r:'#f0ead8'},
    {x:W-124,y:206,w:16,h:12,c:'#5a6ac9',r:'#ff9ecb'}
  ];
  gifts.forEach(gs=>{
    R(gs.x,gs.y,gs.w,gs.h,gs.c); R(gs.x,gs.y,gs.w,2,'rgba(255,255,255,.25)');
    R(gs.x+gs.w/2-2,gs.y,4,gs.h,gs.r); R(gs.x,gs.y+gs.h/2-2,gs.w,4,gs.r);
    R(gs.x+gs.w/2-5,gs.y-4,4,4,gs.r); R(gs.x+gs.w/2+1,gs.y-4,4,4,gs.r);
  });
  R(W-86,176,36,30,'#3a2212'); R(W-84,178,32,3,'#8a5a34'); R(W-78,184,20,16,'#2a3b49'); R(W-74,188,12,8,'#4aa86a'); R(W-74,188,12,2,'#e8dcc0');
  return {
    canvas:c,
    meta:{
      W,H,B,F,
      lamp:{x:lamp.x+2,y:lamp.y+8},
      fire:{x:fire.x+12,y:fire.y+34,w:fire.w-24,h:fire.h-38},
      treeLights,
      snowRects:[
        {x:win.x+2,y:win.y+34,w:45,h:17},{x:win.x+53,y:win.y+34,w:44,h:17},
        {x:win.x+2,y:win.y+58,w:45,h:48},{x:win.x+53,y:win.y+58,w:44,h:48}
      ],
      dust:[], snow:[]
    }
  };
}
function buildSceneAssets(W,H) {
  const res=buildPixelScene(W,H); sceneStatic=res.canvas; sceneMeta=res.meta;
  sceneMeta.snow=[];
  for (let i=0;i<46;i++) {
    const r=sceneMeta.snowRects[Math.floor(Math.random()*sceneMeta.snowRects.length)];
    sceneMeta.snow.push({ r, x:r.x+Math.random()*(r.w-1), y:r.y+Math.random()*(r.h-1), sp:4+Math.random()*8, ph:Math.random()*6 });
  }
  sceneMeta.dust=[];
  for (let i=0;i<26;i++) sceneMeta.dust.push({ x:20+Math.random()*(W-40), y:60+Math.random()*(H-100), sp:2+Math.random()*4, ph:Math.random()*6, r:Math.random()<0.25?2:1 });
}
function resizeScene() {
  const cw=sceneCanvas.clientWidth||480, ch=sceneCanvas.clientHeight||270;
  const H=270; let W=Math.round(H*(cw/ch)); W=Math.max(430,Math.min(680,W));
  if (W===sceneW && H===sceneH && sceneStatic) return;
  sceneW=W; sceneH=H; sceneCanvas.width=W; sceneCanvas.height=H;
  sceneCtx=sceneCanvas.getContext('2d'); sceneCtx.imageSmoothingEnabled=false;
  buildSceneAssets(W,H);
}
function drawSceneFrame(now) {
  if (!sceneCtx || !sceneStatic) return;
  const g=sceneCtx, t=now*0.001; g.imageSmoothingEnabled=false; g.drawImage(sceneStatic,0,0);
  const M=sceneMeta, W=M.W, H=M.H;
  const lampGlow=g.createRadialGradient(M.lamp.x,M.lamp.y,2,M.lamp.x,M.lamp.y,74);
  const lampA=0.42+Math.sin(t*2.2)*0.04;
  lampGlow.addColorStop(0,`rgba(255,214,120,${lampA})`); lampGlow.addColorStop(0.5,'rgba(255,180,90,.15)'); lampGlow.addColorStop(1,'rgba(255,180,90,0)');
  g.globalCompositeOperation='lighter'; g.fillStyle=lampGlow; g.fillRect(M.lamp.x-80,M.lamp.y-80,160,160);
  const fx=M.fire.x, fy=M.fire.y, fw=M.fire.w, fh=M.fire.h;
  const fireGlow=g.createRadialGradient(fx+fw/2,fy+fh*0.5,4,fx+fw/2,fy+fh*0.5,110);
  const fA=0.5+Math.sin(t*6.3)*0.08+Math.sin(t*11.7)*0.04;
  fireGlow.addColorStop(0,`rgba(255,150,60,${fA})`); fireGlow.addColorStop(0.55,'rgba(255,100,30,.16)'); fireGlow.addColorStop(1,'rgba(255,100,30,0)');
  g.fillStyle=fireGlow; g.fillRect(fx-80,fy-60,200,200);
  g.globalCompositeOperation='source-over';
  const flameCols=['#ff4d1a','#ff7a2a','#ffb03a','#ffe07a','#fff4c8'];
  for (let i=0;i<7;i++) {
    const px=fx+4+i*Math.max(3,Math.floor((fw-8)/6));
    const hgt=8+Math.round(10*Math.abs(Math.sin(t*(6+i*0.7)+i*1.3)));
    for (let k=0;k<hgt;k+=3) {
      const idx=Math.min(flameCols.length-1,Math.floor(k/4));
      const ww=Math.max(2,7-Math.floor(k/4));
      g.fillStyle=flameCols[idx]; g.fillRect(px+(k%2),fy+fh-k-3,ww,3);
    }
  }
  g.globalCompositeOperation='lighter';
  M.treeLights.forEach((l,i)=>{ const a=0.45+0.55*Math.abs(Math.sin(t*2.6+i*1.7)); g.fillStyle=l.c; g.globalAlpha=a; g.fillRect(l.x-1,l.y-1,5,5); g.globalAlpha=1; });
  g.globalCompositeOperation='source-over';
  M.snow.forEach(s=>{ const y=s.y+((t*s.sp+s.ph*10)%s.r.h); const x=s.x+Math.sin(t*1.3+s.ph)*2; g.fillStyle='rgba(255,255,255,.9)'; g.fillRect(Math.round(x),Math.round(y),1.5,1.5); });
  g.globalCompositeOperation='lighter';
  M.dust.forEach(d=>{ const y=d.y+Math.sin(t*0.8+d.ph)*8; const x=d.x+Math.cos(t*0.5+d.ph)*6; g.globalAlpha=0.25+0.25*Math.sin(t*1.7+d.ph); g.fillStyle='#ffe4a8'; g.fillRect(Math.round(x),Math.round(y),d.r,d.r); });
  g.globalAlpha=1; g.globalCompositeOperation='source-over';
  const vig=g.createRadialGradient(W/2,H/2,H*0.35,W/2,H/2,Math.max(W,H)*0.72);
  vig.addColorStop(0,'rgba(0,0,0,0)'); vig.addColorStop(1,'rgba(0,0,0,.42)'); g.fillStyle=vig; g.fillRect(0,0,W,H);
}
function sceneLoop(now) { if (!sceneRunning) return; drawSceneFrame(now); sceneRaf=requestAnimationFrame(sceneLoop); }
function startScene() { resizeScene(); if (sceneRunning) return; sceneRunning=true; sceneStart=performance.now(); sceneRaf=requestAnimationFrame(sceneLoop); }
function stopScene() { sceneRunning=false; cancelAnimationFrame(sceneRaf); }
/* ========== 对话系统 ========== */
const dialogData = {
  start:{speaker:'鹅少',text:'欢迎来到鹅少的小屋！',next:'n2'},
  n2:{speaker:'鹅少',text:'怎么样？！气派吧！',options:[{label:'A 确实气派',next:'n3a'},{label:'B 我觉得不如我家（？）',next:'n3b'}]},
  n3a:{speaker:'鹅少',text:'哼哼 以后多多光临',next:'n4'},
  n3b:{speaker:'鹅少',text:'哼 你今晚别想走了 我倒要让你见识一下！',next:'n4'},
  n4:{speaker:'鹅少',text:'不过首先，圣诞快乐！！！新的一年又要到来啦！',next:'n5'},
  n5:{speaker:'鹅少',text:'在这样幸福的日子里怎么能少得了礼物与祝福呢？！',options:[{label:'好欸！',next:'n6'}]},
  n6:{speaker:'鹅少',text:'但是！乔豆麻得！',options:[{label:'A 鹅少不要卖关子啦',next:'n7a'},{label:'B（捂住鹅少的嘴）女人，告诉我',next:'n7b'}]},
  n7a:{speaker:'鹅少',text:'欸嘿 只有先答对几道题才可以顺利拿到礼物哦',next:'n8'},
  n7b:{speaker:'鹅少',text:'唔 我说 我说 先答题好不好啊姐姐',next:'n8'},
  n8:{speaker:'鹅少',text:'那我开始啦！',options:[{label:'开始！',next:'q1'}]},
  q1:{speaker:'鹅少',text:'第一题 将将！请问：什么人最喜欢讲 冷·笑·话！',options:[
    {label:'A 枣庄人',next:'q1a'},{label:'B 某个叫耿跃桐的人',next:'q1b'},
    {label:'C 沙漠人',next:'q1c'},{label:'D 薇斯纳（）',next:'q1d'}
  ]},
  q1a:{speaker:'鹅少',text:'看来这是枣庄人风评被迫害得最惨的一次，看来是想家了，前进一步吧',advance:true,next:'q1_end'},
  q1b:{speaker:'鹅少',text:'？？？罚你这辈子都得听我讲冷笑话！不准走了，前进一步',advance:true,next:'q1_end'},
  q1c:{speaker:'鹅少',text:'答对啦！很有天分嘛！前进！',advance:true,next:'q1_end'},
  q1d:{speaker:'鹅少',text:'你也要玩原神么……这位向前一步入坑',advance:true,next:'q1_end'},
  q1_end:{speaker:'鹅少',text:'哎呀 沙漠那么热，当然要多讲讲冷笑话啦\n好啦进入第二题！',options:[{label:'有点期待啊',next:'q2'}]},
  q2:{speaker:'鹅少',text:'计算：∫√(x²−a²) dx，怎么样，满足你的设想了吗',options:[
    {label:'A x/2√(x²−a²) − a²/2 ln|x+√(x²−a²)| + C',next:'q2a'},
    {label:'B x/2√(x²−a²) − a²/2 ln|x+√(x²−a²)|',next:'q2b'},
    {label:'C x/2√(x²−a²) + a²/2 ln|x+√(x²−a²)| + C',next:'q2c'},
    {label:'D x/2√(x²−a²) + a²/2 ln|x+√(x²−a²)|',next:'q2d'}
  ]},
  q2a:{speaker:'鹅少',text:'好欸！选对了！恭喜你又离礼物进了一步',advance:true,next:'q2_end'},
  q2b:{speaker:'鹅少',text:'这是选择题欸！你怎么敢的！这次是罚你前进一步挨打',advance:true,next:'q2_end'},
  q2c:{speaker:'鹅少',text:'就差一点点啊，原谅你了，前进一步',advance:true,next:'q2_end'},
  q2d:{speaker:'鹅少',text:'完了啊，这是要挂科了啊，前进一步吧，不为难你了',advance:true,next:'q2_end'},
  q2_end:{speaker:'鹅少',text:'怎么样？有水平吧',options:[{label:'A 有点意思',next:'q3'},{label:'B 嘁 再出数学题就出去',next:'q3'}]},
  q3:{speaker:'鹅少',text:'好啦好啦 进入第三题\n请问：鹅少的属性是什么呢？！',options:[
    {label:'A infj天蝎',next:'q3x'},{label:'B 是M！（）',next:'q3x'},
    {label:'C 二次元粉毛美少女控！',next:'q3x'},{label:'D 阴郁重力系',next:'q3x'}
  ]},
  q3x:{speaker:'鹅少',text:'哈哈 很为难吧',next:'q3y'},
  q3y:{speaker:'鹅少',text:'其实，这题是送分题！四个都对！（M不是真M！喂喂喂）\n前进一步吧！',advance:true,next:'q4'},
  q4:{speaker:'鹅少',text:'最后一题了，必须上点难度啊',options:[{label:'兵来将挡！水来土掩！',next:'q4_intro'}]},
  q4_intro:{speaker:'鹅少',text:'简答题！请填写下你想对鹅少说的话吧！记得在结尾署名，可以随便取名，毕竟猜猜是哪位朋友更考验默契！',next:'q4_input'},
  q4_input:{speaker:'鹅少',text:'',special:'message'},
  q4_after:{speaker:'鹅少',text:'感谢你的留言啊',next:'q4_gift'},
  q4_gift:{speaker:'鹅少',text:'同时也恭喜你拿到了最终的礼物！当当当当！',advance:true,special:'card'}
};
const dialogBox=document.getElementById('dialog-box');
const dialogSpeaker=document.getElementById('dialog-speaker');
const dialogText=document.getElementById('dialog-text');
const dialogNext=document.getElementById('dialog-next');
const optionsEl=document.getElementById('options');
const messageModal=document.getElementById('message-modal');
const cardModal=document.getElementById('card-modal');
function startQuiz() {
  state.dialogNode='start'; state.waitingOption=false; state.gooseStep=0;
  document.getElementById('goose').style.left = htmlEl.classList.contains('landscape-mode') ? '5%' : '7%';
  renderDialog('start');
}
function renderDialog(nodeKey) {
  const node=dialogData[nodeKey]; if (!node) return;
  state.dialogNode=nodeKey;
  if (node.special==='message') { openMessageModal(); return; }
  if (node.special==='card') { openCardModal(); return; }
  dialogSpeaker.textContent=node.speaker||'鹅少';
  dialogText.textContent=node.text||'';
  optionsEl.innerHTML='';
  if (node.advance) advanceGoose();
  if (node.options && node.options.length) {
    state.waitingOption=true; dialogNext.style.display='none';
    node.options.forEach(opt=>{
      const btn=document.createElement('button'); btn.className='option-btn'; btn.textContent=opt.label;
      btn.addEventListener('click', e=>{
        e.stopPropagation(); optionsEl.innerHTML=''; state.waitingOption=false; renderDialog(opt.next);
      });
      optionsEl.appendChild(btn);
    });
  } else {
    state.waitingOption=false; dialogNext.style.display='block';
  }
}
dialogBox.addEventListener('click', ()=>{
  if (state.waitingOption) return;
  const node=dialogData[state.dialogNode];
  if (node && node.next) renderDialog(node.next);
});
function advanceGoose() {
  if (state.gooseStep>=4) return;
  state.gooseStep++;
  const goose=document.getElementById('goose');
  const pos = htmlEl.classList.contains('landscape-mode')
    ? ['5%','18%','31%','44%','57%']
    : ['7%','20%','33%','46%','59%'];
  goose.style.left=pos[state.gooseStep];
}
/* ========== 留言 + Supabase ========== */
const messageInput=document.getElementById('message-input');
const signatureInput=document.getElementById('signature-input');
const messageSubmit=document.getElementById('message-submit');
const messageForm=document.getElementById('message-form');
const messageDone=document.getElementById('message-done');
const messageAgain=document.getElementById('message-again');
const messageContinue=document.getElementById('message-continue');
function resetMessageForm() {
  messageInput.value=''; signatureInput.value='';
  messageForm.style.display='block';
  messageDone.style.display='none';
}
function openMessageModal() {
  resetMessageForm();
  messageModal.classList.add('show');
  setTimeout(()=>messageInput.focus(),50);
}
messageSubmit.addEventListener('click', async ()=>{
  const msg=messageInput.value.trim(), sig=signatureInput.value.trim();
  if (!msg) { alert('先写点想对鹅少说的话吧～'); return; }
  if (!sig) { alert('记得署名哦～'); return; }
  messageSubmit.disabled=true; messageSubmit.textContent='提交中…';
  await submitMessage(msg,sig);
  messageSubmit.disabled=false; messageSubmit.textContent='提交';
  messageForm.style.display='none';
  messageDone.style.display='block';
});
messageAgain.addEventListener('click', ()=>{
  resetMessageForm();
  setTimeout(()=>messageInput.focus(),50);
});
messageContinue.addEventListener('click', ()=>{
  messageModal.classList.remove('show');
  renderDialog('q4_after');
});
async function submitMessage(message, signature) {
  try {
    const list = JSON.parse(localStorage.getItem('goose_wishes') || '[]');
    list.push({ message, signature, time: new Date().toISOString() });
    localStorage.setItem('goose_wishes', JSON.stringify(list));
  } catch (e) {}

  const { url, anonKey, table } = CONFIG.supabase;
  if (!url || !anonKey) return true;

  const endpoint = `${url.replace(/\/$/, '')}/rest/v1/${table}`;
  console.log('POST URL:', endpoint);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': anonKey,
        'Authorization': `Bearer ${anonKey}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({ message, signature })
    });

    console.log('Supabase status:', res.status);
    if (!res.ok) {
      const errText = await res.text();
      console.error('Supabase 返回内容:', errText);
    }
  } catch (e) {
    console.warn('Supabase 提交失败，已保存本地', e);
  }
  return true;
}
/* ========== 信件匹配 ========== */
const cardNameInput=document.getElementById('card-name');
const cardOpenBtn=document.getElementById('card-open-btn');
const nameStep=document.getElementById('name-step');
const letterStep=document.getElementById('letter-step');
const letterToName=document.getElementById('letter-to-name');
const letterContentEl=document.getElementById('letter-content');
const cardCloseBtn=document.getElementById('card-close');
function openCardModal() {
  cardModal.classList.add('show');
  nameStep.style.display='flex';
  letterStep.style.display='none';
  cardNameInput.value='';
  letterToName.textContent='';
  letterContentEl.textContent='';
  letterContentEl.scrollTop=0;
  setTimeout(()=>cardNameInput.focus(),60);
}
cardOpenBtn.addEventListener('click', ()=>{
  const name=cardNameInput.value.trim();
  if (!name) { alert('先输入你的名字吧～'); return; }
  const matched = LETTERS.find(item => item.name && item.name === name);
  const letter = matched || DEFAULT_LETTER;
  letterToName.textContent = name;
  letterContentEl.textContent = letter.content;
  nameStep.style.display='none';
  letterStep.style.display='flex';
});
cardCloseBtn.addEventListener('click', ()=>{
  cardModal.classList.remove('show');
  blackoutEl.classList.add('show');
  setTimeout(() => {
    switchPage('end');
    setTimeout(() => blackoutEl.classList.remove('show'), 400);
  }, 600);
});
/* =========================================================
 * 第五页：结尾烟花
 * ========================================================= */
const fireCanvas=document.getElementById('firework-canvas');
let fireCtx=null, fireRunning=false, fireRaf=0, fireTimer=null;
let fireBalls=[], fireParts=[], stars=[], buildings=[];
let fireW=0, fireH=0, fireDpr=1;
const GOOSE_ART = [
  '........WWWW........',
  '.......WWWWWW.......',
  '......WWWWWWWW......',
  '......WWEEWWWW......',
  '.....WWWEEWWWWOO....',
  '.....WWWWWWWWWOOO...',
  '......WWWWWWWW......',
  '.......WWWWWW.......',
  '........WWWW........',
  '.......WWWWWW.......',
  '.....WWWWWWWWWW.....',
  '...WWWWWWWWWWWWWW...',
  '..RWWWWWWWWWWWWWWW..',
  '..RRWWWWWWWWWWWWWW..',
  '..RRRWWWWWWWWWWWWW..',
  '...RWWWWWWWWWWWWW...',
  '....WWWWWWWWWWWW....',
  '....WWWW....WWWW....',
  '....WWWW....WWWW....',
  '....OOOO....OOOO....'
];
const GOOSE_COLORS={W:'#fff1c9',O:'#ff9f1c',E:'#ff4d6d',R:'#e63946'};
function resizeFire() {
  fireDpr=Math.min(window.devicePixelRatio||1,2);
  fireW=fireCanvas.clientWidth||window.innerWidth;
  fireH=fireCanvas.clientHeight||window.innerHeight;
  fireCanvas.width=Math.round(fireW*fireDpr); fireCanvas.height=Math.round(fireH*fireDpr);
  fireCtx.setTransform(fireDpr,0,0,fireDpr,0,0);
}
function buildCityAndStars() {
  stars=[];
  for (let i=0;i<90;i++) stars.push({x:Math.random()*fireW,y:Math.random()*fireH*0.72,r:0.6+Math.random()*1.4,ph:Math.random()*6,sp:1+Math.random()*2});
  buildings=[]; let x=-10;
  while (x<fireW+20) {
    const w=24+Math.random()*46, h=40+Math.random()*120, windows=[];
    for (let wy=8; wy<h-8; wy+=10) for (let wx=4; wx<w-4; wx+=8) {
      if (Math.random()<0.35) windows.push({x:wx,y:wy,c:Math.random()<0.75?'#ffd76a':'#8fd8ff',ph:Math.random()*6});
    }
    buildings.push({x,w,h,windows}); x+=w+2+Math.random()*8;
  }
}
function initFirework() {
  fireCtx=fireCanvas.getContext('2d'); resizeFire(); buildCityAndStars();
  fireBalls=[]; fireParts=[];
  if (fireRunning) return;
  fireRunning=true; fireRaf=requestAnimationFrame(fireLoop);
  if (fireTimer) clearInterval(fireTimer);
  fireTimer=setInterval(()=>{
    if (!fireRunning) return;
    spawnBall(fireW*(0.12+Math.random()*0.76),fireH*(0.16+Math.random()*0.32),randomFireColor());
  },1200);
  setTimeout(()=>{ spawnBall(fireW*0.28,fireH*0.3,randomFireColor()); spawnBall(fireW*0.72,fireH*0.26,randomFireColor()); },450);
}
function randomFireColor() {
  const p=['#ffd84d','#ff9ecb','#7fd8ff','#8fff9e','#ff6b6b','#ffffff','#f6d365'];
  return p[Math.floor(Math.random()*p.length)];
}
function spawnBall(x,y,color,goose) {
  fireBalls.push({x,y,sx:x,sy:fireH+8,curY:fireH+8,vy:-3.4-Math.random()*0.8,color,goose:!!goose});
}
function spawnGooseFirework() { spawnBall(fireW*0.5,fireH*0.34,'#ffe9a8',true); }
function explodeNormal(x,y,color) {
  const count=64+Math.floor(Math.random()*24);
  for (let i=0;i<count;i++) {
    const ang=(Math.PI*2*i)/count+Math.random()*0.25, sp=1.6+Math.random()*3.6;
    fireParts.push({x,y,px:x,py:y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,r:1.2+Math.random()*2,color,life:1,decay:0.012+Math.random()*0.008,mode:'normal'});
  }
}
function explodeGoose(x,y) {
  const rows=GOOSE_ART.length, cols=GOOSE_ART[0].length;
  const cell=Math.max(11,Math.min(17,Math.min(fireW/46, fireH/28)));
  const ox=(cols*cell)/2, oy=(rows*cell)/2;
  for (let r=0;r<rows;r++) for (let c=0;c<cols;c++) {
    const ch=GOOSE_ART[r][c]; if (ch==='.') continue;
    const tx=x+c*cell-ox+cell/2, ty=y+r*cell-oy+cell/2;
    const ang=Math.random()*Math.PI*2, sp=1.2+Math.random()*2.8;
    fireParts.push({
      x:x+Math.cos(ang)*24, y:y+Math.sin(ang)*24,
      px:x, py:y, tx, ty,
      vx:Math.cos(ang)*sp, vy:Math.sin(ang)*sp,
      r: ch==='E'?4.2:(ch==='O'||ch==='R'?3.4:2.8),
      color:GOOSE_COLORS[ch]||'#ffe9a8',
      life:2.0, decay:0.0032, mode:'shape'
    });
  }
  for (let i=0;i<40;i++) {
    const ang=Math.random()*Math.PI*2, sp=2+Math.random()*5;
    fireParts.push({x,y,px:x,py:y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,r:1.2+Math.random()*1.8,color:'#ffe9a8',life:1.1,decay:0.015,mode:'normal'});
  }
}
function fireLoop(now) {
  if (!fireRunning) return;
  const g=fireCtx, t=now*0.001, W=fireW, H=fireH;
  const bg=g.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,'#04030c'); bg.addColorStop(0.55,'#0c0a24'); bg.addColorStop(1,'#181030');
  g.fillStyle=bg; g.fillRect(0,0,W,H);
  stars.forEach(s=>{ const a=0.35+0.65*Math.abs(Math.sin(t*s.sp+s.ph)); g.fillStyle=`rgba(255,255,255,${a})`; g.fillRect(s.x,s.y,s.r,s.r); });
  buildings.forEach(b=>{
    const by=H-b.h; g.fillStyle='#070612'; g.fillRect(b.x,by,b.w,b.h+10);
    b.windows.forEach(w=>{ if (Math.sin(t*0.8+w.ph)<=-0.65) return; g.fillStyle=w.c; g.globalAlpha=0.55+0.35*Math.sin(t*1.2+w.ph); g.fillRect(b.x+w.x,by+w.y,3,4); g.globalAlpha=1; });
  });
  for (let i=fireBalls.length-1;i>=0;i--) {
    const b=fireBalls[i]; b.curY+=b.vy; b.vy+=0.025;
    g.beginPath(); g.arc(b.x,b.curY,2.6,0,Math.PI*2); g.fillStyle=b.color; g.shadowColor=b.color; g.shadowBlur=12; g.fill(); g.shadowBlur=0;
    if (b.curY<=b.y || b.vy>=-0.25) {
      if (b.goose) explodeGoose(b.x,b.curY); else explodeNormal(b.x,b.curY,b.color);
      fireBalls.splice(i,1);
    }
  }
  for (let i=fireParts.length-1;i>=0;i--) {
    const p=fireParts[i]; p.px=p.x; p.py=p.y;
    if (p.mode==='shape') { p.x+=(p.tx-p.x)*0.09; p.y+=(p.ty-p.y)*0.09; p.life-=p.decay; }
    else { p.x+=p.vx; p.y+=p.vy; p.vy+=0.03; p.vx*=0.985; p.vy*=0.985; p.life-=p.decay; }
    if (p.life<=0) { fireParts.splice(i,1); continue; }
    g.globalAlpha=Math.max(0,Math.min(1,p.life)); g.strokeStyle=p.color; g.fillStyle=p.color; g.lineWidth=p.r;
    g.beginPath(); g.moveTo(p.px,p.py); g.lineTo(p.x,p.y); g.stroke();
    g.beginPath(); g.arc(p.x,p.y,p.r,0,Math.PI*2); g.shadowColor=p.color; g.shadowBlur=11; g.fill(); g.shadowBlur=0; g.globalAlpha=1;
  }
  fireRaf=requestAnimationFrame(fireLoop);
}
function stopFire() { fireRunning=false; cancelAnimationFrame(fireRaf); if (fireTimer) clearInterval(fireTimer); }
document.getElementById('firework-btn').addEventListener('click', ()=>{ playSfx(audioEls.sfxFirework); spawnGooseFirework(); });
/* =========================================================
 * 初始化
 * ========================================================= */
function init() {
  updateOrientation();
  applyAudioSrc();
  bindFrogInput();
  bindCloudInput();
  bindStars();
  startFrog();
  const tryPlay=()=>{ playMusic(state.currentPage); window.removeEventListener('click',tryPlay); window.removeEventListener('touchstart',tryPlay); };
  window.addEventListener('click',tryPlay,{once:true});
  window.addEventListener('touchstart',tryPlay,{once:true});
  let rzTimer=null;
  const handleResize=()=>{
    clearTimeout(rzTimer);
    rzTimer=setTimeout(()=>{
      updateOrientation();
      if (state.currentPage==='frog') resizeFrogCanvas();
      if (state.currentPage==='spiral') resizeSpiralCanvas();
      if (state.currentPage==='cover') resizeCloud();
      if (state.currentPage==='quiz') resizeScene();
      if (state.currentPage==='end') resizeFire();
    },120);
  };
  window.addEventListener('resize',handleResize);
  window.addEventListener('orientationchange',()=>setTimeout(handleResize,260));
}
document.addEventListener('DOMContentLoaded',init);
document.addEventListener('visibilitychange',()=>{
  if (document.hidden) {
    stopFrog(); stopSpiral(); stopCloud(); stopScene(); stopFire();
  } else {
    if (state.currentPage==='frog') startFrog();
    if (state.currentPage==='spiral') startSpiral();
    if (state.currentPage==='cover') startCloud();
    if (state.currentPage==='quiz') startScene();
    if (state.currentPage==='end') { fireRunning=true; fireRaf=requestAnimationFrame(fireLoop); }
  }
});
