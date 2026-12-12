# 输入框工具栏分两行 / Two-line composer toolbar

一个很小的 DeepSeek Harness（DSH）客户端插件：让输入框下方的工具栏在宽度不够时换到第二行，而不是把模型名和 chip 文字压成省略号。

A tiny client plugin for DeepSeek Harness (DSH) that lets the composer toolbar wrap onto a second line instead of truncating the model label and chip text when the window is narrow.

- [中文](#中文) · [English](#english)

---

## 中文

### 解决什么

DSH 的 composer 工具栏本来就是一条 `flex-wrap: wrap` 的行：设计上"放不下时，模型 + 发送这一组掉到第二行"。但实际上左边的 chip 组允许收缩（`min-width: 0`），于是它宁可把 `DeepSeek-V4.1-…` 截断，也不换行。

这个插件只做一件事：给工具栏的各个座位设置 `flex-shrink: 0`，让左边 chip 保持自然宽度，换行逻辑正常接管。

效果（窄窗口）：

```
第一行：预设 / 分支 / 电脑控制 / AgentTeams / …
第二行：DeepSeek-V4.1-Flash · 1017 · Low · 6% · 麦克风 · 发送
```

窗口足够宽时仍然是单行，行为不变。

### 安装

本仓库就是一个 DSH bundle 包（`package.json` 里带 `dsh.bundle.patch` 与 `dsh.client`）。

1. 克隆到本地，例如 `git clone https://github.com/FrozenFish127/dsh-composer-two-line`
2. 打开 DSH：**插件 → 添加插件 → 本地目录**，选择克隆下来的目录；或用 `plugin_manager` 的 `install_bundle` 指定该绝对路径。
3. 刷新一次 GUI（或重启桌面应用），客户端模块才会加载。

卸载：在插件列表里停用或移除 `@local/composer-two-line`，工具栏立即回到单行。

### 原理

`client.js` 通过 `window.__ModuleLoader__.load` 注册一个客户端模块，在 `apply(ctx)` 里用 `ctx.effect` 往 `<head>` 插入一小段样式表，卸载时自动移除：

```css
.GRgSLq_row > * { flex-shrink: 0; }
```

`GRgSLq_` 是 DSH 当前构建里 CSS Modules 的哈希前缀；同时提供了一条不依赖哈希的 `:has()` 兜底选择器（类名后缀 `_row` / `_trailing` 会保留）。

### 局限

- 这是**无官方插槽的 CSS 覆盖**：DSH 升级后若工具栏布局标记变化，规则可能失效，需要重新生成选择器。
- 只影响布局，不改变任何功能；对很窄的窗口，两行上方依然会出现 `data-model-compact` 的图标态压缩。
- 若 DSH 未来把工具栏改成多行布局，本插件可以停用。

---

## English

### What it fixes

The DSH composer toolbar is already a wrapping flex row: by design, when its seats no longer fit, the "model + send" group drops to a second line. In practice the chip groups on the left are allowed to shrink (`min-width: 0`), so the row never wraps — it stays on one line and squeezes the model label into `DeepSeek-V4.1-…` instead.

This plugin does one thing: it sets `flex-shrink: 0` on the toolbar seats. The left chips keep their natural width and the existing wrap logic takes over.

Result (narrow window):

```
line 1: preset / branch / permission / AgentTeams / …
line 2: DeepSeek-V4.1-Flash · 1017 · Low · 6% · mic · send
```

In a wide window it still renders as a single line, unchanged.

### Install

This repository is a DSH bundle (its `package.json` declares `dsh.bundle.patch` and `dsh.client`).

1. Clone it locally, e.g. `git clone https://github.com/FrozenFish127/dsh-composer-two-line`
2. In DSH: **Plugins → Add plugin → local directory**, pick the cloned directory; or use `plugin_manager` `install_bundle` with its absolute path.
3. Reload the GUI once (or restart the desktop app) so the client module loads.

To uninstall, disable or remove `@local/composer-two-line` in the plugin list; the toolbar returns to a single line immediately.

### How it works

`client.js` registers a client module through `window.__ModuleLoader__.load`. In `apply(ctx)` it appends one small stylesheet to `<head>` inside `ctx.effect`, so it is removed again on disposal:

```css
.GRgSLq_row > * { flex-shrink: 0; }
```

`GRgSLq_` is the CSS Modules hash prefix of the current DSH build; a hash-agnostic `:has()` fallback selector is included as well (the `_row` / `_trailing` class-name suffixes survive a hash change).

### Limitations

- This is a **CSS override without a supported slot**: if a future DSH release changes the toolbar markup, the rule may stop applying and the selector needs to be regenerated.
- It only affects layout, never behavior. In a very narrow window the icon-only `data-model-compact` state still kicks in above the two lines.
- If DSH ever ships a multi-line toolbar, this plugin can simply be disabled.

## License / 许可

MIT — see [LICENSE](LICENSE).
