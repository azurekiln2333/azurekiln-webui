/*
 * Single source of truth for @azurekiln/webui solid icons.
 *
 * Geometry: 24x24 viewBox, solid fill with fill-rule="evenodd" clip-rule="evenodd",
 * aligned with azurekiln-gateway-checkin Icon.vue so every AzureKiln console
 * shares one crisp, consistent icon weight.
 */

export const ICONS = [
  // ---------- Core actions & navigation (from gateway-checkin) ----------
  {
    name: "plus",
    category: "action",
    keywords: ["add", "create", "new", "新建", "添加"],
    paths: ["M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4z"]
  },
  {
    name: "x",
    category: "action",
    keywords: ["close", "cancel", "dismiss", "关闭", "取消"],
    paths: ["m6.7 5.3 5.3 5.3 5.3-5.3 1.4 1.4-5.3 5.3 5.3 5.3-1.4 1.4-5.3-5.3-5.3 5.3-1.4-1.4 5.3-5.3-5.3-5.3 1.4-1.4z"]
  },
  {
    name: "check",
    category: "action",
    keywords: ["ok", "done", "confirm", "确认", "完成"],
    paths: ["m9 16.2-4.2-4.3-1.5 1.5L9 19 21 7l-1.5-1.5L9 16.2z"]
  },
  {
    name: "refresh",
    category: "action",
    keywords: ["reload", "sync", "刷新", "同步"],
    paths: ["M12 3a9 9 0 0 1 7 3.3V3h2v7h-7V8h4a7 7 0 0 0-12.8 1H3.1A9 9 0 0 1 12 3zM3 14h7v2H6a7 7 0 0 0 12.8-1h2.1A9 9 0 0 1 5 17.7V21H3v-7z"]
  },
  {
    name: "search",
    category: "action",
    keywords: ["find", "query", "搜索", "查找"],
    paths: [
      "M10.5 2a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zm0 2a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z",
      "m16.1 14.7 6.6 6.6-1.4 1.4-6.6-6.6 1.4-1.4z"
    ]
  },
  {
    name: "filter",
    category: "action",
    keywords: ["funnel", "筛选", "过滤"],
    paths: ["M3 4h18v2.2l-6.8 6.8V20l-4.4-2.2V13L3 6.2V4z"]
  },
  {
    name: "edit",
    category: "action",
    keywords: ["pencil", "modify", "编辑", "修改"],
    paths: ["m16.5 3.1 4.4 4.4-2 2-4.4-4.4 2-2zM13.1 6.5l4.4 4.4-10 10H3v-4.5l10.1-9.9z"]
  },
  {
    name: "trash",
    category: "action",
    keywords: ["delete", "remove", "删除", "回收"],
    paths: ["M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9zm3 2v7h2v-7H9zm4 0v7h2v-7h-2z"]
  },
  {
    name: "copy",
    category: "action",
    keywords: ["clipboard", "duplicate", "复制"],
    paths: ["M9 3h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2v-2h2V5H9v2H7V5a2 2 0 0 1 2-2zM5 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"]
  },
  {
    name: "download",
    category: "action",
    keywords: ["export", "save", "下载", "导出"],
    paths: ["M11 3h2v9.6l3.3-3.3 1.4 1.4-5.7 5.7-5.7-5.7 1.4-1.4 3.3 3.3V3zM4 18h16v3H4v-3z"]
  },
  {
    name: "upload",
    category: "action",
    keywords: ["import", "上传", "导入"],
    paths: ["M12 3.6 17.7 9.3l-1.4 1.4-3.3-3.3V16h-2V7.4l-3.3 3.3-1.4-1.4L12 3.6zM4 18h16v3H4v-3z"]
  },
  {
    name: "more",
    category: "action",
    keywords: ["ellipsis", "menu", "更多"],
    paths: ["M5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"]
  },
  {
    name: "external",
    category: "action",
    keywords: ["open", "link", "外链", "新标签页"],
    paths: ["M14 2h8v8h-2V5.4l-9.3 9.3-1.4-1.4L18.6 4H14V2zM4 4h7v2H5v13h13v-6h2v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"]
  },
  {
    name: "play",
    category: "action",
    keywords: ["start", "run", "启动", "运行"],
    paths: ["M6 3v18l15-9L6 3z"]
  },
  {
    name: "pause",
    category: "action",
    keywords: ["stop", "hold", "暂停", "停用"],
    paths: ["M6 4h4v16H6V4zm8 0h4v16h-4V4z"]
  },
  {
    name: "eye",
    category: "action",
    keywords: ["show", "view", "preview", "查看", "显示"],
    paths: ["M12 4C5 4 1 12 1 12s4 8 11 8 11-8 11-8-4-8-11-8zm0 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"]
  },
  {
    name: "eye-off",
    category: "action",
    keywords: ["hide", "mask", "隐藏", "密文"],
    paths: ["m3.7 2.3 18 18-1.4 1.4-3.1-3.1A12 12 0 0 1 12 20C5 20 1 12 1 12s1.7-3.3 4.8-5.7L2.3 3.7l1.4-1.4zM7.3 9a5 5 0 0 0 7.7 6.9l-1.5-1.5a3 3 0 0 1-4.3-4.3L7.3 9zM12 4c7 0 11 8 11 8s-1 2-3 4l-3-3a5 5 0 0 0-6-6L8.5 4.6A12 12 0 0 1 12 4z"]
  },

  // ---------- Layout & directional navigation ----------
  {
    name: "menu",
    category: "navigation",
    keywords: ["hamburger", "drawer", "菜单", "导航"],
    paths: ["M3 5h18v2H3V5zm0 6h18v2H3v-2zm0 6h18v2H3v-2z"]
  },
  {
    name: "sidebar-collapse",
    category: "navigation",
    keywords: ["collapse", "rail", "收起侧栏", "折叠"],
    paths: ["M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h4V5H4zm6 0v14h10V5H10zm6.3 3.3L12.6 12l3.7 3.7 1.4-1.4-2.3-2.3 2.3-2.3-1.4-1.4z"]
  },
  {
    name: "sidebar-expand",
    category: "navigation",
    keywords: ["expand", "rail", "展开侧栏"],
    paths: ["M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h4V5H4zm6 0v14h10V5H10zm3.7 3.3-1.4 1.4 2.3 2.3-2.3 2.3 1.4 1.4 3.7-3.7-3.7-3.7z"]
  },
  {
    name: "grid",
    category: "navigation",
    keywords: ["cards", "dashboard", "卡片", "网格"],
    paths: ["M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"]
  },
  {
    name: "list",
    category: "navigation",
    keywords: ["rows", "table", "列表"],
    paths: ["M3 5h2v2H3V5zm4 0h14v2H7V5zM3 11h2v2H3v-2zm4 0h14v2H7v-2zM3 17h2v2H3v-2zm4 0h14v2H7v-2z"]
  },
  {
    name: "chevron-down",
    category: "navigation",
    keywords: ["arrow", "dropdown", "向下", "展开"],
    paths: ["M6.7 8.3 12 13.6l5.3-5.3 1.4 1.4L12 16.4 5.3 9.7l1.4-1.4z"]
  },
  {
    name: "chevron-up",
    category: "navigation",
    keywords: ["arrow", "collapse", "向上", "收起"],
    paths: ["M12 7.6 18.7 14.3l-1.4 1.4L12 10.4l-5.3 5.3-1.4-1.4L12 7.6z"]
  },
  {
    name: "chevron-left",
    category: "navigation",
    keywords: ["prev", "back", "上一页", "向左"],
    paths: ["M14.3 5.3 15.7 6.7 10.4 12l5.3 5.3-1.4 1.4L7.6 12l6.7-6.7z"]
  },
  {
    name: "chevron-right",
    category: "navigation",
    keywords: ["next", "forward", "下一页", "向右"],
    paths: ["M9.7 5.3 16.4 12l-6.7 6.7-1.4-1.4 5.3-5.3-5.3-5.3 1.4-1.4z"]
  },
  {
    name: "arrow-left",
    category: "navigation",
    keywords: ["back", "return", "返回"],
    paths: ["M11.7 5.3 6 11h14v2H6l5.7 5.7-1.4 1.4L2.2 12l8.1-8.1 1.4 1.4z"]
  },

  // ---------- Status & feedback ----------
  {
    name: "check-circle",
    category: "status",
    keywords: ["success", "verified", "成功", "正常"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.8 14.6L6 12.4 7.4 11l2.8 2.8 5.7-5.7 1.4 1.4-7.1 7.1z"]
  },
  {
    name: "x-circle",
    category: "status",
    keywords: ["error", "failed", "banned", "错误", "失败", "封禁"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.3 5.3 1.4 1.4L13.4 12l3.3 3.3-1.4 1.4L12 13.4l-3.3 3.3-1.4-1.4L10.6 12 7.3 8.7l1.4-1.4L12 10.6l3.3-3.3z"]
  },
  {
    name: "alert",
    category: "status",
    keywords: ["warning", "danger", "告警", "警告"],
    paths: ["M11.1 3.5a1 1 0 0 1 1.8 0l9 16A1 1 0 0 1 21 21H3a1 1 0 0 1-.9-1.5l9-16zM11 8v6h2V8h-2zm0 8v2h2v-2h-2z"]
  },
  {
    name: "info",
    category: "status",
    keywords: ["help", "detail", "提示", "详情"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 4h2v2h-2V6zm0 4h2v8h-2v-8z"]
  },
  {
    name: "loader",
    category: "status",
    keywords: ["spinner", "loading", "加载"],
    paths: ["M12 2v3a7 7 0 1 0 7 7h3A10 10 0 1 1 12 2z"]
  },
  {
    name: "clock",
    category: "status",
    keywords: ["time", "schedule", "cron", "时间", "定时"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 4h2v5.4l4.5 2.6-1 1.7L11 12.6V6z"]
  },
  {
    name: "history",
    category: "status",
    keywords: ["audit", "activity", "log", "历史", "日志"],
    paths: [
      "M12 3a9 9 0 1 1-8.5 12h2.2a7 7 0 1 0 .9-7H10v2H2V2h2v4.4A9 9 0 0 1 12 3z",
      "M11 7h2v4.5l3.5 2-1 1.7-4.5-2.6V7z"
    ]
  },
  {
    name: "bell",
    category: "status",
    keywords: ["notification", "notify", "通知", "提醒"],
    paths: ["M12 2a6 6 0 0 1 6 6v4.6l2 2.4V17H4v-2l2-2.4V8a6 6 0 0 1 6-6zm-3 17h6a3 3 0 0 1-6 0z"]
  },
  {
    name: "zap",
    category: "status",
    keywords: ["fast", "trigger", "action", "触发", "闪电"],
    paths: ["M13 2 3 14h8l-1 8 11-13h-8V2z"]
  },
  {
    name: "sparkles",
    category: "status",
    keywords: ["highlight", "feature", "亮点"],
    paths: ["m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2zM3 2h2v2h2v2H5v2H3V6H1V4h2V2zm16 15h2v2h2v2h-2v2h-2v-2h-2v-2h2v-2z"]
  },

  // ---------- Security & account ----------
  {
    name: "shield",
    category: "security",
    keywords: ["security", "protect", "安全", "防护"],
    paths: ["m12 2 9 4v6c0 5.5-4 9-9 10-5-1-9-4.5-9-10V6l9-4z"]
  },
  {
    name: "shield-check",
    category: "security",
    keywords: ["verified", "mfa", "sso", "安全验证"],
    paths: ["m12 2 9 4v6c0 5.5-4 9-9 10-5-1-9-4.5-9-10V6l9-4zm-1.5 13.5 6-6L15 8l-4.5 4.5L8 10l-1.5 1.5 4 4z"]
  },
  {
    name: "lock",
    category: "security",
    keywords: ["password", "private", "auth", "锁定", "密码"],
    paths: ["M7 10V7a5 5 0 0 1 10 0v3h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h2zm2 0h6V7a3 3 0 0 0-6 0v3zm2 4v4h2v-4h-2z"]
  },
  {
    name: "unlock",
    category: "security",
    keywords: ["open", "unban", "解锁"],
    paths: ["M17 7a3 3 0 0 0-6 0v3h8a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h4V7a5 5 0 0 1 9.9-1H17zm-6 7v4h2v-4h-2z"]
  },
  {
    name: "key",
    category: "security",
    keywords: ["token", "secret", "passkey", "密钥", "令牌"],
    paths: ["M7.5 3a5.5 5.5 0 1 0 4.7 8.4L15 14h3v3h3v-4l-8.2-8.2A5.5 5.5 0 0 0 7.5 3zm-1 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"]
  },
  {
    name: "login",
    category: "security",
    keywords: ["signin", "enter", "登录"],
    paths: ["M13 3h7a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-7v-2h6V5h-6V3zM9.7 6.3l5.7 5.7-5.7 5.7-1.4-1.4 3.3-3.3H3v-2h8.6L8.3 7.7l1.4-1.4z"]
  },
  {
    name: "logout",
    category: "security",
    keywords: ["signout", "exit", "退出", "登出"],
    paths: ["M4 3h7v2H5v14h6v2H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm12.3 3.3 5.7 5.7-5.7 5.7-1.4-1.4 3.3-3.3H9v-2h9.2l-3.3-3.3 1.4-1.4z"]
  },
  {
    name: "user",
    category: "security",
    keywords: ["profile", "account", "用户", "个人"],
    paths: ["M12 3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 11c-4.7 0-8 2.4-8 5.5V21h16v-1.5c0-3.1-3.3-5.5-8-5.5z"]
  },
  {
    name: "users",
    category: "security",
    keywords: ["team", "group", "members", "用户管理", "成员"],
    paths: ["M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM9 13c-4 0-7 2-7 5v3h14v-3c0-3-3-5-7-5zm7-10a4 4 0 0 1 0 8 6 6 0 0 0 0-8zm1 10c3 0 5 2 5 5v3h-4v-3c0-2-.5-3.6-1-5z"]
  },

  // ---------- Infrastructure, theme & domain ----------
  {
    name: "settings",
    category: "system",
    keywords: ["config", "gear", "设置", "配置"],
    paths: ["M10 2h4l.5 2.5 2 1.1 2.4-.7 2 3.4-1.9 1.7v4l1.9 1.7-2 3.4-2.4-.7-2 1.1L14 22h-4l-.5-2.5-2-1.1-2.4.7-2-3.4L5 14v-4L3.1 8.3l2-3.4 2.4.7 2-1.1L10 2zm2 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"]
  },
  {
    name: "server",
    category: "system",
    keywords: ["node", "host", "gateway", "节点", "服务器"],
    paths: ["M4 3h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 3v2h2V6H5zm4 0v2h8V6H9zM4 13h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1zm1 3v2h2v-2H5zm4 0v2h8v-2H9z"]
  },
  {
    name: "database",
    category: "system",
    keywords: ["storage", "db", "sql", "数据库", "存储"],
    paths: ["M12 3c4.97 0 9 1.34 9 3s-4.03 3-9 3-9-1.34-9-3 4.03-3 9-3zm-9 5.6c2.1 1.1 5.4 1.65 9 1.65s6.9-.55 9-1.65V12c0 1.66-4.03 3-9 3s-9-1.34-9-3V8.6zm0 6c2.1 1.1 5.4 1.65 9 1.65s6.9-.55 9-1.65V18c0 1.66-4.03 3-9 3s-9-1.34-9-3v-3.4z"]
  },
  {
    name: "globe",
    category: "system",
    keywords: ["web", "site", "domain", "i18n", "域名", "站点", "语言"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM4.3 10h3.8a17 17 0 0 1 1.3-5.5A8 8 0 0 0 4.3 10zm5.8 0h3.8A14 14 0 0 0 12 4a14 14 0 0 0-1.9 6zm5.8 0h3.8a8 8 0 0 0-5.1-5.5 17 17 0 0 1 1.3 5.5zm-11.6 2a8 8 0 0 0 5.1 7.5 17 17 0 0 1-1.4-7.5H4.3zm5.7 0c0 3 .7 5.8 2 8 1.3-2.2 2-5 2-8h-4zm6 0a17 17 0 0 1-1.4 7.5 8 8 0 0 0 5.1-7.5H16z"]
  },
  {
    name: "terminal",
    category: "system",
    keywords: ["console", "shell", "cli", "终端", "命令"],
    paths: ["M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm3.7 4.3-1.4 1.4L8.6 13l-3.3 3.3 1.4 1.4L11.4 13 6.7 8.3zM12 15v2h6v-2h-6z"]
  },
  {
    name: "code",
    category: "system",
    keywords: ["api", "docs", "dev", "代码", "文档"],
    paths: ["M8.3 6.3 2.6 12l5.7 5.7 1.4-1.4L5.4 12l4.3-4.3-1.4-1.4zm7.4 0-1.4 1.4L18.6 12l-4.3 4.3 1.4 1.4L21.4 12l-5.7-5.7zM13.1 4l-4 16h2l4-16h-2z"]
  },
  {
    name: "mail",
    category: "system",
    keywords: ["email", "smtp", "邮箱", "邮件"],
    paths: ["M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.4V17h16V7.4l-8 5.3-8-5.3zm1.2-.4L12 11.5 18.8 7H5.2z"]
  },
  {
    name: "phone",
    category: "system",
    keywords: ["mobile", "sms", "手机", "短信"],
    paths: ["M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 3v12h10V5H7zm4 13v2h2v-2h-2z"]
  },
  {
    name: "calendar",
    category: "system",
    keywords: ["date", "checkin", "日历", "签到"],
    paths: ["M7 2h2v3h6V2h2v3h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3V2zM5 11v9h14v-9H5zm2 2h3v2H7v-2zm5 0h5v2h-5v-2zm-5 4h3v2H7v-2zm5 0h5v2h-5v-2z"]
  },
  {
    name: "gift",
    category: "system",
    keywords: ["reward", "bonus", "奖励", "签到礼"],
    paths: ["M7.5 2C4.4 2 3.2 5.8 5.4 8H2v5h9V8H7.5a3 3 0 0 1 0-6zm0 2C9 4 10 6 10.5 7H7.5a1.5 1.5 0 0 1 0-3zM16.5 2a3 3 0 0 1 0 6H13v5h9V8h-3.4c2.2-2.2 1-6-2.1-6zm0 2a1.5 1.5 0 0 1 0 3h-3c.5-1 1.5-3 3-3zM4 15h7v7H4v-7zm9 0h7v7h-7v-7z"]
  },
  {
    name: "wallet",
    category: "system",
    keywords: ["balance", "quota", "billing", "余额", "额度"],
    paths: ["M5 3h14v2H5a1 1 0 0 0 0 2h16v5h-5a3 3 0 0 0 0 6h5v3H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm11 11h6v2h-6v-2z"]
  },
  {
    name: "sun",
    category: "theme",
    keywords: ["light", "day", "浅色", "明亮"],
    paths: ["M11 2h2v3h-2V2zm0 17h2v3h-2v-3zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM4.9 6.3 6.3 4.9l2.1 2.1-1.4 1.4-2.1-2.1zm10.7 10.7 1.4-1.4 2.1 2.1-1.4 1.4-2.1-2.1zM17.7 4.9l1.4 1.4-2.1 2.1-1.4-1.4 2.1-2.1zM6.3 19.1l-1.4-1.4 2.1-2.1 1.4 1.4-2.1 2.1zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"]
  },
  {
    name: "moon",
    category: "theme",
    keywords: ["dark", "night", "深色", "暗黑"],
    paths: ["M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a9 9 0 1 0 11.2 11.2z"]
  },
  {
    name: "monitor",
    category: "theme",
    keywords: ["system", "auto", "desktop", "跟随系统", "桌面"],
    paths: ["M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-7v2h3v2H7v-2h3v-2H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm1 2v9h16V6H4z"]
  }
];
