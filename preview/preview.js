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
  brand: "blue"
};

const appEl = document.getElementById("app");
const sidebarEl = document.getElementById("sidebar");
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

// Release initial first-paint animation lock after two frames.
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

// Sidebar collapse / mobile drawer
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
  }
});

document.getElementById("drawerClose").addEventListener("click", closeMobileDrawer);
navOverlayEl.addEventListener("click", closeMobileDrawer);

// Section navigation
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

// Toast helper
function showToast(message, tone = "info") {
  const toast = document.createElement("div");
  toast.className = `ak-toast is-${tone}`;
  toast.innerHTML = `<span class="ak-toast-icon" aria-hidden="true">●</span><span class="ak-grow">${message}</span>`;
  toastStackEl.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

// Arming destructive buttons (first click arms, second click within 4.5s executes)
function wireArmButton(btn, onConfirm) {
  let timer = null;
  const originalLabel = btn.textContent;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (btn.classList.contains("is-armed")) {
      clearTimeout(timer);
      btn.classList.remove("is-armed");
      btn.textContent = originalLabel;
      onConfirm();
      return;
    }
    btn.classList.add("is-armed");
    btn.textContent = "再次点击确认";
    timer = setTimeout(() => {
      btn.classList.remove("is-armed");
      btn.textContent = originalLabel;
    }, 4500);
  });
}

// Filter, sort & render overview data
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

  // Table body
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
            <td class="is-numeric">${n.cpu}%</td>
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

  // Card / List view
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

// Stat chips click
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

// Table sort headers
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

// View toggle (table / cards / list)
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

// Status bar close
document.getElementById("closeStatusBar").addEventListener("click", () => {
  document.getElementById("statusBar").hidden = true;
});

// Controls section interactions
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
  showToast("样式库已就绪，点击右上角可实时切换浅色/暗黑与品牌色", "success");
});

// Dropdown menu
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

// Settings tabs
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

// Modal open / close (no outside-click dismiss per design standard)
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

// Render live token swatches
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
applyTheme("system");
