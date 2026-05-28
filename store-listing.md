# Chrome Web Store 上架指南 - Feather (支羽)

按照商店后台实际字段逐项说明。

---

## 已准备好的文件

| 文件 | 用途 | 路径 |
|------|------|------|
| feather-v1.0.0.zip | 扩展安装包 | e:/plugin/feather-v1.0.0.zip |
| icon128.png | 商店图标 (128x128) | e:/plugin/public/icons/icon128.png |

---

## 商店后台各字段填写说明

### 商店图标 (*)
- **尺寸**: 128x128 像素
- **格式**: JPEG 或 24 位 PNG（无 alpha 透明层）
- **文件**: 上传 `public/icons/icon128.png`（已重新生成为 24 位无 alpha）

### 全球通用的宣传视频
- **可选**，不填不影响上架
- 如有 YouTube 演示视频可填入 URL

### 屏幕截图 (*) — 需要你手动截图
- **数量**: 1-5 张
- **尺寸**: 1280x800 或 640x400
- **格式**: JPEG 或 24 位 PNG（无 alpha 透明层）

**截图步骤：**

1. 将 Chrome 窗口调整为 1280x800 大小
2. 打开一个视觉效果好网站（推荐 stripe.com / linear.app / vercel.com）
3. 点击 Feather 图标打开侧面板
4. 开启 ON 模式，鼠标悬停到页面元素上
5. 使用 Win+Shift+S 截图，确保同时拍到**网页上的蓝色高亮框**和**右侧面板数据**

**建议截 3-5 张：**

| 编号 | 面板 | 操作 |
|------|------|------|
| 1 | Typography | 悬停标题文字，显示字体信息 |
| 2 | Colors | 悬停彩色按钮/卡片，显示色值 |
| 3 | Layout | 悬停容器元素，显示间距数据 |
| 4 | CSS | 悬停元素，显示 CSS 规则列表 |
| 5 | 全景 | 侧面板 + 网页全景 |

**截图后保存为 JPEG 格式即可（避免 PNG 透明问题）。**

### 小型宣传图块（可选）
- **尺寸**: 440x280
- **格式**: JPEG 或 24 位 PNG（无 alpha）
- 不填不影响上架，后续可补

### 顶部宣传图块（可选）
- **尺寸**: 1400x560
- **格式**: JPEG 或 24 位 PNG（无 alpha）
- 不填不影响上架，后续可补

---

## 文案部分 — 直接复制粘贴

### 详细说 (Detailed Description)

```
Feather is a powerful web design inspection tool that helps designers and developers analyze any website's visual details directly in the browser.

HOW IT WORKS
1. Click the Feather icon to open the side panel
2. Toggle the inspection mode ON
3. Hover over any element on the page
4. View detailed design data in the side panel

FEATURES

Typography Analysis
- Font family, size, weight, line height
- Letter spacing and text alignment
- Web font detection with source identification

Color Inspection
- Text, background, and border colors
- Color format display (HEX, RGB, HSL)
- Gradient detection and CSS output
- CSS variable color matching

Layout & Spacing
- Box model visualization (margin, padding, border)
- Flexbox and Grid layout detection
- Element dimensions and positioning
- Spacing between sibling elements

CSS Properties
- All matched CSS rules
- Inline style inspection
- CSS variable detection
- Framework identification (Tailwind, Bootstrap, MUI)

Component Detection
- Automatic component type recognition
- Buttons, Cards, Navbars, Forms, Modals, Hero sections

Asset Analysis
- Image dimensions and formats
- SVG detection
- Background image extraction

WHY FEATHER?
- Fast and lightweight side panel interface
- No page reload required
- Works on any website
- Export data as JSON or CSS
- Save snapshots for later reference
- Clean, distraction-free UI

PERFECT FOR
- UI/UX designers analyzing competitor websites
- Frontend developers reverse-engineering layouts
- Design system builders extracting patterns
- QA testers verifying visual consistency
- Students learning web design techniques

Feather respects your privacy - all analysis happens locally in your browser. No data is sent to external servers.
```

### 隐私权政策

```
Feather does not collect, store, or transmit any personal data. All design analysis is performed locally within your browser. The extension requires permission to access web pages in order to inspect their visual properties, but no page content is ever sent to external servers. Settings and snapshots are stored locally on your device using Chrome's built-in storage API.
```
