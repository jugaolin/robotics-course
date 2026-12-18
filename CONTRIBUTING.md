# 协作指南 · 星星人讲机器人

本项目是纯静态网站,没有构建步骤。任何人拿到仓库写权限(Write),改完直接推即可上线;AI 协作请先读 [`AGENTS.md`](AGENTS.md)。

## 1. 第一次参与

1. 仓库 → **Settings → Collaborators → Add people**,由管理员把你的 GitHub 账号加入,权限选 **Write**。
2. 本地克隆并配置身份:

```bash
git clone https://github.com/jugaolin/robotics-course.git
cd robotics-course
git config user.name "你的名字"
git config user.email "你的邮箱"
```

3. 推送认证:GitHub 已不接受密码。用 **Personal Access Token**(Settings → Developer settings → Personal access tokens → 勾选 `repo`)当密码粘贴;或配 SSH key 更省事。

## 2. 日常改动流程

```bash
git pull --rebase          # 每次动手前先拉,减少冲突
# 改文件……
git add -A
git commit -m "feat: 第 5 课补一张 ZMP 示意图"
git push
```

大改动(加一课、改全站版式)建议开分支 + PR:

```bash
git checkout -b lesson-11-planning
# 改完后
git push -u origin lesson-11-planning
# 在 GitHub 上开 Pull Request,管理员 Review 后合入 main
```

提交后 GitHub Pages 会在 1–2 分钟内自动重建上线,无需手动发布。

## 3. 提交信息写法

统一用 `类型: 中文说明`,一行说清改了什么:

| 前缀 | 用在 |
|---|---|
| `feat:` | 新增页面、课程、实验台、功能 |
| `fix:` | 修正错误内容、断链、排版问题 |
| `docs:` | README、指南、注释类改动 |
| `style:` | 仅视觉/CSS 调整,不改内容 |

例:`feat: 新增第 9 课世界模型与第 10 课 ROS 2`、`fix: 修正第 4 课 MPC 小节错别字`。

## 4. 避免冲突

- **按文件分工**:你改 `lessons/lesson-05.html`,同事改 `evolution.html`,基本不会冲突。
- **不要同时改同一文件的同一段**;拼写类小修可以合并成一次提交。
- 遇到冲突:先 `git pull --rebase`,打开冲突文件搜 `<<<<<<<`,决定保留两边的哪部分(或融合),删掉标记后 `git add <文件> && git rebase --continue`,再 `git push`。

## 5. 提交前检查

不需要装任何工具,直接用浏览器打开确认:

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000 ,逐页点一遍导航与链接
```

**必查四项**:

1. 新增或改动的页面,所有站内链接都能点开(无 404)。
2. 手机宽度(约 390px)下没有横向滚动条。
3. 深色模式下文字仍 readable(系统切换深色主题看一次)。
4. 若改了课程数或加了课:首页 / 课程目录 / 课程表的数字一致,`assets/site.js` 的 `TOTAL` 等于课数。

可用下面这段快速检查全部链接与标签闭合(在仓库根目录执行):

```bash
python3 - <<'EOF'
import os, re
bad = 0
for root, _, files in os.walk('.'):
    if '.git' in root: continue
    for f in files:
        if not f.endswith('.html'): continue
        p = os.path.join(root, f)
        s = open(p, encoding='utf-8').read()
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

## 6. 内容红线(全站适用)

- **不出现公司名与求职相关词**:不写「宇树」「入职」「招聘」「岗位」「简历」「面试」「薪资」「投递」等内容,课程只讲学习内容。
- **不设计划/倒计时**:不出现「第几周」「12 周」「90 天」「倒数」等学习计划与天数概念;自检清单只写「做完能演示什么」。
- **只写原创插图**:插图全部为原创重绘的 SVG(**HTML 内联 `<svg>`**,严禁外链第三方图片);引用概念时标「图 N · 原创重绘」。
- **不复制教材原文**:学习内容按公开资料自己重新组织;开源仓库链接可做延伸阅读索引,不贴目录外图片或整段原文。
- **数字带出处**:涉及星标、年份、版本等会变化的数字,写明「以抓取时为准」或「以官网为准」。
- **标点风格**:正文中文使用半角逗号 `,` 与半角冒号 `:`(与现有全站一致),句号用全角 `。`,引号用「」。

## 7. 新增一课的步骤

完整清单见 [`AGENTS.md`](AGENTS.md)「新增一课 Checklist」;核心是:复制相邻课模板 → 写内容与插图 → 同步首页卡、课程目录卡、课程表行、`assets/site.js` 的 `TOTAL` → 改上一课 `.next` 指向新课 → 跑第 5 节检查。

## 8. 用 AI 协作

把仓库交给同事的 AI 工具(Claude Code / Cursor / Codex / omp 等)时,它们会自动读取根目录的 `AGENTS.md`(Claude Code 读 `CLAUDE.md`,其内容指向 `AGENTS.md`)。`AGENTS.md` 已写明:项目结构、内容红线、页面模板、进度条与导航的 JS 契约、验证命令和新课 Checklist,AI 可直接照着改。
