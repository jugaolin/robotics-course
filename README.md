# 星星人 · 讲机器人

> 一套从零基础出发的机器人课程：把「一台机器怎么知道自己在哪、怎么动、怎么不摔倒」讲清楚，配 3 个可拖动、可调参的网页实验台。

在线阅读：

```
https://jugaolin.github.io/robotics-course/
```

## 页面

| 页面 | 说明 |
|---|---|
| `index.html` | 课程首页：技术栈全景、四条入口路径、十课目录、进度 |
| `framework.html` | 全景框架：感知 → 状态估计 → 规划 → 控制 → 执行，学习贯穿 |
| `syllabus.html` | 课程表：10 课的目标、前置、产出与时长 |
| `evolution.html` | 技术演变与名词表：六段时间线、主流技术版图、按层分类的术语表 |
| `lessons/index.html` | 课程目录（自动显示完成状态） |
| `lessons/lesson-01.html` | 坐标与位姿：为什么机器人第一件事是学「变换」 |
| `lessons/lesson-02.html` | 运动学：正解、逆解、雅可比、奇异 |
| `lessons/lesson-03.html` | 动力学：拉格朗日、质量矩阵、浮动基座与接触 |
| `lessons/lesson-04.html` | 控制：PID → 状态空间 → LQR → MPC |
| `lessons/lesson-05.html` | 足式与双足：步态、质心动力学、全身控制 |
| `lessons/lesson-06.html` | 强化学习与 Sim2Real：MDP、PPO、域随机化 |
| `lessons/lesson-07.html` | 感知与状态估计：里程计、滤波、SLAM |
| `lessons/lesson-08.html` | 操作与 VLA：抓取、力控、模仿学习、大模型 |
| `lessons/lesson-09.html` | 世界模型：学出来的动力学、三个岗位、三条硬边界 |
| `lessons/lesson-10.html` | ROS 2 与工具链：节点、话题、tf2、rviz、rosbag |
| `sim/ik-2link.html` | 实验台：二连杆逆运动学，拖动目标点看关节角与奇异 |
| `sim/pid.html` | 实验台：PID 阶跃响应，调 Kp/Ki/Kd 看超调与稳定 |
| `sim/gait.html` | 实验台：步态相位，调步频与占空比看落脚节奏 |

## 设计

- 无构建步骤、无外部依赖（字体可选，断网也能看）；纯静态 HTML + CSS + 原生 JS。
- 手机优先：`viewport` 适配，单列布局，正文 17px（≤600px 时 16px），触屏控件带 `touch-action`。
- 亮/暗主题跟随系统；动画可用导航栏按钮手动开关。
- 学习进度存在浏览器 `localStorage`，不上传、无账号。

## 本地预览

```bash
python3 -m http.server 8000
# 或者直接双击 index.html
```

## 关于内容

讲解为个人理解后重新组织，插图按概念原创重绘；仓库中出现的开源项目名称与链接均为公开信息，仅作延伸阅读索引，不含任何第三方教材原文或图片。

## 协作与 AI 手册

- 人类协作流程：[CONTRIBUTING.md](CONTRIBUTING.md)(权限、分支、提交规范、冲突处理、提交前检查)
- 给同事与 AI 的项目手册 / 记忆：[AGENTS.md](AGENTS.md)(项目结构、内容红线、页面模板、DOM 契约、验证命令、新课 Checklist)
- Claude Code 读 [CLAUDE.md](CLAUDE.md)(自动引用 `AGENTS.md`),GitHub Copilot 读 `.github/copilot-instructions.md`。
