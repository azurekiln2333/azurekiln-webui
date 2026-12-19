const nodes = [
  { id: "n1", name: "hk-gateway-01", host: "hk01.azurekiln.net", region: "ap-east", status: "running", cpu: 32, mem: 54, latency: 18 },
  { id: "n2", name: "hk-gateway-02", host: "hk02.azurekiln.net", region: "ap-east", status: "warning", cpu: 86, mem: 79, latency: 41 },
  { id: "n3", name: "fra-sso-01", host: "fra01.azurekiln.net", region: "eu-central", status: "running", cpu: 24, mem: 46, latency: 122 },
  { id: "n4", name: "fra-komodo-02", host: "fra02.azurekiln.net", region: "eu-central", status: "stopped", cpu: 0, mem: 12, latency: 0 },
  { id: "n5", name: "lax-edge-01", host: "lax01.azurekiln.net", region: "us-west", status: "running", cpu: 41, mem: 61, latency: 148 },
  { id: "n6", name: "lax-archive-02", host: "lax02.azurekiln.net", region: "us-west", status: "stopped", cpu: 0, mem: 8, latency: 0 }
];

const statusMeta = {
  running: { label: "运行中", cls: "is-success" },
  warning: { label: "高负载", cls: "is-warning" },
  stopped: { label: "已停用", cls: "is-danger" }
};

const toastIcons = {
  info: "ak-ico-info",
  success: "ak-ico-check-circle",
  warning: "ak-ico-alert",
  danger: "ak-ico-x-circle"
};

const brandPresets = {
  blue: null,
  teal: {
    light: {
      "--ak-primary": "#06756d",
      "--ak-primary-strong": "#045b54",
      "--ak-primary-soft": "#e6f5f3",
      "--ak-primary-fixed": "#cbeae6",
      "--ak-primary-text": "#045b54",
      "--ak-primary-line": "#a7dcd5",
      "--ak-focus-ring": "rgba(6, 117, 109, 0.24)"
    },
    dark: {
      "--ak-primary": "#1f9d93",
      "--ak-primary-strong": "#178279",
      "--ak-primary-soft": "#133633",
      "--ak-primary-fixed": "#1b4a46",
      "--ak-primary-text": "#8be3da",
      "--ak-primary-line": "#246660",
      "--ak-focus-ring": "rgba(139, 227, 218, 0.28)"
    }
  },
  indigo: {
    light: {
      "--ak-primary": "#4c4aca",
      "--ak-primary-strong": "#3836a8",
      "--ak-primary-soft": "#eeeeff",
      "--ak-primary-fixed": "#ddddff",
      "--ak-primary-text": "#3836a8",
      "--ak-primary-line": "#c6c5f7",
      "--ak-focus-ring": "rgba(76, 74, 202, 0.24)"
    },
    dark: {
      "--ak-primary": "#6e6cf0",
      "--ak-primary-strong": "#5856d6",
      "--ak-primary-soft": "#232252",
      "--ak-primary-fixed": "#2f2d6e",
      "--ak-primary-text": "#c1c0ff",
      "--ak-primary-line": "#424096",
      "--ak-focus-ring": "rgba(193, 192, 255, 0.28)"
    }
  }
};

const state = {
  section: "overview",
  chip: "all",
  region: "",
  query: "",
  view: "table",
  sortBy: "",
  sortDir: "none",
  theme: "system",
  brand: "blue",
  iconCat: "all",
  iconQuery: "",
  iconSize: "is-lg",
  iconCopy: "css"
};

let iconCatalog = [];

const appEl = document.getElementById("app");
const sidebarEl = document.getElementById("sidebar");
const sidebarToggleIconEl = document.getElementById("sidebarToggleIcon");
const navOverlayEl = document.getElementById("navOverlay");
const tableViewEl = document.getElementById("tableView");
const tableBodyEl = document.getElementById("tableBody");
const entityViewEl = document.getElementById("entityView");
const filteredCountEl = document.getElementById("filteredCount");
const pagerTotalEl = document.getElementById("pagerTotal");
const searchInputEl = document.getElementById("searchInput");
const regionFilterEl = document.getElementById("regionFilter");
const regionFilterWrapEl = document.getElementById("regionFilterWrap");
const clearFiltersEl = document.getElementById("clearFilters");
const modalBackdropEl = document.getElementById("modalBackdrop");
const modalDialogEl = document.getElementById("modalDialog");
const toastStackEl = document.getElementById("toastStack");
const iconGridEl = document.getElementById("iconGrid");
const iconSearchInputEl = document.getElementById("iconSearchInput");

requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    document.body.classList.remove("ak-no-anim");
  });
});

function isMobileViewport() {
  return window.matchMedia("(max-width: 1023.98px)").matches;
}

function isEffectiveDark() {
  if (state.theme === "dark") return true;
  if (state.theme === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function syncSidebarToggleIcon() {
  if (isMobileViewport()) {
    sidebarToggleIconEl.className = "ak-ico ak-ico-menu";
  } else {
    const collapsed = appEl.classList.contains("is-collapsed");
    sidebarToggleIconEl.className = collapsed ? "ak-ico ak-ico-sidebar-expand" : "ak-ico ak-ico-sidebar-collapse";
  }
}

window.addEventListener("resize", syncSidebarToggleIcon);

function applyBrandVars() {
  const root = document.documentElement;
  const keys = [
    "--ak-primary",
    "--ak-primary-strong",
    "--ak-primary-soft",
    "--ak-primary-fixed",
    "--ak-primary-text",
    "--ak-primary-line",
    "--ak-focus-ring"
  ];
  for (const k of keys) root.style.removeProperty(k);
  const preset = brandPresets[state.brand];
  if (preset) {
    const palette = isEffectiveDark() ? preset.dark : preset.light;
    for (const [k, v] of Object.entries(palette)) {
      root.style.setProperty(k, v);
    }
  }
  renderSwatches();
}

function applyTheme(choice) {
  state.theme = choice;
  const root = document.documentElement;
  if (choice === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", choice);
  }
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    const active = btn.dataset.themeChoice === choice;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  applyBrandVars();
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (state.theme === "system") applyBrandVars();
});

document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice));
});

document.querySelectorAll("[data-brand]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.brand = btn.dataset.brand;
    document.querySelectorAll("[data-brand]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.brand === state.brand);
    });
    applyBrandVars();
  });
});

function closeMobileDrawer() {
  sidebarEl.classList.remove("is-open");
  navOverlayEl.classList.remove("is-visible");
}

document.getElementById("sidebarToggle").addEventListener("click", () => {
  if (isMobileViewport()) {
    const open = !sidebarEl.classList.contains("is-open");
    sidebarEl.classList.toggle("is-open", open);
    navOverlayEl.classList.toggle("is-visible", open);
  } else {
    appEl.classList.toggle("is-collapsed");
    syncSidebarToggleIcon();
  }
});

document.getElementById("drawerClose").addEventListener("click", closeMobileDrawer);
navOverlayEl.addEventListener("click", closeMobileDrawer);

document.querySelectorAll("[data-section]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.section = btn.dataset.section;
    document.querySelectorAll("[data-section]").forEach((b) => {
      const active = b.dataset.section === state.section;
      b.classList.toggle("is-active", active);
      if (active) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    document.querySelectorAll(".pv-section").forEach((panel) => {
      panel.hidden = panel.dataset.panel !== state.section;
    });
    closeMobileDrawer();
  });
});

function showToast(message, tone = "info") {
  const toast = document.createElement("div");
  toast.className = `ak-toast is-${tone}`;
  const icoClass = toastIcons[tone] || toastIcons.info;
  toast.innerHTML = `<i class="ak-ico ${icoClass} ak-toast-icon" aria-hidden="true"></i><span class="ak-grow">${message}</span>`;
  toastStackEl.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

function wireArmButton(btn, onConfirm) {
  let timer = null;
  const originalHtml = btn.innerHTML;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (btn.classList.contains("is-armed")) {
      clearTimeout(timer);
      btn.classList.remove("is-armed");
      btn.innerHTML = originalHtml;
      onConfirm();
      return;
    }
    btn.classList.add("is-armed");
    btn.textContent = "再次点击确认";
    timer = setTimeout(() => {
      btn.classList.remove("is-armed");
      btn.innerHTML = originalHtml;
    }, 4500);
  });
}

function getFilteredNodes() {
  const q = state.query.trim().toLowerCase();
  const list = nodes.filter((n) => {
    if (state.chip !== "all" && n.status !== state.chip) return false;
    if (state.region && n.region !== state.region) return false;
    if (q && !`${n.name} ${n.host} ${n.region}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (state.sortBy && state.sortDir !== "none") {
    const dir = state.sortDir === "ascending" ? 1 : -1;
    list.sort((a, b) => {
      const av = a[state.sortBy];
      const bv = b[state.sortBy];
      return typeof av === "string" ? av.localeCompare(bv) * dir : (av - bv) * dir;
    });
  }
  return list;
}

function renderNodes() {
  const items = getFilteredNodes();
  filteredCountEl.textContent = String(items.length);
  pagerTotalEl.textContent = `共 ${items.length} 条`;

  const hasFilter = state.chip !== "all" || state.region !== "" || state.query.trim() !== "";
  clearFiltersEl.hidden = !hasFilter;
  regionFilterWrapEl.classList.toggle("is-set", state.region !== "");

  if (items.length === 0) {
    tableBodyEl.innerHTML = `<tr class="ak-empty-row"><td colspan="6"><div class="ak-empty"><div class="ak-empty-title">无匹配节点</div><p>尝试放宽搜索条件或清除筛选。</p></div></td></tr>`;
  } else {
    tableBodyEl.innerHTML = items
      .map((n) => {
        const s = statusMeta[n.status];
        return `
          <tr class="is-clickable ${n.status === "stopped" ? "is-muted" : ""}">
            <td>
              <div class="ak-cell-stack">
                <span class="ak-cell-strong">${n.name}</span>
                <span class="ak-cell-sub ak-mono">${n.host}</span>
              </div>
            </td>
            <td><span class="ak-badge ${s.cls}"><span class="ak-badge-dot"></span>${s.label}</span></td>
            <td><span class="ak-mono">${n.region}</span></td>
            <td>
              <span class="ak-inline-progress">
                <span class="ak-progress is-sm ${n.cpu >= 80 ? "is-warning" : ""}"><i style="width:${n.cpu}%"></i></span>
                <span class="ak-inline-progress-val">${n.cpu}%</span>
              </span>
            </td>
            <td class="is-numeric">${n.latency ? `${n.latency} ms` : "—"}</td>
            <td class="is-right">
              <div class="ak-row-actions">
                <button type="button" class="ak-btn is-sm" data-node-inspect="${n.name}">详情</button>
                <button type="button" class="ak-btn is-sm is-danger" data-node-delete="${n.name}">停用</button>
              </div>
            </td>
          </tr>`;
      })
      .join("");

    tableBodyEl.querySelectorAll("[data-node-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => showToast(`已打开节点 ${btn.dataset.nodeInspect} 摘要`, "info"));
    });
    tableBodyEl.querySelectorAll("[data-node-delete]").forEach((btn) => {
      wireArmButton(btn, () => showToast(`已确认停用 ${btn.dataset.nodeDelete}`, "warning"));
    });
  }

  const isList = state.view === "list";
  entityViewEl.className = isList ? "ak-entity-list" : "ak-card-grid";
  if (items.length === 0) {
    entityViewEl.innerHTML = `<div class="ak-empty"><div class="ak-empty-title">无匹配节点</div><p>尝试放宽搜索条件或清除筛选。</p></div>`;
  } else {
    entityViewEl.innerHTML = items
      .map((n) => {
        const s = statusMeta[n.status];
        return `
          <article class="ak-entity-card ${n.status === "stopped" ? "is-muted" : ""}">
            <div class="ak-entity-card-head">
              <span class="ak-avatar is-square">${n.name.slice(0, 2).toUpperCase()}</span>
              <div class="ak-entity-titles">
                <div class="ak-entity-name">${n.name}</div>
                <div class="ak-entity-sub ak-mono">${n.host} · ${n.region}</div>
              </div>
              <span class="ak-badge ${s.cls}"><span class="ak-badge-dot"></span>${s.label}</span>
            </div>
            <dl class="ak-entity-metrics">
              <div><dt>CPU</dt><dd>${n.cpu}%</dd></div>
              <div><dt>内存 / 延迟</dt><dd>${n.mem}% · ${n.latency ? `${n.latency}ms` : "—"}</dd></div>
            </dl>
            <div class="ak-entity-card-foot">
              <button type="button" class="ak-btn is-sm" data-card-inspect="${n.name}">配置</button>
              <button type="button" class="ak-btn is-sm is-danger" data-card-delete="${n.name}">停用</button>
            </div>
          </article>`;
      })
      .join("");

    entityViewEl.querySelectorAll("[data-card-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => showToast(`正在查看 ${btn.dataset.cardInspect} 配置`, "info"));
    });
    entityViewEl.querySelectorAll("[data-card-delete]").forEach((btn) => {
      wireArmButton(btn, () => showToast(`已确认停用 ${btn.dataset.cardDelete}`, "warning"));
    });
  }

  tableViewEl.hidden = state.view !== "table";
  entityViewEl.hidden = state.view === "table";
}

document.querySelectorAll("#statChips [data-chip]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const val = chip.dataset.chip;
    state.chip = val === "all" ? "all" : state.chip === val ? "all" : val;
    document.querySelectorAll("#statChips [data-chip]").forEach((c) => {
      const active = c.dataset.chip === state.chip;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", String(active));
    });
    renderNodes();
  });
});

searchInputEl.addEventListener("input", () => {
  state.query = searchInputEl.value;
  renderNodes();
});

regionFilterEl.addEventListener("change", () => {
  state.region = regionFilterEl.value;
  renderNodes();
});

clearFiltersEl.addEventListener("click", () => {
  state.chip = "all";
  state.region = "";
  state.query = "";
  searchInputEl.value = "";
  regionFilterEl.value = "";
  document.querySelectorAll("#statChips [data-chip]").forEach((c) => {
    const active = c.dataset.chip === "all";
    c.classList.toggle("is-active", active);
    c.setAttribute("aria-pressed", String(active));
  });
  renderNodes();
});

document.querySelectorAll("th[data-sort]").forEach((th) => {
  th.querySelector("button").addEventListener("click", () => {
    const col = th.dataset.sort;
    const next = state.sortBy === col && state.sortDir === "ascending" ? "descending" : "ascending";
    state.sortBy = col;
    state.sortDir = next;
    document.querySelectorAll("th[data-sort]").forEach((h) => {
      h.setAttribute("aria-sort", h.dataset.sort === col ? next : "none");
    });
    renderNodes();
  });
});

document.querySelectorAll("[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    document.querySelectorAll("[data-view]").forEach((b) => {
      const active = b.dataset.view === state.view;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderNodes();
  });
});

document.getElementById("closeStatusBar").addEventListener("click", () => {
  document.getElementById("statusBar").hidden = true;
});

document.querySelectorAll("[data-arm-btn]").forEach((btn) => {
  wireArmButton(btn, () => showToast("已执行二次确认危险操作", "danger"));
});

document.querySelectorAll("[data-toast]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tone = btn.dataset.toast;
    const map = {
      info: "这是一条标准信息 Toast",
      success: "配置已成功写入并生效",
      warning: "节点负载持续高于 85%",
      danger: "无法连接到目标网关"
    };
    showToast(map[tone], tone);
  });
});

document.getElementById("triggerInfoToast").addEventListener("click", () => {
  showToast("样式库与 112 个实心图标已就绪，点击右上角可实时切换主题和品牌色", "success");
});

const menuTrigger = document.getElementById("menuTrigger");
const demoMenu = document.getElementById("demoMenu");
menuTrigger.addEventListener("click", (e) => {
  e.stopPropagation();
  const next = demoMenu.hidden;
  demoMenu.hidden = !next;
  menuTrigger.setAttribute("aria-expanded", String(next));
});
document.addEventListener("click", () => {
  if (!demoMenu.hidden) {
    demoMenu.hidden = true;
    menuTrigger.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("[data-tab]").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    document.querySelectorAll("[data-tab]").forEach((t) => {
      const active = t.dataset.tab === target;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-tab-panel]").forEach((p) => {
      p.hidden = p.dataset.tabPanel !== target;
    });
  });
});

document.getElementById("settingsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("站点设置已保存", "success");
});

document.getElementById("copyCallback").addEventListener("click", () => {
  navigator.clipboard?.writeText(document.getElementById("callbackUrl").value);
  showToast("已复制回调地址", "info");
});

document.getElementById("copySnippet").addEventListener("click", () => {
  navigator.clipboard?.writeText(document.getElementById("codeSnippet").textContent);
  showToast("已复制 CSS 引入代码", "success");
});

function openModal(size = "md") {
  modalDialogEl.classList.remove("is-sm", "is-lg", "is-xl");
  if (size === "sm") modalDialogEl.classList.add("is-sm");
  if (size === "lg") modalDialogEl.classList.add("is-lg");
  modalBackdropEl.hidden = false;
  document.documentElement.classList.add("ak-modal-open");
}

function closeModal() {
  modalBackdropEl.hidden = true;
  document.documentElement.classList.remove("ak-modal-open");
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.openModal));
});

document.getElementById("openModalFromNav").addEventListener("click", () => {
  closeMobileDrawer();
  openModal("md");
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", closeModal);
});

document.getElementById("modalTestToast").addEventListener("click", () => {
  showToast("管理端点连接检测通过 (24 ms)", "success");
});

document.getElementById("modalConfirm").addEventListener("click", () => {
  closeModal();
  showToast("已提交新节点配置", "success");
});

// ---------- Omni spotlight & console demo ----------
const omniBackdropEl = document.getElementById("omniBackdrop");
const omniInputEl = document.getElementById("omniInput");

function openOmni() {
  omniBackdropEl.hidden = false;
  omniInputEl.value = "";
  omniInputEl.focus();
}

function closeOmni() {
  omniBackdropEl.hidden = true;
}

document.getElementById("omniTrigger")?.addEventListener("click", openOmni);
document.getElementById("openOmniBtn")?.addEventListener("click", openOmni);
document.getElementById("closeOmni")?.addEventListener("click", closeOmni);
omniBackdropEl?.addEventListener("click", (e) => {
  if (e.target === omniBackdropEl) closeOmni();
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (omniBackdropEl.hidden) openOmni();
    else closeOmni();
  } else if (e.key === "Escape" && !omniBackdropEl.hidden) {
    closeOmni();
  }
});

document.querySelectorAll("[data-omni-go]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.omniGo;
    document.querySelector(`[data-section="${target}"]`)?.click();
    closeOmni();
  });
});

document.getElementById("copyLogDemo")?.addEventListener("click", () => {
  showToast("已复制日志片段", "info");
});
document.getElementById("resetSaveBar")?.addEventListener("click", () => {
  showToast("已还原未保存配置", "warning");
});
document.getElementById("applySaveBar")?.addEventListener("click", () => {
  showToast("控制台配置已保存", "success");
});

// ---------- Icon browser ----------
function renderIcons() {
  const q = state.iconQuery.trim().toLowerCase();
  const filtered = iconCatalog.filter((ico) => {
    if (state.iconCat !== "all" && ico.category !== state.iconCat) return false;
    if (q) {
      const hay = `${ico.name} ${ico.category} ${(ico.lucide || []).join(" ")} ${(ico.keywords || []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    iconGridEl.innerHTML = `<div class="ak-empty" style="grid-column:1/-1"><div class="ak-empty-title">无匹配图标</div><p>尝试输入英文名、Lucide 名称或中文关键词。</p></div>`;
    return;
  }

  iconGridEl.innerHTML = filtered
    .map((ico) => {
      const spinCls = ico.name === "loader" ? " ak-spin" : "";
      const lucideHint = ico.lucide && ico.lucide.length ? ` (Lucide: ${ico.lucide.join(", ")})` : "";
      return `
        <button type="button" class="pv-icon-tile" data-copy-icon="${ico.name}" title="点击复制 ${ico.name}${lucideHint}">
          <i class="ak-ico ak-ico-${ico.name} ${state.iconSize}${spinCls}" aria-hidden="true"></i>
          <span class="pv-icon-name">${ico.name}</span>
        </button>`;
    })
    .join("");

  iconGridEl.querySelectorAll("[data-copy-icon]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.copyIcon;
      const snippet =
        state.iconCopy === "svg"
          ? `<svg class="ak-icon" aria-hidden="true"><use href="icons.svg#ak-${name}" /></svg>`
          : `<i class="ak-ico ak-ico-${name}" aria-hidden="true"></i>`;
      navigator.clipboard?.writeText(snippet);
      showToast(`已复制 <code>${name}</code> (${state.iconCopy === "svg" ? "SVG Sprite" : "CSS"})`, "success");
    });
  });
}

async function initIcons() {
  try {
    const res = await fetch("./icons-catalog.json");
    iconCatalog = await res.json();
  } catch {
    iconCatalog = [];
  }
  const counts = { action: 0, navigation: 0, status: 0, security: 0, devops: 0, system: 0, theme: 0 };
  for (const ico of iconCatalog) {
    if (counts[ico.category] !== undefined) counts[ico.category] += 1;
  }
  document.getElementById("navIconCount").textContent = String(iconCatalog.length);
  document.getElementById("icoCountAll").textContent = String(iconCatalog.length);
  document.getElementById("icoCountAction").textContent = String(counts.action);
  document.getElementById("icoCountNav").textContent = String(counts.navigation);
  document.getElementById("icoCountStatus").textContent = String(counts.status);
  document.getElementById("icoCountSec").textContent = String(counts.security);
  document.getElementById("icoCountDevops").textContent = String(counts.devops);
  document.getElementById("icoCountSys").textContent = String(counts.system);
  document.getElementById("icoCountTheme").textContent = String(counts.theme);
  renderIcons();
}

document.querySelectorAll("#iconCatChips [data-ico-cat]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const cat = chip.dataset.icoCat;
    state.iconCat = cat === "all" ? "all" : state.iconCat === cat ? "all" : cat;
    document.querySelectorAll("#iconCatChips [data-ico-cat]").forEach((c) => {
      const active = c.dataset.icoCat === state.iconCat;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", String(active));
    });
    renderIcons();
  });
});

iconSearchInputEl.addEventListener("input", () => {
  state.iconQuery = iconSearchInputEl.value;
  renderIcons();
});

document.querySelectorAll("[data-ico-size]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.iconSize = btn.dataset.icoSize;
    document.querySelectorAll("[data-ico-size]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.icoSize === state.iconSize);
    });
    renderIcons();
  });
});

document.querySelectorAll("[data-ico-copy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.iconCopy = btn.dataset.icoCopy;
    document.querySelectorAll("[data-ico-copy]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.icoCopy === state.iconCopy);
    });
  });
});

function renderSwatches() {
  const swatchTokens = [
    ["--ak-bg", "壳底色"],
    ["--ak-surface", "主表面"],
    ["--ak-surface-2", "次表面"],
    ["--ak-surface-3", "三级面"],
    ["--ak-border", "基础边框"],
    ["--ak-border-strong", "控件边框"],
    ["--ak-primary", "主色"],
    ["--ak-primary-strong", "主色强态"],
    ["--ak-primary-soft", "主色柔底"],
    ["--ak-primary-fixed", "激活导航底"],
    ["--ak-success", "成功"],
    ["--ak-warning", "告警"],
    ["--ak-danger", "危险"],
    ["--ak-violet", "紫罗兰"],
    ["--ak-sky", "天蓝"]
  ];
  const computed = getComputedStyle(document.documentElement);
  const grid = document.getElementById("swatchGrid");
  grid.innerHTML = swatchTokens
    .map(([token, label]) => {
      const value = computed.getPropertyValue(token).trim();
      return `
        <div class="pv-swatch">
          <div class="pv-swatch-box" style="background:var(${token})"></div>
          <div class="ak-cell-strong">${label}</div>
          <div class="ak-cell-sub ak-mono">${token}</div>
          <div class="ak-cell-sub ak-mono">${value}</div>
        </div>`;
    })
    .join("");
}

renderNodes();
syncSidebarToggleIcon();
applyTheme("system");
initIcons();
