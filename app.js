// ============================================================================
// M 芯片性能对比 — 交互逻辑
// ============================================================================

const TIER_ORDER = { base: 0, pro: 1, max: 2, ultra: 3 };

// 当前状态
const state = {
  metric: "scMulti",     // 当前对比的指标
  selected: new Set(),   // 选中的芯片名称
  tierFilter: "all",     // 档次筛选
  sortBy: "default",     // 排序方式
  vsA: null,             // 两款对比：芯片 A 名称
  vsB: null,             // 两款对比：芯片 B 名称
};

// 对比表的行定义（供「选两款对比」与「正面对决」复用）
// [标签, 取值函数, 数值字段(可选), 是否越高越好]
const COMPARE_ROWS = [
  ["发布年份", (c) => c.year],
  ["制程工艺", (c) => c.process + " nm"],
  ["晶体管", (c) => c.transistors + " 十亿"],
  ["CPU 核心", (c) => `${c.cpuCores}（${c.pCores}P + ${c.eCores}E）`],
  ["GPU 核心", (c) => c.gpuCores],
  ["神经引擎", (c) => c.neuralTops + " TOPS"],
  ["最大内存", (c) => c.memMax + " GB"],
  ["内存带宽", (c) => c.memBandwidth + " GB/s"],
  ["典型功耗", (c) => c.power + " W", "power", false],
  ["单核跑分", (c) => fmt(c.scSingle), "scSingle"],
  ["多核跑分", (c) => fmt(c.scMulti), "scMulti"],
  ["GPU 跑分", (c) => fmt(c.gpuScore), "gpuScore"],
];

// ---------------------------------------------------------------------------
// 工具函数
// ---------------------------------------------------------------------------
function fmt(n) {
  return n.toLocaleString("zh-CN");
}

function getMetric(key) {
  return METRICS.find((m) => m.key === key);
}

function tierClass(tier) {
  return `tier-${tier}`;
}

// 芯片系列（代际）："M1" / "M2" / ... ；非 M 芯片返回自身名称
function chipSeries(c) {
  const m = c.name.match(/^M\d+/);
  return m ? m[0] : c.name;
}

// ---------------------------------------------------------------------------
// 柱状图悬浮提示：同系列 / 同档次百分比差距
// ---------------------------------------------------------------------------
let _tipEl = null;
function getTip() {
  if (!_tipEl) {
    _tipEl = document.createElement("div");
    _tipEl.className = "bar-tip";
    _tipEl.setAttribute("role", "tooltip");
    document.body.appendChild(_tipEl);
  }
  return _tipEl;
}

// 生成一组对比行：hovered 相对每个 peer 的差距
function tipGroup(chip, peers, metric) {
  if (peers.length === 0) {
    return `<div class="tip-empty">无可比机型</div>`;
  }
  const val = chip[metric.key];
  return peers
    .map((p) => {
      const pv = p[metric.key];
      if (!pv || !val) {
        return `<div class="tip-row"><span class="tip-peer">vs ${p.name}</span><span class="tip-na">—</span></div>`;
      }
      const diff = ((val - pv) / pv) * 100;
      const better = metric.higher ? diff > 0 : diff < 0;
      const cls = Math.abs(diff) < 0.5 ? "tip-eq" : better ? "tip-up" : "tip-down";
      const sign = diff > 0 ? "+" : "";
      return `<div class="tip-row"><span class="tip-peer">vs ${p.name}</span><span class="${cls}">${sign}${diff.toFixed(0)}%</span></div>`;
    })
    .join("");
}

function showTip(chip) {
  const tip = getTip();
  const metric = getMetric(state.metric);
  const series = chipSeries(chip);
  const sameSeries = CHIPS.filter((c) => chipSeries(c) === series && c.name !== chip.name);
  const sameTier = CHIPS.filter((c) => c.tier === chip.tier && c.name !== chip.name);

  tip.innerHTML = `
    <div class="tip-head">
      <b>${chip.name}</b>
      <span>${metric.label} ${fmt(chip[metric.key])}${metric.unit}</span>
    </div>
    <div class="tip-sec">
      <div class="tip-sec-title">同系列（${series}）</div>
      ${tipGroup(chip, sameSeries, metric)}
    </div>
    <div class="tip-sec">
      <div class="tip-sec-title">同档次（${TIER_LABELS[chip.tier]}）</div>
      ${tipGroup(chip, sameTier, metric)}
    </div>
  `;
  tip.classList.add("show");
}

function moveTip(e) {
  const tip = getTip();
  const pad = 14;
  let x = e.clientX + pad;
  let y = e.clientY + pad;
  const rect = tip.getBoundingClientRect();
  if (x + rect.width > window.innerWidth - 8) x = e.clientX - rect.width - pad;
  if (y + rect.height > window.innerHeight - 8) y = e.clientY - rect.height - pad;
  tip.style.left = Math.max(8, x) + "px";
  tip.style.top = Math.max(8, y) + "px";
}

function hideTip() {
  if (_tipEl) _tipEl.classList.remove("show");
}

// 根据当前筛选返回芯片列表
function visibleChips() {
  let list = CHIPS.slice();
  if (state.tierFilter !== "all") {
    list = list.filter((c) => c.tier === state.tierFilter);
  }
  const metric = state.metric;
  if (state.sortBy === "value-desc") {
    list.sort((a, b) => b[metric] - a[metric]);
  } else if (state.sortBy === "value-asc") {
    list.sort((a, b) => a[metric] - b[metric]);
  } else if (state.sortBy === "year") {
    list.sort((a, b) => a.year - b.year || TIER_ORDER[a.tier] - TIER_ORDER[b.tier]);
  }
  return list;
}

// ---------------------------------------------------------------------------
// 渲染：指标切换按钮
// ---------------------------------------------------------------------------
function renderMetricTabs() {
  const wrap = document.getElementById("metric-tabs");
  wrap.innerHTML = "";
  METRICS.forEach((m) => {
    const btn = document.createElement("button");
    btn.className = "tab" + (m.key === state.metric ? " active" : "");
    btn.textContent = m.label;
    btn.onclick = () => {
      state.metric = m.key;
      render();
    };
    wrap.appendChild(btn);
  });
}

// ---------------------------------------------------------------------------
// 渲染：柱状对比图
// ---------------------------------------------------------------------------
function renderChart() {
  const chart = document.getElementById("chart");
  chart.innerHTML = "";
  const metric = getMetric(state.metric);
  const list = visibleChips();
  const max = Math.max(...list.map((c) => c[state.metric]));

  const title = document.getElementById("chart-title");
  title.textContent = `${metric.label} 对比（${metric.unit}）`;

  list.forEach((c) => {
    const val = c[state.metric];
    const pct = (val / max) * 100;

    const row = document.createElement("div");
    row.className = "bar-row";
    row.tabIndex = 0;
    row.setAttribute("aria-label", `${c.name}：${metric.label} ${fmt(val)}${metric.unit}`);
    row.onmouseenter = () => showTip(c);
    row.onmousemove = moveTip;
    row.onmouseleave = hideTip;
    row.onfocus = (e) => {
      showTip(c);
      const r = e.target.getBoundingClientRect();
      moveTip({ clientX: r.right, clientY: r.top });
    };
    row.onblur = hideTip;

    const label = document.createElement("div");
    label.className = "bar-label";
    label.textContent = c.name;

    const track = document.createElement("div");
    track.className = "bar-track";

    const fill = document.createElement("div");
    fill.className = "bar-fill " + tierClass(c.tier);
    fill.style.width = "0%";
    requestAnimationFrame(() => {
      fill.style.width = pct + "%";
    });

    const value = document.createElement("span");
    value.className = "bar-value";
    value.textContent = fmt(val);
    fill.appendChild(value);

    track.appendChild(fill);
    row.appendChild(label);
    row.appendChild(track);
    chart.appendChild(row);
  });
}

// ---------------------------------------------------------------------------
// 渲染：芯片卡片网格（可选中进行详细对比）
// ---------------------------------------------------------------------------
function renderCards() {
  const grid = document.getElementById("card-grid");
  grid.innerHTML = "";
  visibleChips().forEach((c) => {
    const card = document.createElement("div");
    card.className =
      "card " + tierClass(c.tier) + (state.selected.has(c.name) ? " selected" : "");
    card.onclick = () => {
      if (state.selected.has(c.name)) state.selected.delete(c.name);
      else state.selected.add(c.name);
      render();
    };

    card.innerHTML = `
      <div class="card-head">
        <span class="card-name">${c.name}</span>
        <span class="card-tier ${tierClass(c.tier)}">${TIER_LABELS[c.tier]}</span>
      </div>
      <div class="card-year">${c.year} 年 · ${c.process}nm</div>
      <div class="card-stats">
        <div><b>${fmt(c.scSingle)}</b><span>单核</span></div>
        <div><b>${fmt(c.scMulti)}</b><span>多核</span></div>
        <div><b>${fmt(c.gpuScore)}</b><span>GPU</span></div>
      </div>
      <div class="card-meta">
        <span>CPU ${c.cpuCores} 核</span>
        <span>GPU ${c.gpuCores} 核</span>
        <span>${c.neuralTops} TOPS</span>
        <span>${c.power} W</span>
      </div>
      <button class="card-devices-btn" type="button" data-chip="${c.name}">查看机型与售价</button>
    `;
    // 查看机型按钮：阻止冒泡，避免触发卡片选中
    const devBtn = card.querySelector(".card-devices-btn");
    devBtn.onclick = (e) => {
      e.stopPropagation();
      openDevices(c.name);
    };
    grid.appendChild(card);
  });
}

// ---------------------------------------------------------------------------
// 渲染：详细对比表（仅当选中 >= 1 个芯片）
// ---------------------------------------------------------------------------
function renderCompareTable() {
  const section = document.getElementById("compare-section");
  const table = document.getElementById("compare-table");

  const chosen = CHIPS.filter((c) => state.selected.has(c.name));
  if (chosen.length === 0) {
    section.style.display = "none";
    return;
  }
  section.style.display = "block";

  const rows = COMPARE_ROWS;

  let html = "<thead><tr><th>指标</th>";
  chosen.forEach((c) => {
    html += `<th>${c.name}</th>`;
  });
  html += "</tr></thead><tbody>";

  rows.forEach(([label, fn, key, higher = true]) => {
    html += `<tr><td class="row-label">${label}</td>`;
    // 找出该行最优值以高亮（多数指标越高越好，功耗越低越好）
    let best = null;
    if (key) {
      const vals = chosen.map((c) => c[key]);
      best = higher ? Math.max(...vals) : Math.min(...vals);
    }
    chosen.forEach((c) => {
      const isBest = key && c[key] === best && chosen.length > 1;
      html += `<td class="${isBest ? "best" : ""}">${fn(c)}</td>`;
    });
    html += "</tr>";
  });
  html += "</tbody>";
  table.innerHTML = html;
}

// ---------------------------------------------------------------------------
// 渲染：选两款对比
// ---------------------------------------------------------------------------
// 填充 A/B 下拉框（只需一次）
function populateVersusSelects() {
  const selA = document.getElementById("vs-a");
  const selB = document.getElementById("vs-b");
  const opts = CHIPS.map((c) => `<option value="${c.name}">${c.name}</option>`).join("");
  selA.innerHTML = opts;
  selB.innerHTML = opts;
}

function renderVersus() {
  const selA = document.getElementById("vs-a");
  const selB = document.getElementById("vs-b");
  const table = document.getElementById("versus-table");

  selA.value = state.vsA;
  selB.value = state.vsB;

  const a = CHIPS.find((c) => c.name === state.vsA);
  const b = CHIPS.find((c) => c.name === state.vsB);
  if (!a || !b) {
    table.innerHTML = "";
    return;
  }

  const same = a.name === b.name;

  let html = `<thead><tr>
    <th>指标</th>
    <th>${a.name}</th>
    <th>${b.name}</th>
    <th class="vs-gap-col">差距</th>
  </tr></thead><tbody>`;

  COMPARE_ROWS.forEach(([label, fn, key, higher = true]) => {
    // 差距：仅对有数值字段的行计算
    let gapCell = '<span class="tip-na">—</span>';
    let aBest = false;
    let bBest = false;

    if (key && !same) {
      const av = a[key];
      const bv = b[key];
      if (av && bv) {
        // B 相对 A 的百分比差距
        const diff = ((bv - av) / av) * 100;
        const bBetter = higher ? bv > av : bv < av;
        const aBetter = higher ? av > bv : av < bv;
        aBest = aBetter && av !== bv;
        bBest = bBetter && av !== bv;
        if (av === bv) {
          gapCell = '<span class="tip-eq">持平</span>';
        } else {
          const sign = diff > 0 ? "+" : "";
          const cls = bBetter ? "tip-up" : "tip-down";
          gapCell = `<span class="${cls}">B ${sign}${diff.toFixed(0)}%</span>`;
        }
      }
    }

    html += `<tr>
      <td class="row-label">${label}</td>
      <td class="${aBest ? "best" : ""}">${fn(a)}</td>
      <td class="${bBest ? "best" : ""}">${fn(b)}</td>
      <td class="vs-gap-col">${gapCell}</td>
    </tr>`;
  });

  html += "</tbody>";
  table.innerHTML = html;
}

// ---------------------------------------------------------------------------
// 渲染：代际提升摘要（相对 M1 的倍数）
// ---------------------------------------------------------------------------
function renderSummary() {
  const el = document.getElementById("summary");
  const m1 = CHIPS.find((c) => c.name === "M1");
  const latestBase = CHIPS.find((c) => c.name === "M4");
  const topChip = CHIPS.slice().sort((a, b) => b.scMulti - a.scMulti)[0];

  if (!m1 || !latestBase) {
    el.innerHTML = "";
    return;
  }

  const singleGain = (latestBase.scSingle / m1.scSingle).toFixed(2);
  const multiGain = (latestBase.scMulti / m1.scMulti).toFixed(2);
  const gpuGain = (topChip.gpuScore / m1.gpuScore).toFixed(1);

  el.innerHTML = `
    <div class="summary-card">
      <div class="summary-num">${singleGain}×</div>
      <div class="summary-lbl">M4 单核 vs M1</div>
    </div>
    <div class="summary-card">
      <div class="summary-num">${multiGain}×</div>
      <div class="summary-lbl">M4 多核 vs M1</div>
    </div>
    <div class="summary-card">
      <div class="summary-num">${gpuGain}×</div>
      <div class="summary-lbl">${topChip.name} GPU vs M1</div>
    </div>
    <div class="summary-card">
      <div class="summary-num">${CHIPS.length}</div>
      <div class="summary-lbl">款芯片可对比</div>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// 机型与售价弹窗
// ---------------------------------------------------------------------------
function openDevices(chipName) {
  const overlay = document.getElementById("device-modal");
  const title = document.getElementById("device-modal-title");
  const body = document.getElementById("device-modal-body");
  const list = DEVICES[chipName];

  title.textContent = `搭载 ${chipName} 的机型与首发价`;

  if (!list || list.length === 0) {
    body.innerHTML = `<p class="device-empty">暂无该芯片的机型数据。</p>`;
  } else {
    body.innerHTML = list
      .map((d) => {
        const rows = d.configs
          .map(
            (cfg) => `
              <tr>
                <td>${cfg.ram}</td>
                <td>${cfg.ssd}</td>
                <td class="device-price">${PRICE_CURRENCY}${fmt(cfg.price)}</td>
              </tr>`
          )
          .join("");
        return `
          <div class="device-block">
            <h4>${d.model}</h4>
            <table class="device-table">
              <thead>
                <tr><th>内存</th><th>硬盘</th><th>首发价</th></tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>`;
      })
      .join("");
  }

  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDevices() {
  const overlay = document.getElementById("device-modal");
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ---------------------------------------------------------------------------
// 顶层渲染
// ---------------------------------------------------------------------------
function render() {
  renderMetricTabs();
  renderChart();
  renderCards();
  renderVersus();
  renderCompareTable();
  renderSummary();

  // 同步筛选/排序控件状态
  document.getElementById("tier-filter").value = state.tierFilter;
  document.getElementById("sort-by").value = state.sortBy;
  document.getElementById("clear-btn").style.display =
    state.selected.size > 0 ? "inline-flex" : "none";
}

// ---------------------------------------------------------------------------
// 事件绑定
// ---------------------------------------------------------------------------
function init() {
  document.getElementById("tier-filter").onchange = (e) => {
    state.tierFilter = e.target.value;
    render();
  };
  document.getElementById("sort-by").onchange = (e) => {
    state.sortBy = e.target.value;
    render();
  };
  document.getElementById("clear-btn").onclick = () => {
    state.selected.clear();
    render();
  };

  // 弹窗关闭：点遮罩、点关闭按钮、按 Esc
  const overlay = document.getElementById("device-modal");
  overlay.querySelector(".modal-close").onclick = closeDevices;
  overlay.onclick = (e) => {
    if (e.target === overlay) closeDevices();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDevices();
  });

  // 选两款对比：默认 M1 vs 最新款，回退到列表首尾
  populateVersusSelects();
  state.vsA = CHIPS.some((c) => c.name === "M1") ? "M1" : CHIPS[0].name;
  state.vsB = CHIPS.some((c) => c.name === "M4 Max")
    ? "M4 Max"
    : CHIPS[CHIPS.length - 1].name;

  document.getElementById("vs-a").onchange = (e) => {
    state.vsA = e.target.value;
    render();
  };
  document.getElementById("vs-b").onchange = (e) => {
    state.vsB = e.target.value;
    render();
  };
  document.getElementById("vs-swap").onclick = () => {
    [state.vsA, state.vsB] = [state.vsB, state.vsA];
    render();
  };

  render();
}

document.addEventListener("DOMContentLoaded", init);
