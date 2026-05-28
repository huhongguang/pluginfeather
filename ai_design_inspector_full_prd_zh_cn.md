# AI Design Inspector 产品策划 PRD（完整版）

## 一、项目概述

### 1.1 项目名称（暂定）

AI Design Inspector

可选品牌方向：

- DesignLens
- Inspectify
- PixelMind
- DesignScope
- WebVisual AI
- UI Radar
- StyleScan

---

# 二、项目背景

## 2.1 行业现状

当前全球 UI/UX 设计师、前端开发者、独立开发者、产品经理，在浏览网页时，会频繁使用大量 Chrome 插件：

| 类型 | 代表插件 |
|---|---|
| 字体识别 | WhatFont |
| 颜色提取 | ColorZilla |
| CSS分析 | CSS Peeper |
| 间距测量 | Page Ruler |
| Pixel对齐 | PerfectPixel |
| 灵感聚合 | Muzli |

这些工具存在几个核心问题：

### 问题1：工具碎片化

用户需要安装多个插件：

- 学习成本高
- 操作割裂
- UI风格不统一
- 功能冲突
- 权限风险高

---

### 问题2：工具只提供“数据”

目前工具：

- 能看到颜色
- 能看到字体
- 能看到CSS

但：

不能理解：

- 为什么设计高级
- 为什么布局舒服
- 为什么转化率高
- 为什么视觉有层次

缺乏“设计智能”。

---

### 问题3：设计 → 开发工作流断裂

当前：

网页 → Figma → 前端

之间存在大量重复劳动。

---

### 问题4：AI设计工具大量出现

但当前 AI 工具：

- 更擅长生成
- 不擅长理解

缺少：

“AI 网页设计理解引擎”。

---

# 三、产品定位

## 3.1 产品定位

AI Design Inspector 是一款：

“AI Native 网页设计分析与设计系统理解平台”。

不是传统插件集合。

而是：

网页设计理解层。

---

## 3.2 核心价值

### 第一层价值（工具层）

帮助用户：

快速查看：

- 字体
- 配色
- spacing
- Grid
- CSS
- Design Token

---

### 第二层价值（AI理解层）

帮助用户理解：

- 页面设计风格
- 视觉层级
- UX结构
- 转化路径
- 品牌语言

---

### 第三层价值（系统层）

帮助用户：

网页 → Design System → 前端结构

实现设计系统化。

---

# 四、目标用户

## 4.1 核心用户

### 用户1：UI/UX设计师

特征：

- 高频参考竞品
- 分析设计风格
- 学习优秀案例
- 关注排版与设计系统

需求：

- 一键查看设计结构
- 快速收集灵感
- 提高设计效率

---

### 用户2：前端开发者

特征：

- 高频查看网页结构
- 还原设计稿
- 分析CSS
- 学习优秀网站实现

需求：

- 快速查看结构
- 获取Design Token
- 分析组件系统

---

### 用户3：独立开发者

特征：

- 同时做设计和开发
- 高频参考 SaaS 网站
- 需要快速搭建页面

需求：

- 竞品分析
- 风格参考
- Landing Page 学习

---

### 用户4：产品经理

特征：

- 研究竞品
- 做产品分析
- 看 UX 流程

需求：

- UX结构分析
- CTA分析
- 页面路径理解

---

# 五、产品核心理念

## 5.1 不做“工具集合”

而做：

“网页 Design Intelligence”。

---

## 5.2 高频工具优先

先解决：

高频、刚需、天天用。

再增加 AI。

---

## 5.3 AI 不应该打扰用户

AI：

应该是：

“隐形增强”。

而不是：

大量 AI 按钮。

---

## 5.4 极简交互

设计原则：

- 一键分析
- Hover 即得
- 减少操作步骤
- 不打断浏览

---

# 六、产品发展路线

# Phase 1：高频工具层

目标：

成为设计师愿意长期保留的插件。

---

## 6.1 核心功能

### 功能1：Typography Inspector

功能：

- 字体识别
- 字重
- 字号
- 行高
- 字距
- Font Stack

交互：

Hover 即显示。

增强功能：

- 一键复制字体配置
- 导出 Typography Scale

---

### 功能2：Color Inspector

功能：

- 颜色吸取
- HEX/RGB/HSL
- Gradient识别
- 主色分析
- 品牌色提取

增强功能：

自动生成：

- Color Palette
- Design Token

---

### 功能3：Spacing Inspector

功能：

- 间距测量
- Padding/Margin
- Grid分析
- Baseline分析

支持：

- 自动显示 spacing system

---

### 功能4：CSS Inspector

功能：

- CSS结构查看
- Class分析
- Token分析
- Variables分析

支持：

- Tailwind识别
- CSS Framework识别

---

### 功能5：Component Inspector

功能：

自动识别：

- Button
- Card
- Navbar
- Modal
- Form
- Hero
- CTA

输出：

- 组件结构
- Design Pattern

---

### 功能6：Design Snapshot

功能：

保存：

- 当前网页设计
- 颜色体系
- Typography
- Layout

作为灵感库。

---

# 七、Phase 1 UI结构

## 7.1 插件入口

点击插件：

右侧侧边栏展开。

---

## 7.2 UI结构

### 顶部

- 当前网站
- 风格标签
- 快速分析按钮

---

### 中部 Tab

| Tab | 内容 |
|---|---|
| Typography | 字体 |
| Colors | 配色 |
| Layout | Grid/Spacing |
| Components | 组件 |
| CSS | CSS结构 |
| Assets | Icon/Image |

---

### 底部

- 导出
- 收藏
- 分享

---

# 八、Phase 1 技术方案

## 8.1 技术架构

### 前端

- React
- TypeScript
- Tailwind
- Chrome Extension Manifest V3

---

### DOM分析

核心：

- DOM Traversal
- CSSOM 分析
- Computed Style
- Layout Tree

---

### 数据结构

生成：

- Typography Tree
- Color Tree
- Component Graph
- Layout Graph

---

## 8.2 数据采集原则

仅分析：

当前页面结构。

不采集：

- 用户账号
- 密码
- 敏感数据

---

# 九、Phase 1 KPI

## 核心目标

### 用户规模

目标：

10万安装量。

---

### 留存

重点指标：

| 指标 | 目标 |
|---|---|
| D7 留存 | >30% |
| D30 留存 | >15% |
| 卸载率 | 尽量低 |

---

### 高频使用

目标：

每用户每周使用 >5 次。

---

# 十、Phase 2：AI Design Intelligence

目标：

从“查看数据”升级到：

“理解设计”。

---

# 十一、Phase 2 核心功能

## 功能1：AI Design Style Recognition

识别：

- Stripe 风格
- Apple 风格
- Linear 风格
- Bento Grid
- Neumorphism
- Brutalism
- Minimalism

输出：

风格标签。

---

## 功能2：AI UX Audit

自动分析：

- CTA是否明显
- 视觉层级
- 信息密度
- 用户注意力路径
- 对比度
- 可读性

输出：

UX评分。

---

## 功能3：AI Design Summary

自动总结：

“这个页面的设计语言”。

例如：

- 视觉特点
- 品牌调性
- 排版特点
- 交互风格

---

## 功能4：AI Competitor Analysis

输入多个网站：

自动对比：

- 风格
- CTA
- 布局
- 色彩
- 转化结构

---

## 功能5：AI Accessibility Audit

自动检测：

- 对比度
- ARIA
- 字体大小
- 可访问性问题

---

# 十二、Phase 2 AI架构

## 12.1 AI模块

### 模块1：视觉风格分类模型

输入：

- DOM
- CSS
- Screenshot

输出：

风格标签。

---

### 模块2：UX结构分析模型

输入：

- 页面结构
- 信息层级

输出：

UX问题。

---

### 模块3：Design Embedding

将网页设计：

向量化。

用于：

- 风格搜索
- 相似推荐
- 灵感推荐

---

# 十三、Phase 2 KPI

## 重点验证

验证：

用户是否愿意为 AI 功能付费。

---

## 指标

| 指标 | 目标 |
|---|---|
| AI使用率 | >20% |
| AI功能复用率 | 高频 |
| Pro转化率 | 2%~5% |

---

# 十四、Phase 3：Design System Platform

目标：

从工具升级为平台。

---

# 十五、Phase 3 核心功能

## 功能1：网页 → Design Token

自动生成：

- Colors
- Typography
- Radius
- Shadow
- Spacing

---

## 功能2：Figma Export

自动导出：

- Variables
- Styles
- Components

---

## 功能3：Code Export

自动生成：

- Tailwind Config
- CSS Variables
- React UI结构

---

## 功能4：AI Reverse Engineering

网页：

→ React Component Tree

---

## 功能5：Team Workspace

团队共享：

- Design System
- Audit
- Style Library
- Competitor Research

---

## 功能6：Design Knowledge Graph

企业级设计知识库。

---

# 十六、商业模式

## 16.1 Free

免费：

### 包含

- 字体
- 配色
- spacing
- CSS
- 基础分析

---

### 限制

- AI分析次数
- 导出次数

---

## 16.2 Pro

推荐价格：

- $10/月
- $96/年

---

### 包含

- AI Audit
- 风格识别
- Design Summary
- 高级导出
- 无限收藏

---

## 16.3 Team

价格：

- $29~99/月

---

### 包含

- 团队协作
- Team Workspace
- 共享资产
- 竞品分析

---

## 16.4 Enterprise

企业定制。

---

# 十七、增长策略

## 17.1 Chrome Store SEO

关键词：

- design inspector
- css inspector
- figma inspector
- design system
- ui analyzer

---

## 17.2 社交媒体内容

重点平台：

- X(Twitter)
- Reddit
- Product Hunt
- YouTube
- TikTok

---

## 17.3 Viral Loop

用户：

保存设计分析后：

自动生成分享卡片。

---

## 17.4 设计社区

重点进入：

- Dribbble
- Behance
- Figma Community
- Indie Hackers
- Reddit

---

# 十八、技术难点

## 难点1：DOM理解

复杂网页：

- 动态结构
- Shadow DOM
- Canvas
- SVG

---

## 难点2：Design Token 提取

不同网站规范差异巨大。

---

## 难点3：AI Design Understanding

真正理解设计：

难度极高。

---

## 难点4：性能优化

Chrome 插件：

必须轻量。

---

# 十九、竞争分析

## 竞争者1：WhatFont

优势：

- 极简
- 高频

弱点：

- 单功能

---

## 竞争者2：CSS Peeper

优势：

- CSS分析

弱点：

- 不智能
- UI较旧

---

## 竞争者3：Figma Dev Mode

最大潜在竞争。

---

## 竞争者4：Chrome DevTools

强大但复杂。

---

# 二十、核心差异化

## 我们不是：

“工具插件”。

---

## 我们是：

“AI Design Intelligence Layer”。

---

# 二十一、MVP建议

## 第一版必须控制范围

不要一开始就做：

- AI redesign
- 自动代码生成
- 超级复杂工作流

---

## MVP核心

只做：

- Typography
- Colors
- Layout
- CSS
- Components

做到：

极致流畅。

---

# 二十二、开发优先级

## P0（必须）

- 字体识别
- 颜色提取
- spacing
- CSS分析
- 侧边栏UI

---

## P1（重要）

- Component识别
- Snapshot
- 收藏
- 导出

---

## P2（后续）

- AI分析
- AI风格识别
- UX Audit

---

# 二十三、团队建议

## 初期团队

推荐：

### 1 名前端工程师

负责：

- Chrome 插件
- DOM分析
- UI

---

### 1 名全栈/AI工程师

负责：

- AI接口
- Backend
- 数据结构

---

### 1 名设计师

负责：

- UI体验
- Design System

---

# 二十四、长期愿景

## 最终目标

成为：

网页设计世界的：

“AI理解层”。

---

## 长期形态

网页：

→ 自动理解
→ 自动结构化
→ 自动设计系统化
→ 自动代码化

---

# 二十五、项目总结

本产品并不是：

“把6个插件合并”。

而是：

构建：

AI Native Design Intelligence Platform。

核心战略：

- 高频工具切入
- AI逐步增强
- Design System平台化
- 企业协作扩展

最终形成：

设计 → 开发 → AI

之间的新基础设施。

