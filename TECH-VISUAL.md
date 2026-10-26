# 科技数码视觉 · 维护说明

2026-10-26：将游戏与数学探索馆统一为深蓝控制台视觉，原版保留于 `versions/v3/game.html`、`versions/v3/index.html`。

## 改动

- 游戏入口：门禁扫描仪、雷达刻度、环形扫描、电路连线、037 号数码读数。
- 游戏机关：分段发光数字、数码管锁槽、凹嵌式数字按键、楼层仪表、终端线索与电源面板。
- 探索馆：深色实验台、青色公式与数字、仪表式导航；图表保留浅色绘图区以保证刻度易读。
- 顶部动效开关：当前浏览器保存选择，两页共用 `math-atlas-motion-v1`。系统开启“减少动态效果”时优先采用静态模式，并显示“静态 · 系统”。

## 数字的实现

没有下载字体或安装依赖。数字由自绘 SVG 七段几何构成；每个数字有亮段与淡色未点亮段。真实文本保留在 `.digital-value` 中，装饰 SVG 设置 `aria-hidden="true"`，不改变按钮的数字含义、复制文本或计算。

`.digital-token` 将千位逗号、小数点与其数字组成不可拆开的读数，避免窄屏下 `9,232` 被分成两行。公式中的运算符与普通说明文字保留正常字体。图表里的 SVG 文本不经此装饰，以保留小字号读数的清晰度。

MutationObserver 只在内容变化后安排一帧检查，不是常驻计时器。更新时暂停观察自身改动，避免重复包装；原有事件和存档 schema 保持兼容。

## 视觉源文件

| 文件 | 作用 |
| --- | --- |
| `tools/tech-shared.css` | 七段字形显示、文本保留、动效开关与静态模式 |
| `tools/digital-display.js` | 0—9 段码、动态内容装饰、动效偏好 |
| `tools/theme-game.css` | 游戏控制台皮肤 |
| `tools/theme-atlas.css` | 数学探索馆皮肤 |
| `tools/terminal-door.svg` | 原创门禁扫描仪图形 |
| `tools/apply_tech_theme.py` | 将上述素材内嵌到两个 HTML |

修改上述文件后运行：

```bash
python3 tools/apply_tech_theme.py
```

生成器使用 Python 标准库，重复运行不会重复插入内容。运行时页面不读取 `tools/`，因此每个 HTML 仍可单独离线打开。游戏的剧情、数学计算与状态逻辑仍在 `game.html`，探索馆内容仍在 `index.html`。顶部开关与首页 037 读数的 HTML 位于各自主页面中。

## 验证边界

- `tests/game-verify.cjs`：原有四关、存档、错误处理和模拟触屏通关回归。
- `tests/verify.cjs`：16 个数学问题与布局回归。
- `tests/tech-verify.cjs`：专门检查段码、数字原文、动态更新、动效保存、系统减少动效与手机按键尺寸。
- `qa/tech-*.png`：新版视觉截图；`qa/tech-verification.json`：实际检查结果。

以上使用本机已有的 Playwright Chromium，未安装新依赖；触屏是模拟事件，不等于 Safari / iPhone 实机验收。所有运行中的数码显示无外部字体或 HTTP(S) 请求。

本轮最终结果：游戏 72 项、数学探索馆 134 项、科技数码专项 30 项检查通过。未执行 Safari / iPhone 实机验收。
