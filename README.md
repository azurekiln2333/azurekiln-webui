# @azurekiln/webui

AzureKiln 跨项目共享的框架无关纯 CSS 设计系统与后台 UI 基础库。

## 设计原则

- **蓝白 Material 3 体系**：壳底色 `#eef3fb`，主表面 `#ffffff`，主色 `#0052cc` / `#003d9b`，MD3 激活态 `#dae2ff`。
- **严格四阶圆角**：`4px (xs)` / `6px (badge)` / `8px (sm)` / `12px (md)` / `16px (lg)`；`9999px` 仅用于开关与圆形头像，按钮不做胶囊形。
- **零 AI 味红线**：纯色扁平表面、1px 边框、克制阴影（仅内容内嵌卡与浮层）；禁止表面渐变、发光、面板毛玻璃、彩色顶条、悬停上浮与图标大 KPI 卡。
- **明暗主题双声明**：同时响应系统 `prefers-color-scheme: dark` 与手动 `[data-theme="dark"|"light"]`，显式 `data-theme="light"` 始终优先于系统偏好。
- **框架无关 & 零运行时依赖**：纯 CSS，可直接用于 Vue、React、Svelte、Go/Python 模板或原生 HTML。

## 分层架构

```
src/
├── tokens.css       # 层 1：设计令牌、明暗双声明与品牌覆盖变量
├── base.css         # 层 2：低特异度 Reset (:where)、排版、滚动条与轻量辅助类
├── layout.css       # 层 3：new-api 风格内嵌侧栏外壳、折叠动画、抽屉与页面骨架
├── components.css   # 层 4：按钮、表单、开关、统计 chip、筛选卡、表格、卡片/列表切换、弹窗、角标、提示、Toast、标签页
├── transitions.css  # 层 5：通用过渡动画（兼容 Vue <Transition name="ak-*">）与减弱动效处理
├── index.css        # 标准总入口
└── layered.css      # @layer azurekiln 总入口（防止宿主覆盖冲突）
```

## 安装与版本锁定（SemVer）

业务项目应始终锁定明确版本或 Git tag，各自按节奏升级，避免上游变更意外破坏已有页面。

### 1. 通过 Git tag 依赖（推荐，适用于当前阶段）

```json
{
  "dependencies": {
    "@azurekiln/webui": "github:azurekiln2333/azurekiln-webui#v0.1.0"
  }
}
```

### 2. 通过 npm registry（发布后）

```bash
npm install @azurekiln/webui@0.1.0
```

### 3. 无构建纯 HTML 项目

从 [GitHub Releases](https://github.com/azurekiln2333/azurekiln-webui/releases) 下载对应版本的单文件产物：

- `azurekiln-webui.css`（标准单文件）
- `azurekiln-webui.layered.css`（带 `@layer azurekiln.*` 的单文件）

```html
<link rel="stylesheet" href="/vendor/azurekiln-webui.layered.css" />
```

## 引入方式

### 方式 A：`@layer azurekiln` 隔离入口（推荐，宿主未分层样式自动胜出）

```css
@import "@azurekiln/webui/layered.css";
```

### 方式 B：标准总入口

```css
@import "@azurekiln/webui";
```

### 方式 C：按层按需引入

```css
@import "@azurekiln/webui/tokens.css";
@import "@azurekiln/webui/base.css";
@import "@azurekiln/webui/components.css";
```

## 明暗主题与品牌覆盖

### 切换明暗主题

在 `<html>` 上设置或移除 `data-theme`：

- 跟随系统：移除 `data-theme`
- 强制浅色：`<html data-theme="light">`
- 强制深色：`<html data-theme="dark">`

### 品牌变量覆盖点

无需覆写任何组件选择器，只需覆盖 `--ak-*` 变量即可定制品牌色、字体或侧栏宽度：

```css
:root {
  --ak-primary: #06756d;
  --ak-primary-strong: #045b54;
  --ak-primary-soft: #e6f5f3;
  --ak-primary-fixed: #cbeae6;
  --ak-primary-text: #045b54;
  --ak-primary-line: #a7dcd5;
  --ak-focus-ring: rgba(6, 117, 109, 0.24);
}
```

## 本地预览与校验

```bash
# 运行静态校验（括号平衡、Token 完整度、明暗双声明一致性、MD3 与无 AI 味规则）
npm run check

# 启动零依赖组件展示与明暗切换预览页（默认 http://127.0.0.1:4173）
npm run preview

# 构建单文件发布产物（dist/ 不会提交至仓库）
npm run build
```

## 发版流程（SemVer）

1. 更新 `package.json` 版本号与 `CHANGELOG.md`，通过 PR 合入 `main`。
2. 在 `main` 上打匹配版本号的 Git tag 并推送：

```bash
git tag v0.1.0
git push origin v0.1.0
```

3. `.github/workflows/release.yaml` 会自动校验版本一致、运行 `npm run check`、打包 `azurekiln-webui.css` 与 `azurekiln-webui.layered.css` 并创建 GitHub Release（若已配置 `NPM_TOKEN` Secret 则同步发布 npm）。
