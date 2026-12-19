/*
 * Single source of truth for @azurekiln/webui solid icons (112 icons).
 *
 * Geometry: 24x24 viewBox, solid fill with fill-rule="evenodd" clip-rule="evenodd",
 * aligned with azurekiln-gateway-checkin Icon.vue and covering 100% of
 * gateway-checkin, komodo-panel, vaultsso, and converter icon needs.
 */

export const ICONS = [
  // ---------- Core actions ----------
  {
    name: "plus",
    category: "action",
    lucide: ["Plus"],
    keywords: ["add", "create", "new", "新建", "添加"],
    paths: ["M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4z"]
  },
  {
    name: "plus-circle",
    category: "action",
    lucide: ["PlusCircle"],
    keywords: ["add", "create", "新增"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 5h2v4h4v2h-4v4h-2v-4H7v-2h4V7z"]
  },
  {
    name: "minus-circle",
    category: "action",
    lucide: ["MinusCircle"],
    keywords: ["remove", "subtract", "移除", "减少"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-5 9h10v2H7v-2z"]
  },
  {
    name: "x",
    category: "action",
    lucide: ["X"],
    keywords: ["close", "cancel", "dismiss", "关闭", "取消"],
    paths: ["m6.7 5.3 5.3 5.3 5.3-5.3 1.4 1.4-5.3 5.3 5.3 5.3-1.4 1.4-5.3-5.3-5.3 5.3-1.4-1.4 5.3-5.3-5.3-5.3 1.4-1.4z"]
  },
  {
    name: "check",
    category: "action",
    lucide: ["Check"],
    keywords: ["ok", "done", "confirm", "确认", "完成"],
    paths: ["m9 16.2-4.2-4.3-1.5 1.5L9 19 21 7l-1.5-1.5L9 16.2z"]
  },
  {
    name: "refresh",
    category: "action",
    lucide: ["RefreshCw", "RefreshCcw", "RotateCcw"],
    keywords: ["reload", "sync", "reset", "刷新", "同步", "重置"],
    paths: ["M12 3a9 9 0 0 1 7 3.3V3h2v7h-7V8h4a7 7 0 0 0-12.8 1H3.1A9 9 0 0 1 12 3zM3 14h7v2H6a7 7 0 0 0 12.8-1h2.1A9 9 0 0 1 5 17.7V21H3v-7z"]
  },
  {
    name: "search",
    category: "action",
    lucide: ["Search"],
    keywords: ["find", "query", "搜索", "查找"],
    paths: [
      "M10.5 2a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zm0 2a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z",
      "m16.1 14.7 6.6 6.6-1.4 1.4-6.6-6.6 1.4-1.4z"
    ]
  },
  {
    name: "filter",
    category: "action",
    lucide: ["Filter"],
    keywords: ["funnel", "筛选", "过滤"],
    paths: ["M3 4h18v2.2l-6.8 6.8V20l-4.4-2.2V13L3 6.2V4z"]
  },
  {
    name: "edit",
    category: "action",
    lucide: ["Pencil"],
    keywords: ["pencil", "modify", "编辑", "修改"],
    paths: ["m16.5 3.1 4.4 4.4-2 2-4.4-4.4 2-2zM13.1 6.5l4.4 4.4-10 10H3v-4.5l10.1-9.9z"]
  },
  {
    name: "save",
    category: "action",
    lucide: ["Save"],
    keywords: ["disk", "write", "保存"],
    paths: ["M4 3h13l3 3v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3 2v5h8V5H7zm5 1h2v3h-2V6zm-5 8v5h10v-5H7z"]
  },
  {
    name: "trash",
    category: "action",
    lucide: ["Trash2"],
    keywords: ["delete", "remove", "删除", "回收"],
    paths: ["M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9zm3 2v7h2v-7H9zm4 0v7h2v-7h-2z"]
  },
  {
    name: "copy",
    category: "action",
    lucide: ["Copy"],
    keywords: ["clipboard", "duplicate", "复制"],
    paths: ["M9 3h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2v-2h2V5H9v2H7V5a2 2 0 0 1 2-2zM5 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"]
  },
  {
    name: "download",
    category: "action",
    lucide: ["Download"],
    keywords: ["export", "save", "下载", "导出"],
    paths: ["M11 3h2v9.6l3.3-3.3 1.4 1.4-5.7 5.7-5.7-5.7 1.4-1.4 3.3 3.3V3zM4 18h16v3H4v-3z"]
  },
  {
    name: "upload",
    category: "action",
    lucide: ["Upload"],
    keywords: ["import", "上传", "导入"],
    paths: ["M12 3.6 17.7 9.3l-1.4 1.4-3.3-3.3V16h-2V7.4l-3.3 3.3-1.4-1.4L12 3.6zM4 18h16v3H4v-3z"]
  },
  {
    name: "more",
    category: "action",
    lucide: ["MoreHorizontal"],
    keywords: ["ellipsis", "menu", "更多"],
    paths: ["M5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"]
  },
  {
    name: "external",
    category: "action",
    lucide: ["ExternalLink"],
    keywords: ["open", "link", "外链", "新标签页"],
    paths: ["M14 2h8v8h-2V5.4l-9.3 9.3-1.4-1.4L18.6 4H14V2zM4 4h7v2H5v13h13v-6h2v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"]
  },
  {
    name: "link",
    category: "action",
    lucide: ["Link2"],
    keywords: ["chain", "bind", "关联", "链接"],
    paths: ["M9 7a5 5 0 0 0 0 10h2v-2H9a3 3 0 1 1 0-6h2V7H9zm6 0h-2v2h2a3 3 0 1 1 0 6h-2v2h2a5 5 0 0 0 0-10zm-7 4h8v2H8v-2z"]
  },
  {
    name: "unlink",
    category: "action",
    lucide: ["Unlink"],
    keywords: ["disconnect", "unbind", "解绑", "断开"],
    paths: ["M9 7a5 5 0 0 0 0 10h1v-2H9a3 3 0 1 1 0-6h1V7H9zm6 0h-1v2h1a3 3 0 1 1 0 6h-1v2h1a5 5 0 0 0 0-10zM4.3 3 21 19.7l-1.4 1.4L2.9 4.4 4.3 3z"]
  },
  {
    name: "play",
    category: "action",
    lucide: ["Play"],
    keywords: ["start", "run", "启动", "运行"],
    paths: ["M6 3v18l15-9L6 3z"]
  },
  {
    name: "play-circle",
    category: "action",
    lucide: ["PlayCircle"],
    keywords: ["action", "trigger", "执行", "动作"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 6 7 4-7 4V8z"]
  },
  {
    name: "pause",
    category: "action",
    lucide: ["Pause"],
    keywords: ["hold", "suspend", "暂停"],
    paths: ["M6 4h4v16H6V4zm8 0h4v16h-4V4z"]
  },
  {
    name: "stop",
    category: "action",
    lucide: ["Square"],
    keywords: ["halt", "terminate", "停止"],
    paths: ["M5 5h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"]
  },
  {
    name: "eye",
    category: "action",
    lucide: ["Eye"],
    keywords: ["show", "view", "preview", "查看", "显示"],
    paths: ["M12 4C5 4 1 12 1 12s4 8 11 8 11-8 11-8-4-8-11-8zm0 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"]
  },
  {
    name: "eye-off",
    category: "action",
    lucide: ["EyeOff"],
    keywords: ["hide", "mask", "隐藏", "密文"],
    paths: ["m3.7 2.3 18 18-1.4 1.4-3.1-3.1A12 12 0 0 1 12 20C5 20 1 12 1 12s1.7-3.3 4.8-5.7L2.3 3.7l1.4-1.4zM7.3 9a5 5 0 0 0 7.7 6.9l-1.5-1.5a3 3 0 0 1-4.3-4.3L7.3 9zM12 4c7 0 11 8 11 8s-1 2-3 4l-3-3a5 5 0 0 0-6-6L8.5 4.6A12 12 0 0 1 12 4z"]
  },
  {
    name: "scan",
    category: "action",
    lucide: ["ScanLine"],
    keywords: ["detect", "inspect", "扫描", "检测"],
    paths: ["M3 5a2 2 0 0 1 2-2h4v2H5v4H3V5zm12-2h4a2 2 0 0 1 2 2v4h-2V5h-4V3zM3 15h2v4h4v2H5a2 2 0 0 1-2-2v-4zm16 0h2v4a2 2 0 0 1-2 2h-4v-2h4v-4zM5 11h14v2H5v-2z"]
  },

  // ---------- Layout & directional navigation ----------
  {
    name: "menu",
    category: "navigation",
    lucide: ["Menu"],
    keywords: ["hamburger", "drawer", "菜单", "导航"],
    paths: ["M3 5h18v2H3V5zm0 6h18v2H3v-2zm0 6h18v2H3v-2z"]
  },
  {
    name: "sidebar-collapse",
    category: "navigation",
    lucide: ["PanelLeftClose"],
    keywords: ["collapse", "rail", "收起侧栏", "折叠"],
    paths: ["M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h4V5H4zm6 0v14h10V5H10zm6.3 3.3L12.6 12l3.7 3.7 1.4-1.4-2.3-2.3 2.3-2.3-1.4-1.4z"]
  },
  {
    name: "sidebar-expand",
    category: "navigation",
    lucide: ["PanelLeftOpen"],
    keywords: ["expand", "rail", "展开侧栏"],
    paths: ["M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h4V5H4zm6 0v14h10V5H10zm3.7 3.3-1.4 1.4 2.3 2.3-2.3 2.3 1.4 1.4 3.7-3.7-3.7-3.7z"]
  },
  {
    name: "dashboard",
    category: "navigation",
    lucide: ["LayoutDashboard"],
    keywords: ["overview", "home", "概览", "仪表盘"],
    paths: ["M3 3h8v10H3V3zm10 0h8v6h-8V3zM3 15h8v6H3v-6zm10-4h8v10h-8V11z"]
  },
  {
    name: "grid",
    category: "navigation",
    lucide: ["LayoutGrid"],
    keywords: ["cards", "tiles", "卡片", "网格"],
    paths: ["M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"]
  },
  {
    name: "list",
    category: "navigation",
    lucide: ["List"],
    keywords: ["rows", "列表"],
    paths: ["M3 5h2v2H3V5zm4 0h14v2H7V5zM3 11h2v2H3v-2zm4 0h14v2H7v-2zM3 17h2v2H3v-2zm4 0h14v2H7v-2z"]
  },
  {
    name: "table",
    category: "navigation",
    lucide: ["Table2"],
    keywords: ["spreadsheet", "columns", "表格"],
    paths: ["M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm1 5v3h6V9H4zm8 0v3h8V9h-8zm-8 5v4h6v-4H4zm8 0v4h8v-4h-8z"]
  },
  {
    name: "chevron-down",
    category: "navigation",
    lucide: ["ChevronDown"],
    keywords: ["dropdown", "向下", "展开"],
    paths: ["M6.7 8.3 12 13.6l5.3-5.3 1.4 1.4L12 16.4 5.3 9.7l1.4-1.4z"]
  },
  {
    name: "chevron-up",
    category: "navigation",
    lucide: ["ChevronUp"],
    keywords: ["collapse", "向上", "收起"],
    paths: ["M12 7.6 18.7 14.3l-1.4 1.4L12 10.4l-5.3 5.3-1.4-1.4L12 7.6z"]
  },
  {
    name: "chevron-left",
    category: "navigation",
    lucide: ["ChevronLeft"],
    keywords: ["prev", "上一页", "向左"],
    paths: ["M14.3 5.3 15.7 6.7 10.4 12l5.3 5.3-1.4 1.4L7.6 12l6.7-6.7z"]
  },
  {
    name: "chevron-right",
    category: "navigation",
    lucide: ["ChevronRight"],
    keywords: ["next", "下一页", "向右"],
    paths: ["M9.7 5.3 16.4 12l-6.7 6.7-1.4-1.4 5.3-5.3-5.3-5.3 1.4-1.4z"]
  },
  {
    name: "chevrons-up-down",
    category: "navigation",
    lucide: ["ChevronsUpDown"],
    keywords: ["sort", "select", "排序", "切换"],
    paths: ["M12 3.6 16.7 8.3l-1.4 1.4L12 6.4 8.7 9.7 7.3 8.3 12 3.6zm0 16.8-4.7-4.7 1.4-1.4 3.3 3.3 3.3-3.3 1.4 1.4-4.7 4.7z"]
  },
  {
    name: "arrow-left",
    category: "navigation",
    lucide: ["ArrowLeft"],
    keywords: ["back", "return", "返回"],
    paths: ["M11.7 5.3 6 11h14v2H6l5.7 5.7-1.4 1.4L2.2 12l8.1-8.1 1.4 1.4z"]
  },
  {
    name: "arrow-up",
    category: "navigation",
    lucide: ["ArrowUp"],
    keywords: ["asc", "top", "上移", "升序"],
    paths: ["M12 2.2 20.1 10.3l-1.4 1.4L13 6v14h-2V6l-5.7 5.7-1.4-1.4L12 2.2z"]
  },
  {
    name: "arrow-down",
    category: "navigation",
    lucide: ["ArrowDown"],
    keywords: ["desc", "bottom", "下移", "降序"],
    paths: ["M11 4h2v14l5.7-5.7 1.4 1.4L12 21.8 3.9 13.7l1.4-1.4L11 18V4z"]
  },
  {
    name: "arrow-left-right",
    category: "navigation",
    lucide: ["ArrowLeftRight"],
    keywords: ["swap", "transfer", "sync", "双向", "同步"],
    paths: ["M16.3 3.3 21 8l-4.7 4.7-1.4-1.4L17.2 9H4V7h13.2l-2.3-2.3 1.4-1.4zM7.7 11.3 9.1 12.7 6.8 15H20v2H6.8l2.3 2.3-1.4 1.4L3 16l4.7-4.7z"]
  },

  // ---------- Status & feedback ----------
  {
    name: "check-circle",
    category: "status",
    lucide: ["CheckCircle2", "CheckCircle"],
    keywords: ["success", "verified", "成功", "正常"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.8 14.6L6 12.4 7.4 11l2.8 2.8 5.7-5.7 1.4 1.4-7.1 7.1z"]
  },
  {
    name: "x-circle",
    category: "status",
    lucide: ["XCircle"],
    keywords: ["error", "failed", "banned", "错误", "失败", "封禁"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.3 5.3 1.4 1.4L13.4 12l3.3 3.3-1.4 1.4L12 13.4l-3.3 3.3-1.4-1.4L10.6 12 7.3 8.7l1.4-1.4L12 10.6l3.3-3.3z"]
  },
  {
    name: "ban",
    category: "status",
    lucide: ["CircleSlash", "Ban"],
    keywords: ["disabled", "block", "forbid", "禁用", "禁止"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-5.6 3.5a8 8 0 0 1 11.1 11.1L6.4 5.5zm-1.9 1.9 11.1 11.1A8 8 0 0 1 4.5 7.4z"]
  },
  {
    name: "circle",
    category: "status",
    lucide: ["Circle"],
    keywords: ["dot", "idle", "unchecked", "空闲", "状态点"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14z"]
  },
  {
    name: "alert",
    category: "status",
    lucide: ["TriangleAlert", "CircleAlert"],
    keywords: ["warning", "danger", "告警", "警告"],
    paths: ["M11.1 3.5a1 1 0 0 1 1.8 0l9 16A1 1 0 0 1 21 21H3a1 1 0 0 1-.9-1.5l9-16zM11 8v6h2V8h-2zm0 8v2h2v-2h-2z"]
  },
  {
    name: "info",
    category: "status",
    lucide: ["Info"],
    keywords: ["detail", "提示", "详情"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 4h2v2h-2V6zm0 4h2v8h-2v-8z"]
  },
  {
    name: "help-circle",
    category: "status",
    lucide: ["HelpCircle", "CircleHelp"],
    keywords: ["question", "unknown", "帮助", "未知"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.5 3.5 0 0 1 3.5 3.5c0 1.4-.8 2.3-1.8 2.9-.5.3-.7.6-.7 1.1V14h-2v-.7c0-1.2.6-2 1.5-2.6.6-.4 1-.8 1-1.2a1.5 1.5 0 1 0-3 0H8.5A3.5 3.5 0 0 1 12 6zm-1 10h2v2h-2v-2z"]
  },
  {
    name: "loader",
    category: "status",
    lucide: ["Loader2"],
    keywords: ["spinner", "loading", "加载"],
    paths: ["M12 2v3a7 7 0 1 0 7 7h3A10 10 0 1 1 12 2z"]
  },
  {
    name: "clock",
    category: "status",
    lucide: ["Clock"],
    keywords: ["time", "schedule", "cron", "时间", "定时"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 4h2v5.4l4.5 2.6-1 1.7L11 12.6V6z"]
  },
  {
    name: "history",
    category: "status",
    lucide: ["History"],
    keywords: ["audit", "activity", "log", "历史", "日志"],
    paths: [
      "M12 3a9 9 0 1 1-8.5 12h2.2a7 7 0 1 0 .9-7H10v2H2V2h2v4.4A9 9 0 0 1 12 3z",
      "M11 7h2v4.5l3.5 2-1 1.7-4.5-2.6V7z"
    ]
  },
  {
    name: "bell",
    category: "status",
    lucide: ["Bell"],
    keywords: ["notification", "alerter", "notify", "通知", "告警器"],
    paths: ["M12 2a6 6 0 0 1 6 6v4.6l2 2.4V17H4v-2l2-2.4V8a6 6 0 0 1 6-6zm-3 17h6a3 3 0 0 1-6 0z"]
  },
  {
    name: "zap",
    category: "status",
    lucide: ["Zap"],
    keywords: ["fast", "trigger", "action", "触发", "闪电"],
    paths: ["M13 2 3 14h8l-1 8 11-13h-8V2z"]
  },
  {
    name: "sparkles",
    category: "status",
    lucide: ["Sparkles"],
    keywords: ["highlight", "feature", "亮点"],
    paths: ["m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2zM3 2h2v2h2v2H5v2H3V6H1V4h2V2zm16 15h2v2h2v2h-2v2h-2v-2h-2v-2h2v-2z"]
  },

  // ---------- Security & account ----------
  {
    name: "shield",
    category: "security",
    lucide: ["Shield"],
    keywords: ["security", "protect", "安全", "防护"],
    paths: ["m12 2 9 4v6c0 5.5-4 9-9 10-5-1-9-4.5-9-10V6l9-4z"]
  },
  {
    name: "shield-check",
    category: "security",
    lucide: ["ShieldCheck"],
    keywords: ["verified", "mfa", "sso", "安全验证"],
    paths: ["m12 2 9 4v6c0 5.5-4 9-9 10-5-1-9-4.5-9-10V6l9-4zm-1.5 13.5 6-6L15 8l-4.5 4.5L8 10l-1.5 1.5 4 4z"]
  },
  {
    name: "shield-alert",
    category: "security",
    lucide: ["ShieldAlert"],
    keywords: ["risk", "security-warning", "安全告警"],
    paths: ["m12 2 9 4v6c0 5.5-4 9-9 10-5-1-9-4.5-9-10V6l9-4zm-1 5v6h2V7h-2zm0 8v2h2v-2h-2z"]
  },
  {
    name: "lock",
    category: "security",
    lucide: ["Lock"],
    keywords: ["password", "private", "auth", "锁定", "密码"],
    paths: ["M7 10V7a5 5 0 0 1 10 0v3h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h2zm2 0h6V7a3 3 0 0 0-6 0v3zm2 4v4h2v-4h-2z"]
  },
  {
    name: "unlock",
    category: "security",
    lucide: ["Unlock"],
    keywords: ["open", "unban", "解锁"],
    paths: ["M17 7a3 3 0 0 0-6 0v3h8a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h4V7a5 5 0 0 1 9.9-1H17zm-6 7v4h2v-4h-2z"]
  },
  {
    name: "key",
    category: "security",
    lucide: ["Key", "KeyRound"],
    keywords: ["token", "secret", "passkey", "密钥", "令牌"],
    paths: ["M7.5 3a5.5 5.5 0 1 0 4.7 8.4L15 14h3v3h3v-4l-8.2-8.2A5.5 5.5 0 0 0 7.5 3zm-1 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"]
  },
  {
    name: "fingerprint",
    category: "security",
    lucide: ["Fingerprint"],
    keywords: ["passkey", "webauthn", "biometric", "指纹", "通行密钥"],
    paths: [
      "M12 2a9 9 0 0 0-9 9v2h2v-2a7 7 0 1 1 14 0v4a5 5 0 0 1-.4 2h2.1c.2-.6.3-1.3.3-2v-4a9 9 0 0 0-9-9z",
      "M12 6a5 5 0 0 0-5 5v5a7 7 0 0 0 .8 3.2l1.8-.9A5 5 0 0 1 9 16v-5a3 3 0 0 1 6 0v5a9 9 0 0 1-.8 3.8l1.8.8A11 11 0 0 0 17 16v-5a5 5 0 0 0-5-5z",
      "M11 11v5a9 9 0 0 1-.9 4l1.8.9A11 11 0 0 0 13 16v-5h-2z"
    ]
  },
  {
    name: "qrcode",
    category: "security",
    lucide: ["QrCode"],
    keywords: ["totp", "2fa", "mfa", "二维码"],
    paths: ["M3 3h8v8H3V3zm2 2v4h4V5H5zm1 1h2v2H6V6zm7-3h8v8h-8V3zm2 2v4h4V5h-4zm1 1h2v2h-2V6zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm1 1h2v2H6v-2zm7-3h3v3h-3v-3zm5 0h3v3h-3v-3zm-2 3h2v2h-2v-2zm-3 2h3v3h-3v-3zm5 0h3v3h-3v-3z"]
  },
  {
    name: "login",
    category: "security",
    lucide: ["LogIn"],
    keywords: ["signin", "enter", "登录"],
    paths: ["M13 3h7a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-7v-2h6V5h-6V3zM9.7 6.3l5.7 5.7-5.7 5.7-1.4-1.4 3.3-3.3H3v-2h8.6L8.3 7.7l1.4-1.4z"]
  },
  {
    name: "logout",
    category: "security",
    lucide: ["LogOut"],
    keywords: ["signout", "exit", "退出", "登出"],
    paths: ["M4 3h7v2H5v14h6v2H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm12.3 3.3 5.7 5.7-5.7 5.7-1.4-1.4 3.3-3.3H9v-2h9.2l-3.3-3.3 1.4-1.4z"]
  },
  {
    name: "user",
    category: "security",
    lucide: ["User"],
    keywords: ["profile", "account", "用户", "个人"],
    paths: ["M12 3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 11c-4.7 0-8 2.4-8 5.5V21h16v-1.5c0-3.1-3.3-5.5-8-5.5z"]
  },
  {
    name: "users",
    category: "security",
    lucide: ["Users"],
    keywords: ["team", "group", "members", "用户管理", "成员"],
    paths: ["M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM9 13c-4 0-7 2-7 5v3h14v-3c0-3-3-5-7-5zm7-10a4 4 0 0 1 0 8 6 6 0 0 0 0-8zm1 10c3 0 5 2 5 5v3h-4v-3c0-2-.5-3.6-1-5z"]
  },
  {
    name: "user-plus",
    category: "security",
    lucide: ["UserPlus"],
    keywords: ["invite", "add-user", "新增用户", "邀请"],
    paths: ["M9 3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 11c-4.2 0-7 2.2-7 5v2h14v-2c0-2.8-2.8-5-7-5zm9-6h2v3h3v2h-3v3h-2v-3h-3v-2h3V8z"]
  },
  {
    name: "user-x",
    category: "security",
    lucide: ["UserX"],
    keywords: ["ban-user", "remove-user", "封禁用户", "移除用户"],
    paths: ["M9 3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 11c-4.2 0-7 2.2-7 5v2h14v-2c0-2.8-2.8-5-7-5zm7.6-5.4 1.4-1.4 2 2 2-2 1.4 1.4-2 2 2 2-1.4 1.4-2-2-2 2-1.4-1.4 2-2-2-2z"]
  },

  // ---------- DevOps, Komodo resources & infrastructure ----------
  {
    name: "server",
    category: "devops",
    lucide: ["Server"],
    keywords: ["node", "host", "gateway", "节点", "服务器"],
    paths: ["M4 3h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 3v2h2V6H5zm4 0v2h8V6H9zM4 13h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1zm1 3v2h2v-2H5zm4 0v2h8v-2H9z"]
  },
  {
    name: "server-crash",
    category: "devops",
    lucide: ["ServerCrash"],
    keywords: ["offline", "down", "故障", "节点离线"],
    paths: ["M4 3h16a1 1 0 0 1 1 1v5H3V4a1 1 0 0 1 1-1zm1 2v2h2V5H5zm4 0v2h8V5H9zM3 13h8v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-7zm2 3v2h2v-2H5zm10-6h3l-2 4h3l-5 8 1-5h-3l3-7z"]
  },
  {
    name: "layers",
    category: "devops",
    lucide: ["Layers"],
    keywords: ["stack", "service", "堆栈", "服务层"],
    paths: ["M12 2 2 7l10 5 10-5-10-5zM2 12l10 5 10-5-2.2-1.1L12 14.8l-7.8-3.9L2 12zm0 5 10 5 10-5-2.2-1.1L12 19.8l-7.8-3.9L2 17z"]
  },
  {
    name: "boxes",
    category: "devops",
    lucide: ["Boxes"],
    keywords: ["builder", "cluster", "stacks", "集群", "构建器"],
    paths: ["M12 2 7 4.8v5.4L12 13l5-2.8V4.8L12 2zM7 11.2 2 14v5.2L7 22l5-2.8V14l-5-2.8zm10 0L12 14v5.2L17 22l5-2.8V14l-5-2.8z"]
  },
  {
    name: "container",
    category: "devops",
    lucide: ["Container"],
    keywords: ["docker", "deployment", "容器", "部署"],
    paths: ["M3 6h18a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm3 3v6h2V9H6zm4 0v6h2V9h-2zm4 0v6h2V9h-2zm4 0v6h1V9h-1z"]
  },
  {
    name: "ship",
    category: "devops",
    lucide: ["Ship"],
    keywords: ["swarm", "fleet", "舰队"],
    paths: ["M11 2h2v3h4a1 1 0 0 1 1 1v4.4l2.4.8a1 1 0 0 1 .6 1.3l-2.3 6.2a4 4 0 0 1-3.7 2.6H9a4 4 0 0 1-3.7-2.6L3 12.5a1 1 0 0 1 .6-1.3L6 10.4V6a1 1 0 0 1 1-1h4V2zM8 7v2.7l4-1.3 4 1.3V7H8z"]
  },
  {
    name: "hammer",
    category: "devops",
    lucide: ["Hammer"],
    keywords: ["build", "compile", "构建"],
    paths: ["M13.5 3.2a3.5 3.5 0 0 1 4.9 0l2.4 2.4-2.8 2.8-1.4-1.4-1.4 1.4 2.1 2.1-2.8 2.8-2.1-2.1-7.8 7.8a1.8 1.8 0 0 1-2.5-2.5l7.8-7.8-2.1-2.1 2.8-2.8 1.4 1.4 1.5-1.2z"]
  },
  {
    name: "wrench",
    category: "devops",
    lucide: ["Wrench"],
    keywords: ["builder", "tool", "maintain", "维护", "工具"],
    paths: ["M20.7 6.8a5.5 5.5 0 0 1-7.5 6.8L6.1 20.7a2.1 2.1 0 0 1-3-3l7.1-7.1a5.5 5.5 0 0 1 6.8-7.5l-3.1 3.1 2.8 2.8 3.1-3.1c.4.3.7.6.9.9z"]
  },
  {
    name: "workflow",
    category: "devops",
    lucide: ["Workflow"],
    keywords: ["procedure", "pipeline", "流程", "编排"],
    paths: ["M3 3h7v7H3V3zm11 11h7v7h-7v-7zM14 3h7v7h-7V3zm-4 3h4v2h-4V6zm-4 4h2v5h6v2H6v-7z"]
  },
  {
    name: "git-branch",
    category: "devops",
    lucide: ["GitBranch"],
    keywords: ["repo", "vcs", "仓库", "分支"],
    paths: ["M6 3a3 3 0 0 0-1 5.8v6.4a3 3 0 1 0 2 0V13a3 3 0 0 1 3-3h5a3 3 0 0 0 3-3V6.8a3 3 0 1 0-2 0V7a1 1 0 0 1-1 1h-5a5 5 0 0 0-3 1V8.8A3 3 0 0 0 6 3zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm11-1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM6 17a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"]
  },
  {
    name: "rocket",
    category: "devops",
    lucide: ["Rocket"],
    keywords: ["deploy", "launch", "release", "部署", "发布"],
    paths: ["M14.5 2.5C18.5 2.5 21 3 21 3s.5 2.5.5 6.5c0 4-2.5 6.8-6 9.1l-1.5 2.9-2.5-2.5-.5-1.5-2.5-2.5-1.5-.5L4 12l2.9-1.5C9.2 7 12 4.5 14.5 2.5zM15 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5.5 16.5c1.2 0 2.5 1.3 2.5 2.5 0 1.4-2.8 2.5-5 2.5 0-2.2 1.1-5 2.5-5z"]
  },
  {
    name: "image",
    category: "devops",
    lucide: ["Image"],
    keywords: ["docker-image", "picture", "镜像", "图片"],
    paths: ["M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm5.5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4 18h16l-5.2-6.5-3.8 4.5-2.4-2.8L4 18z"]
  },
  {
    name: "network",
    category: "devops",
    lucide: ["Network"],
    keywords: ["subnet", "topology", "网络", "拓扑"],
    paths: ["M9 3h6v5h-2v3h6v3h2v6h-6v-6h2v-1H7v1h2v6H3v-6h2v-3h6V8H9V3z"]
  },
  {
    name: "waypoints",
    category: "devops",
    lucide: ["Waypoints"],
    keywords: ["route", "mesh", "proxy", "路由", "网关"],
    paths: ["M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM5 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm14 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-7 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM9.8 6.8l-3 3.4 1.5 1.3 3-3.4-1.5-1.3zm4.4 0-1.5 1.3 3 3.4 1.5-1.3-3-3.4zM8.3 14.5l-1.5 1.3 3 3.4 1.5-1.3-3-3.4zm7.4 0-3 3.4 1.5 1.3 3-3.4-1.5-1.3z"]
  },
  {
    name: "list-todo",
    category: "devops",
    lucide: ["ListTodo"],
    keywords: ["tasks", "queue", "任务", "待办"],
    paths: ["m3.3 6.2 1.4-1.4 1.3 1.3 2.7-2.7 1.4 1.4L6 8.9 3.3 6.2zM12 5h9v2h-9V5zM4 11h5v5H4v-5zm8 1h9v2h-9v-2zm0 5h9v2h-9v-2z"]
  },
  {
    name: "list-ordered",
    category: "devops",
    lucide: ["ListOrdered"],
    keywords: ["steps", "procedure", "步骤", "有序列表"],
    paths: ["M4 4h2v5H5V5.5H4V4zm5 1h12v2H9V5zM3.5 11.5C3.5 10.6 4.2 10 5.2 10c1 0 1.8.6 1.8 1.5 0 .7-.4 1.2-1.2 1.7l-.9.6H7V15H3.5v-1l1.8-1.3c.4-.3.5-.5.5-.8 0-.4-.3-.6-.6-.6-.4 0-.6.2-.7.6h-1zM9 11h12v2H9v-2zM3.5 17h3.5v1.2L5.8 19c.7.2 1.2.7 1.2 1.4 0 1-.8 1.6-1.9 1.6-1 0-1.7-.5-1.8-1.4h1.1c.1.3.3.5.7.5.4 0 .7-.2.7-.6s-.3-.6-.9-.6h-.4v-1l1.1-.8H3.5V17zM9 17h12v2H9v-2z"]
  },
  {
    name: "database",
    category: "devops",
    lucide: ["Database"],
    keywords: ["storage", "db", "sql", "数据库", "存储"],
    paths: ["M12 3c4.97 0 9 1.34 9 3s-4.03 3-9 3-9-1.34-9-3 4.03-3 9-3zm-9 5.6c2.1 1.1 5.4 1.65 9 1.65s6.9-.55 9-1.65V12c0 1.66-4.03 3-9 3s-9-1.34-9-3V8.6zm0 6c2.1 1.1 5.4 1.65 9 1.65s6.9-.55 9-1.65V18c0 1.66-4.03 3-9 3s-9-1.34-9-3v-3.4z"]
  },
  {
    name: "hard-drive",
    category: "devops",
    lucide: ["HardDrive"],
    keywords: ["disk", "volume", "磁盘", "卷"],
    paths: ["M4.4 5.2A2 2 0 0 1 6.2 4h11.6a2 2 0 0 1 1.8 1.2L22 11v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7l2.4-5.8zM4 13v5h16v-5H4zm2 1.5v2h2v-2H6zm4 0v2h2v-2h-2z"]
  },
  {
    name: "cpu",
    category: "devops",
    lucide: ["Cpu"],
    keywords: ["processor", "compute", "处理器"],
    paths: ["M8 2h2v3H8V2zm6 0h2v3h-2V2zM8 19h2v3H8v-3zm6 0h2v3h-2v-3zM2 8h3v2H2V8zm0 6h3v2H2v-2zm17-6h3v2h-3V8zm0 6h3v2h-3v-2zM7 6h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm2 3v6h6V9H9z"]
  },
  {
    name: "memory",
    category: "devops",
    lucide: ["MemoryStick"],
    keywords: ["ram", "内存"],
    paths: ["M3 7h18a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm3 3v4h2v-4H6zm5 0v4h2v-4h-2zm5 0v4h2v-4h-2zM5 18h2v2H5v-2zm4 0h2v2H9v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z"]
  },
  {
    name: "activity",
    category: "devops",
    lucide: ["Activity"],
    keywords: ["pulse", "metrics", "health", "监控", "心跳"],
    paths: ["M10.1 3.4a1 1 0 0 1 1.9.1l3 11.4 1.6-3.4A1 1 0 0 1 17.5 11H22v2h-3.9l-2.6 5.5a1 1 0 0 1-1.9-.2l-2.9-11-1.7 4.9A1 1 0 0 1 8 13H2v-2h5.3l2.8-7.6z"]
  },
  {
    name: "gauge",
    category: "devops",
    lucide: ["Gauge"],
    keywords: ["speed", "load", "rate", "仪表", "负载"],
    paths: ["M12 4a10 10 0 0 0-8.6 15.1A1 1 0 0 0 4.3 20h15.4a1 1 0 0 0 .9-.9A10 10 0 0 0 12 4zm5 6.4-4.2 4.2a1.8 1.8 0 1 1-1.4-1.4l4.2-4.2 1.4 1.4z"]
  },
  {
    name: "bar-chart",
    category: "devops",
    lucide: ["BarChart3"],
    keywords: ["stats", "analytics", "统计", "图表"],
    paths: ["M3 3h2v16h16v2H3V3zm5 8h3v6H8v-6zm5-5h3v11h-3V6zm5 3h3v8h-3V9z"]
  },
  {
    name: "terminal",
    category: "devops",
    lucide: ["Terminal", "SquareTerminal"],
    keywords: ["console", "shell", "cli", "终端", "命令"],
    paths: ["M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm3.7 4.3-1.4 1.4L8.6 13l-3.3 3.3 1.4 1.4L11.4 13 6.7 8.3zM12 15v2h6v-2h-6z"]
  },
  {
    name: "code",
    category: "devops",
    lucide: ["Code"],
    keywords: ["api", "docs", "dev", "代码", "文档"],
    paths: ["M8.3 6.3 2.6 12l5.7 5.7 1.4-1.4L5.4 12l4.3-4.3-1.4-1.4zm7.4 0-1.4 1.4L18.6 12l-4.3 4.3 1.4 1.4L21.4 12l-5.7-5.7zM13.1 4l-4 16h2l4-16h-2z"]
  },
  {
    name: "braces",
    category: "devops",
    lucide: ["Braces"],
    keywords: ["json", "vars", "variables", "变量", "配置块"],
    paths: ["M8 3a3 3 0 0 0-3 3v3.2c0 .9-.7 1.8-1.8 1.8H2v2h1.2c1.1 0 1.8.9 1.8 1.8V18a3 3 0 0 0 3 3h2v-2H8a1 1 0 0 1-1-1v-3.2c0-1.2-.5-2.1-1.3-2.8.8-.7 1.3-1.6 1.3-2.8V6a1 1 0 0 1 1-1h2V3H8zm8 0h-2v2h2a1 1 0 0 1 1 1v3.2c0 1.2.5 2.1 1.3 2.8-.8.7-1.3 1.6-1.3 2.8V18a1 1 0 0 1-1 1h-2v2h2a3 3 0 0 0 3-3v-3.2c0-.9.7-1.8 1.8-1.8H22v-2h-1.2c-1.1 0-1.8-.9-1.8-1.8V6a3 3 0 0 0-3-3z"]
  },

  // ---------- System, files & domain ----------
  {
    name: "settings",
    category: "system",
    lucide: ["Settings"],
    keywords: ["config", "gear", "设置", "配置"],
    paths: ["M10 2h4l.5 2.5 2 1.1 2.4-.7 2 3.4-1.9 1.7v4l1.9 1.7-2 3.4-2.4-.7-2 1.1L14 22h-4l-.5-2.5-2-1.1-2.4.7-2-3.4L5 14v-4L3.1 8.3l2-3.4 2.4.7 2-1.1L10 2zm2 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"]
  },
  {
    name: "globe",
    category: "system",
    lucide: ["Globe"],
    keywords: ["web", "site", "domain", "i18n", "域名", "站点", "语言"],
    paths: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM4.3 10h3.8a17 17 0 0 1 1.3-5.5A8 8 0 0 0 4.3 10zm5.8 0h3.8A14 14 0 0 0 12 4a14 14 0 0 0-1.9 6zm5.8 0h3.8a8 8 0 0 0-5.1-5.5 17 17 0 0 1 1.3 5.5zm-11.6 2a8 8 0 0 0 5.1 7.5 17 17 0 0 1-1.4-7.5H4.3zm5.7 0c0 3 .7 5.8 2 8 1.3-2.2 2-5 2-8h-4zm6 0a17 17 0 0 1-1.4 7.5 8 8 0 0 0 5.1-7.5H16z"]
  },
  {
    name: "github",
    category: "system",
    lucide: ["Github"],
    keywords: ["git", "repo", "oauth", "代码托管"],
    paths: ["M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z"]
  },
  {
    name: "folder",
    category: "system",
    lucide: ["Folder"],
    keywords: ["directory", "files", "目录", "文件夹"],
    paths: ["M3 5a1 1 0 0 1 1-1h6l2 2h8a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5z"]
  },
  {
    name: "file-text",
    category: "system",
    lucide: ["FileText"],
    keywords: ["document", "note", "文档", "文件"],
    paths: ["M5 2h9l5 5v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm8 2v4h4l-4-4zM8 11v2h8v-2H8zm0 4v2h8v-2H8z"]
  },
  {
    name: "file-cog",
    category: "system",
    lucide: ["FileCog"],
    keywords: ["config-file", "toml", "yaml", "配置文件"],
    paths: ["M5 2h9l5 5v5.3a5.5 5.5 0 0 0-7 7.7H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm8 2v4h4l-4-4zm3 9.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"]
  },
  {
    name: "file-edit",
    category: "system",
    lucide: ["FilePen"],
    keywords: ["edit-file", "toml", "编辑文件"],
    paths: ["M5 2h9l5 5v4.2l-2 2V8h-4V4H6v16h5.2l-1.5 2H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm13.5 10.1 2.4 2.4-6.3 6.3-3.1.7.7-3.1 6.3-6.3z"]
  },
  {
    name: "scroll-text",
    category: "system",
    lucide: ["ScrollText"],
    keywords: ["logs", "audit", "script", "日志", "脚本"],
    paths: ["M5 3h11a3 3 0 0 1 3 3v10h2v2a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 1-2.2V3zm3 4v2h7V7H8zm0 4v2h7v-2H8zm0 4v2h5v-2H8z"]
  },
  {
    name: "template",
    category: "system",
    lucide: ["LayoutTemplate"],
    keywords: ["preset", "blueprint", "模板"],
    paths: ["M3 3h18v6H3V3zm0 8h8v10H3V11zm10 0h8v10h-8V11z"]
  },
  {
    name: "mail",
    category: "system",
    lucide: ["Mail"],
    keywords: ["email", "smtp", "邮箱", "邮件"],
    paths: ["M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.4V17h16V7.4l-8 5.3-8-5.3zm1.2-.4L12 11.5 18.8 7H5.2z"]
  },
  {
    name: "phone",
    category: "system",
    lucide: ["Smartphone", "Phone"],
    keywords: ["mobile", "sms", "手机", "短信"],
    paths: ["M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 3v12h10V5H7zm4 13v2h2v-2h-2z"]
  },
  {
    name: "calendar",
    category: "system",
    lucide: ["Calendar"],
    keywords: ["date", "checkin", "日历", "签到"],
    paths: ["M7 2h2v3h6V2h2v3h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3V2zM5 11v9h14v-9H5zm2 2h3v2H7v-2zm5 0h5v2h-5v-2zm-5 4h3v2H7v-2zm5 0h5v2h-5v-2z"]
  },
  {
    name: "calendar-clock",
    category: "system",
    lucide: ["CalendarClock"],
    keywords: ["schedule", "cron", "定时任务", "计划任务"],
    paths: ["M7 2h2v2h6V2h2v2h2a1 1 0 0 1 1 1v5.6A6.5 6.5 0 0 0 10.6 20H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V2zM5 9v9h5.2a6.5 6.5 0 0 1 7.8-7.8V9H5zm11.5 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zm-.5 2h1.5v3l2 1.2-.8 1.3L16 16.8V13z"]
  },
  {
    name: "gift",
    category: "system",
    lucide: ["Gift"],
    keywords: ["reward", "bonus", "奖励", "签到礼"],
    paths: ["M7.5 2C4.4 2 3.2 5.8 5.4 8H2v5h9V8H7.5a3 3 0 0 1 0-6zm0 2C9 4 10 6 10.5 7H7.5a1.5 1.5 0 0 1 0-3zM16.5 2a3 3 0 0 1 0 6H13v5h9V8h-3.4c2.2-2.2 1-6-2.1-6zm0 2a1.5 1.5 0 0 1 0 3h-3c.5-1 1.5-3 3-3zM4 15h7v7H4v-7zm9 0h7v7h-7v-7z"]
  },
  {
    name: "wallet",
    category: "system",
    lucide: ["Wallet"],
    keywords: ["balance", "quota", "billing", "余额", "额度"],
    paths: ["M5 3h14v2H5a1 1 0 0 0 0 2h16v5h-5a3 3 0 0 0 0 6h5v3H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm11 11h6v2h-6v-2z"]
  },

  // ---------- Theme ----------
  {
    name: "sun",
    category: "theme",
    lucide: ["Sun"],
    keywords: ["light", "day", "浅色", "明亮"],
    paths: ["M11 2h2v3h-2V2zm0 17h2v3h-2v-3zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM4.9 6.3 6.3 4.9l2.1 2.1-1.4 1.4-2.1-2.1zm10.7 10.7 1.4-1.4 2.1 2.1-1.4 1.4-2.1-2.1zM17.7 4.9l1.4 1.4-2.1 2.1-1.4-1.4 2.1-2.1zM6.3 19.1l-1.4-1.4 2.1-2.1 1.4 1.4-2.1 2.1zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"]
  },
  {
    name: "moon",
    category: "theme",
    lucide: ["Moon"],
    keywords: ["dark", "night", "深色", "暗黑"],
    paths: ["M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a9 9 0 1 0 11.2 11.2z"]
  },
  {
    name: "monitor",
    category: "theme",
    lucide: ["Monitor"],
    keywords: ["system", "auto", "desktop", "跟随系统", "桌面"],
    paths: ["M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-7v2h3v2H7v-2h3v-2H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm1 2v9h16V6H4z"]
  }
];
