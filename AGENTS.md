# AGENTS.md — 星星人 · 讲机器人(项目手册 / AI 记忆)

> 面向任何接手本仓库的 AI 助手。**动手前先读完本文件**;它同时是人类编辑、AI 工具(Cursor / Codex / Claude Code / omp / Copilot)的唯一约定真源。
> 人类协作流程见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

## 0. 项目是什么

- **是什么**:一套纯静态的中文机器人入门课程网站,零构建、零后端、零 npm 依赖。纯 HTML + CSS + 原生 JS。
- **在线地址**:`https://jugaolin.github.io/robotics-course/`(GitHub Pages,`main` 分支根目录,根有 `.nojekyll`)。
- **本地预览**:`python3 -m http.server 8000`(根目录,或 `npm run serve`)。
- **当前规模**:10 课(`lessons/lesson-01.html` … `lesson-10.html`)+ 3 个实验台(`sim/ik-2link.html`、`sim/pid.html`、`sim/gait.html`)+ 5 个顶层页面。
- **语言**:全站简体中文。

## 1. 目录结构

```
.
├── index.html            课程首页:三句话总纲、分层图、四条入口路径、十课目录、开源索引、十二词术语表
├── framework.html        全景框架:五层闭环、模型/学习两条路线、知识依赖表
├── syllabus.html         课程表:10 课的核心问题、学完能做什么、前置、深度、产出
├── evolution.html        技术演变与名词表:六段时间线、主流技术版图、57 个名词(按层分类,带课程链接)
├── lessons/
│   ├── index.html        课程目录(显示 localStorage 完成状态)
│   └── lesson-01..10.html 课程正文
├── sim/
│   ├── ik-2link.html     二连杆逆运动学实验台(拖动目标点)
│   ├── pid.html          PID 阶跃响应实验台(Kp/Ki/Kd + 预设)
│   └── gait.html         步态相位实验台(步频 / 占空比 / 四步态)
├── assets/
│   ├── style.css         全站唯一样式表(纸色主题 + 深色模式 + 打印 + 响应式)
│   ├── site.js           学习进度(localStorage);TOTAL 常量 = 课数
│   ├── anim-toggle.js    动画手动开关(导航栏按钮)
│   └── lab.js            实验台控件公共脚本
├── .nojekyll             GitHub Pages 不跑 Jekyll
├── README.md / CONTRIBUTING.md / AGENTS.md / CLAUDE.md
└── package.json          仅有 scripts.serve,无真实依赖
```

## 2. 内容红线(绝对不能违反)

以下要求来自课程作者,任何修改都必须保持:

1. **不出现公司名与求职词**:全站不出现公司品牌名(如某机器人公司),不出现「入职 / 招聘 / 岗位 / 简历 / 面试 / 薪资 / 投递」等求职相关内容。课程只讲学习内容。
2. **不设计划与倒计时**:不出现「第几周 / 12 周 / 90 天 / 倒数 / 计划表」等学习计划与天数概念。自检清单只写「做完能演示什么」。
3. **插图必须原创重绘**:所有图都是内联 `<svg>` 原创绘制,严禁引用外部图片、禁止外链图床;图注统一用 `<span class="figtag">图 N · 原创重绘</span>`。
4. **不搬运教材原文**:讲解按公开资料重新组织;开源仓库链接仅作延伸阅读索引。
5. **会变的数字要说明**:星标、年份、版本、薪资类数字(薪资词本身已在红线 1 禁用)需注明「以官网/抓取时为准」;不确定的事实不要编,写「以原始资料为准」。
6. **不泄露隐私**:不把真实人名、邮箱、账号等写进课程页面。

## 3. 写作风格(保持一致)

- **短句、比喻化、直接**:如「别先做计划,装上 Ubuntu,让某个东西在仿真里先动一下」。
- **标点**:中文字间用半角逗号 `,` 和半角冒号 `:`(全站一致,别用全角 `，`/`：`);句号用 `。`;引号用 `「」`;顿号 `、` 正常用。
- **数字与英文两侧**:中文与数字/英文之间用半角空格,如「第 3 课」「10 课」「ROS 2」。
- **每课结构固定**:hero(eyebrow + 大标题 + lede + meta + 课程位置 map) → `hook`(先回答一个反直觉问题) → 2–3 节 `section`(每节 `<h2><span class="idx">01</span>标题</h2>`,配 1 张原创 SVG 图/表) → `take`(三句话总结 + 完成按钮) → `quiz`(一道动手验证题) → `next`(下一课指引) → `footer`。
- **页面标题**:`<title>第 X 课 · 一句话</title>`(首屏 h1 是第二行短句,如「只有几只脚在地上」)。
- **术语**:首次出现写「中文(English)」,并在 `evolution.html` 名词表可查到。
- **HTML 实体**:正文里少用 HTML 实体,直接写 UTF-8 字符。

## 4. 代码与 DOM 契约(改这些会坏功能)

### 4.1 顶部导航(每页必须同步)

每个 HTML 页面都有一模一样的导航条(仅相对路径不同、当前页加 `class="active"`):

**根目录页面**(`index.html`/`framework.html`/`syllabus.html`/`evolution.html`):

```html
<nav class="nav"><div class="nav-in">
  <a class="brand" href="index.html">星星人<span class="dot">·</span>讲机器人</a>
  <div class="nav-links">
    <a href="index.html">首页</a>
    <a href="lessons/">课程</a>
    <a href="framework.html">全景框架</a>
    <a href="syllabus.html">课程表</a>
    <a href="evolution.html">演变史</a>
  </div>
  <button class="anim-toggle" id="animToggle" aria-label="切换动画">开启动画</button>
</div></nav>
```

**`lessons/*` 页面**:所有 href 加 `../` 前缀(课程链接用 `index.html`)。**`sim/*` 页面**同理加 `../`。
导航条只允许 5 个链接:`首页 / 课程 / 全景框架 / 课程表 / 演变史`,顺序不要变。

### 4.2 学习进度(`assets/site.js`)

- 存储键:`localStorage['robotics-course-progress']`,结构 `{l1:true,...}`;每条 key 是 `l` + 课号。
- `var TOTAL = 10;` **必须等于课程数**。加课/删课必改。
- 课程页完成按钮:`<button class="done-btn" data-done-btn="N">标记为读完</button>`(N = 课号,从 1 开始)。
- 首页/课程目录卡片:`<a class="card" href="lessons/lesson-NN.html" data-prog-card="N"><span class="chk"></span>…</a>`。
- 进度文本/条:`<span data-prog-text>0 / 10</span>`、`<i data-prog-bar></i>`;JS 会自动改文字,但初始 HTML 也要写对课数。
- 页面底部必须引入:`<script src="../assets/anim-toggle.js"></script>` 和 `<script src="../assets/site.js"></script>`(根页面路径不带 `../`)。

### 4.3 SVG 插图

- 统一 `viewBox="0 0 520 300"`(小图可 520×160),`role="img"` + `aria-label="一句话描述"`。
- 只使用 `style.css` 已有类:`t`(正文)、`t mut`(次要)、`t acc`(强调)、`t teal`(辅助色)、`t mono acc`、`s-acc`、`s-teal`、`s-fillsoft`、`s-filltsoft`、`s-fillpaper`、`s-fillsurface`、`s-mut`、`s-filla`、`s-fillt`;配色变量 `--accent`(橙)、`--teal`(青)、`--hair`、`--muted`。
- **不要在 SVG 内使用 `<sub>`/`<sup>` 标签**(会破坏渲染/字体缺字形);下标直接用 Unicode(如 `q̈`、`q̇`)或 `tspan` 手动偏移。
- 图必须放在 `<figure>…<figcaption>…</figcaption></figure>` 中,图注注明「图 N · 原创重绘」。

### 4.4 CSS / JS

- 全站只有 `assets/style.css` 一份样式表;不要引入外部 CSS/JS 库。Google Fonts `<link>` 是唯一外链资源,必须保留(断网时回退系统字体)。
- 不要新增构建工具、不要引入 npm 依赖。
- 响应式:窄屏(≤600px)单列;验证要求 390×844 无横向溢出(overflow 检查 `scrollWidth - clientWidth === 0`)。
- 深色模式用 `@media (prefers-color-scheme: dark)`;所有颜色用 CSS 变量,不要写死颜色。
- 页面类结构:`wrap` → `hero` / `hook` / `section` / `take` / `quiz` / `next` / `footer`;表格包在 `<div class="table-wrap"><table>…</table></div>`;正文段落不要在 `section` 外裸写。

### 4.5 链接

- 全站只用**相对路径**;根页面链接写 `lessons/lesson-01.html`,课程页写 `../index.html`、`lesson-02.html`。
- 每个 `next` 区块指向下一课;最后一课的 `next` 指回 `index.html`/`framework.html`(课程收尾)。

## 5. 新增一课 Checklist(保持全站一致)

新增第 N 课(假设 N = 11):

1. **复制模板**:`cp lessons/lesson-10.html lessons/lesson-11.html`,改 `<title>`、`eyebrow`、`h1`、`lede`、`meta`(`前置`/`深度`/`KEYWORDS`)、`map`(当前 step 加 `here`)。
2. **写正文**:按「hook → 2–3 个 `section`(每节一张原创 SVG) → take 三句话 → quiz → next」结构;完成按钮写 `data-done-btn="11"`。
3. **改上一课的 `next`**:把 `lessons/lesson-10.html` 的 `.next` 区块改成指向第 11 课(同时改 `.ti` 与说明文字)。
4. **首页**:`index.html` 的 `.cards` 里加一张 `data-prog-card="11"` 的卡片;同时更新「N 课」文案(hero eyebrow、lede、footer、`0 / 10` 初始文本、"十课目录"标题等所有出现课数的地方)。
5. **课程目录**:`lessons/index.html` 加卡片、改 lede/进度文本/标题里的课数。`lessons/index.html` 里的 `?path=` 文案提到「1 → 10 顺序读」处同步改。
6. **课程表**:`syllabus.html` 表格加一行(编号、核心问题、学完能做什么、前置、深度),并同步标题里的「10 课」。
7. **全景框架**:`framework.html` 的「知识依赖表」按需加一行;若新知识属于新层,同步五层闭环图。
8. **演变史**:`evolution.html` 如有新名词,加到「专业名词表」对应分类(带课程链接)。
9. **改 `assets/site.js`**:`var TOTAL = 10;` → `11`。
10. **更新 README.md** 页面表格与描述中的课数;更新 `evolution.html` 图注/术语引用;**不要**忘记搜索全站残留的旧数字:`grep -rn "10 课\|十课\|0 / 10\|共 10 课\|1→10" --include="*.html" --include="*.md" .`
11. **验证**:跑第 6 节脚本;浏览器 390×844 与 1280×900 逐页看一遍,0 横向溢出、0 控制台报错,勾选第 11 课刷新后进度显示 1/11。

## 6. 验证命令(改完必跑)

### 6.1 链接与标签闭合检查(无依赖,必跑)

```bash
python3 - <<'EOF'
import os, re
bad = 0
for root, _, files in os.walk('.'):
    if '.git' in root: continue
    for f in files:
        if not f.endswith('.html'): continue
        p = os.path.join(root, f); s = open(p, encoding='utf-8').read()
        for m in re.findall(r'(?:href|src)="([^"]+)"', s):
            if m.startswith(('http', '#', 'mailto')): continue
            t = os.path.normpath(os.path.join(root, m.split('?')[0].split('#')[0]))
            if m.endswith('/'): t = os.path.join(t, 'index.html')
            if not os.path.exists(t): bad += 1; print('BROKEN', p, m)
        for tag in ('div', 'section', 'table', 'ul', 'ol', 'figure', 'header', 'footer', 'nav'):
            if len(re.findall(r'<%s[ >]' % tag, s)) != len(re.findall(r'</%s>' % tag, s)):
                print('UNBALANCED', p, tag)
print('broken links:', bad)
EOF
```

### 6.2 渲染冒烟(可选,环境有 Playwright 时)

```bash
python3 - <<'EOF'
from playwright.sync_api import sync_playwright
import pathlib
pages = ['index.html','framework.html','syllabus.html','evolution.html',
         'lessons/index.html','lessons/lesson-01.html','lessons/lesson-10.html']
base = pathlib.Path('.').resolve()
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for w, h in [(390,844), (1280,900)]:
        ctx = b.new_context(viewport={'width': w, 'height': h})
        pg = ctx.new_page(); errs = []
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        for p in pages:
            pg.goto((base/p).as_uri()); pg.wait_for_timeout(250)
            ov = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            print(p, w, 'overflow=', ov, 'errors=', errs[:]); errs.clear()
        ctx.close()
    b.close()
EOF
```

通过标准:所有页面 `overflow= 0`、`errors= []`。

### 6.3 时间线/词汇类内容

改 `evolution.html`:同步「N 个名词」与 `index.html` 里的「十二个词」文案(若词条数变化)。

## 7. 协作与发布

- **分支**:小改动直接 `main`;大改动开 `feat/xxx` 分支提 PR。
- **提交信息**:`feat:` / `fix:` / `docs:` / `style:` + 中文说明(例:`feat: 新增第 11 课`)。详细见 `CONTRIBUTING.md`。
- **同步**:每次改前 `git pull --rebase`;冲突处理见 `CONTRIBUTING.md` 第 4 节。
- **发布**:`main` 推送后 GitHub Pages 1–2 分钟自动重建,无需任何手工发布;验证线上:打开 `https://jugaolin.github.io/robotics-course/`。
- **不要提交**:`.git/`、临时文件、`package-lock.json`(已 gitignore)、任何未脱敏的个人信息。

## 8. 给 AI 的操作约定

1. 开始任务前,先读本文件;若用户指令与本文件冲突,以用户本次显式要求为准,并同步更新本文件(当规则确实变化时)。
2. 改 HTML 时优先沿用现有模板与 CSS 类,不要另起一套样式。
3. 新写中文内容默认半角逗号/冒号,并用 `grep` 检查是否误用了全角标点:
   `grep -rn "，\|：" --include="*.html" . | grep -v "^./sim/"` 应为 0 匹配(`sim/` 里的 JS 注释允许全角)。
4. 改完必须跑第 6.1 节检查并报告结果;有 Playwright 则再跑 6.2。
5. 不要把探索过程、临时脚本留在仓库里;交付时报告改了什么文件、验证结果。
6. 涉及发布(commit/push)时:先 `git status` 确认无无关改动,提交信息用中文,推送后确认 `git ls-remote` 或线上返回 200。
