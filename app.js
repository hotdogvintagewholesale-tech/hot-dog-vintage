const STORAGE_KEY = "hot-dog-vintage-state-v3";

const demoState = {
  version: 3,
  settings: { endpoint: "", storeName: "Hot Dog Vintage", connected: false },
  transactions: [],
  events: [
    { id: "e1", title: "Mercado de antigüedades de Santiago", date: "2026-07-18", type: "Mercado", location: "Zona histórica · Santiago", budget: 0, notes: "Jueves y sábados · validar admisión de textil", opportunity: "Media", status: "Contactar", source: "https://www.santiagoturismo.com/onde-comprar/de-compras-en-mercadillos" },
    { id: "e2", title: "Mercado dominical de Padrón", date: "2026-07-19", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Alta afluencia y presencia de textil", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e3", title: "Mercado de antigüedades de Santiago", date: "2026-07-23", type: "Mercado", location: "Zona histórica · Santiago", budget: 0, notes: "Edición de jueves · validar admisión", opportunity: "Media", status: "Contactar", source: "https://www.santiagoturismo.com/onde-comprar/de-compras-en-mercadillos" },
    { id: "e4", title: "Mercado dominical de Padrón", date: "2026-07-26", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Textil, calzado y complementos", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e5", title: "Mercado dominical de Padrón", date: "2026-08-02", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Inicio de campaña de festivales", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e6", title: "Festival Noroeste Estrella Galicia", date: "2026-08-05", type: "Festival", location: "A Coruña", budget: 0, notes: "5–8 agosto · pop, rock e indie · contactar organización", opportunity: "Alta", status: "Prospectar", source: "https://festivalnoroesteestrellagalicia.com/" },
    { id: "e7", title: "Castelo Rock", date: "2026-08-06", type: "Festival", location: "Muros · A Coruña", budget: 0, notes: "6–8 agosto · escena rock gallega", opportunity: "Alta", status: "Prospectar", source: "https://www.xunta.gal/es/notas-de-prensa/-/nova/022267/xunta-distribuye-80-000-euros-para-47-contrataciones-bandas-gallegas-festivales" },
    { id: "e8", title: "O Marisquiño", date: "2026-08-06", type: "Festival", location: "Samil · Vigo", budget: 0, notes: "6–9 agosto · cultura urbana y programación musical gratuita", opportunity: "Alta", status: "Prospectar", source: "https://omarisquino.com/" },
    { id: "e9", title: "Atardecer no Gaiás · Dogo", date: "2026-08-06", type: "Festival", location: "Cidade da Cultura · Santiago", budget: 0, notes: "Noise-rock y post-punk · evento gratuito", opportunity: "Media", status: "Analizar formato", source: "https://www.cidadedacultura.gal/gl/evento/atardecer-no-gaias-2026" },
    { id: "e10", title: "Mercado dominical de Padrón", date: "2026-08-09", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Textil, calzado y complementos", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e11", title: "Mercado dominical de Padrón", date: "2026-08-16", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Domingo posterior a festivo", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e12", title: "Mercado dominical de Padrón", date: "2026-08-23", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Textil, calzado y complementos", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e13", title: "The Wild Fest", date: "2026-08-28", type: "Festival", location: "San Miguel de Oia · Vigo", budget: 0, notes: "28–30 agosto · música, naturaleza y economía circular", opportunity: "Alta", status: "Prospectar", source: "https://www.xunta.gal/es/notas-de-prensa/-/nova/022267/xunta-distribuye-80-000-euros-para-47-contrataciones-bandas-gallegas-festivales" },
    { id: "e14", title: "Mercado dominical de Padrón", date: "2026-08-30", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Cierre de agosto", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e15", title: "Arteficial", date: "2026-09-04", type: "Festival", location: "Ribadavia · Ourense", budget: 0, notes: "4–5 septiembre · cultura alternativa en entorno rural", opportunity: "Media", status: "Prospectar", source: "https://xuventude.xunta.gal/es/node/3776" },
    { id: "e16", title: "Son & Mar · Maravillosos años 90", date: "2026-09-05", type: "Festival", location: "Puerto de Vigo", budget: 0, notes: "Pop y rock español de los 90 · acceso gratuito", opportunity: "Alta", status: "Prospectar", source: "https://sonemar.gal/lineup" },
    { id: "e17", title: "Mercado dominical de Padrón", date: "2026-09-06", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Campaña de septiembre", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e18", title: "Son & Mar · Movida Viguesa", date: "2026-09-12", type: "Festival", location: "Puerto de Vigo", budget: 0, notes: "Homenaje al pop-rock vigués", opportunity: "Alta", status: "Prospectar", source: "https://sonemar.gal/lineup" },
    { id: "e19", title: "Mercado dominical de Padrón", date: "2026-09-13", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Textil, calzado y complementos", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e20", title: "Caudal Fest", date: "2026-09-18", type: "Festival", location: "Lugo", budget: 0, notes: "18–19 septiembre · indie, pop y rock", opportunity: "Alta", status: "Prospectar", source: "https://www.caudalfest.es/" },
    { id: "e21", title: "Mercado dominical de Padrón", date: "2026-09-20", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Textil, calzado y complementos", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" },
    { id: "e22", title: "Mercado dominical de Padrón", date: "2026-09-27", type: "Mercado", location: "Padrón · A Coruña", budget: 0, notes: "Cierre de campaña de septiembre", opportunity: "Alta", status: "Solicitar puesto", source: "https://www.padronturismo.gal/es/disfruta/compras-en-padron/mercado-dominical/" }
  ],
  inventory: []
};

let state = loadState();
let miniMonth = new Date(2026, 6, 1);
let installPrompt = null;
let toastTimer = null;

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const euro = value => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
const fullEuro = value => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value);
const monthName = date => new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" }).format(date);
const shortDate = date => new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "short" }).format(new Date(`${date}T12:00:00`));
const decimal = value => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(value);
const uid = prefix => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved?.version === 3 ? saved : structuredClone(demoState);
  } catch {
    return structuredClone(demoState);
  }
}

function saveState(message) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    state.transactions.forEach(item => { if (item.attachment?.startsWith("data:")) item.attachment = ""; });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      message = "Datos guardados; el dispositivo no tenía espacio para el adjunto";
    } catch {
      message = "Cambio aplicado temporalmente; este visor no permite guardar datos";
    }
  }
  renderAll();
  if (message) showToast(message);
  scheduleCloudSync();
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

function todayISO() {
  return "2026-07-16";
}

function monthTotals(year, month) {
  const prefix = `${year}-${String(month + 1).padStart(2, "0")}`;
  return state.transactions.filter(item => item.date.startsWith(prefix)).reduce((acc, item) => {
    acc[item.type] += Number(item.amount);
    return acc;
  }, { income: 0, expense: 0 });
}

function currentTotals() {
  const totals = monthTotals(2026, 6);
  return { ...totals, profit: totals.income - totals.expense };
}

function renderAll() {
  renderKpis();
  renderChart();
  renderMiniCalendar();
  renderUpcoming();
  renderTransactions();
  renderFinanceSummary();
  renderFullCalendar();
  renderAgenda();
  renderInventory();
  renderInventorySummary();
  renderSyncStatus();
}

function renderKpis() {
  const totals = currentTotals();
  const previous = monthTotals(2026, 5);
  const stock = state.inventory.reduce((sum, item) => sum + Number(item.kg), 0);
  const low = state.inventory.filter(item => Number(item.kg) < 10).length;
  const revenueDelta = previous.income ? ((totals.income - previous.income) / previous.income) * 100 : 0;
  const margin = totals.income ? (totals.profit / totals.income) * 100 : 0;

  $("#revenueKpi").textContent = euro(totals.income);
  $("#expenseKpi").textContent = euro(totals.expense);
  $("#profitKpi").textContent = euro(totals.profit);
  $("#stockKpi").textContent = `${decimal(stock)} kg`;
  $("#revenueDelta").textContent = `${Math.abs(revenueDelta).toFixed(1).replace(".", ",")}%`;
  $("#marginBadge").textContent = `${margin.toFixed(1).replace(".", ",")}%`;
  $("#stockLow").textContent = stock === 0 ? "SIN STOCK" : (low ? `${low} BAJO` : "CONTROLADO");
  $("#stockProgress").style.width = `${Math.min(100, (stock / 700) * 100)}%`;

  const sparks = [
    ["#revenueSpark", [0, 0, 0, 0, 0, 0, 0]],
    ["#profitSpark", [0, 0, 0, 0, 0, 0, 0]],
    ["#expenseSpark", [0, 0, 0, 0, 0, 0, 0]]
  ];
  sparks.forEach(([selector, values]) => {
    const points = values.map((value, index) => `${index * 13.5},${36 - value * .55}`).join(" ");
    const area = `0,36 ${points} 81,36`;
    $(selector).innerHTML = `<svg viewBox="0 0 82 38" aria-hidden="true"><polygon class="fill" points="${area}"></polygon><polyline points="${points}"></polyline></svg>`;
  });
}

function renderChart() {
  const labels = ["FEB", "MAR", "ABR", "MAY", "JUN", "JUL"];
  const income = [0, 0, 0, 0, 0, currentTotals().income];
  const expense = [0, 0, 0, 0, 0, currentTotals().expense];
  const hasData = [...income, ...expense].some(value => value > 0);
  const max = Math.max(...income, ...expense, 1000) * 1.08;
  const width = 700;
  const height = 250;
  const left = 42;
  const bottom = 28;
  const top = 8;
  const chartH = height - bottom - top;
  const groupW = (width - left - 12) / labels.length;
  const barW = Math.min(24, groupW * .25);
  const y = value => top + chartH - (value / max) * chartH;
  const ticks = [0, max / 2, max];
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Gráfico de ventas y costes mensuales de febrero a julio">`;
  ticks.forEach(value => {
    const py = y(value);
    svg += `<line class="chart-grid" x1="${left}" y1="${py}" x2="${width - 8}" y2="${py}"></line>`;
    svg += `<text class="chart-label" x="${left - 8}" y="${py + 3}" text-anchor="end">${Math.round(value / 1000)}k</text>`;
  });
  labels.forEach((label, index) => {
    const center = left + groupW * index + groupW / 2;
    const incomeY = y(income[index]);
    const expenseY = y(expense[index]);
    svg += `<rect class="chart-bar-income" x="${center - barW - 2}" y="${incomeY}" width="${barW}" height="${top + chartH - incomeY}" rx="4"><title>${label}: ventas ${euro(income[index])}</title></rect>`;
    svg += `<rect class="chart-bar-expense" x="${center + 2}" y="${expenseY}" width="${barW}" height="${top + chartH - expenseY}" rx="4"><title>${label}: costes ${euro(expense[index])}</title></rect>`;
    svg += `<text class="chart-label" x="${center}" y="${height - 8}" text-anchor="middle">${label}</text>`;
  });
  if (!hasData) svg += `<text class="chart-label" x="${left + (width - left) / 2}" y="${top + chartH / 2}" text-anchor="middle">SIN DATOS FINANCIEROS REGISTRADOS</text>`;
  svg += "</svg>";
  $("#performanceChart").innerHTML = svg;
}

function buildCalendarDays(year, month, className = "calendar-day") {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const previousDays = new Date(year, month, 0).getDate();
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const eventDates = new Set(state.events.map(event => event.date));
  let days = "";
  for (let index = 0; index < 42; index++) {
    let day;
    let actualMonth = month;
    let actualYear = year;
    let muted = false;
    if (index < mondayOffset) {
      day = previousDays - mondayOffset + index + 1;
      actualMonth--;
      if (actualMonth < 0) { actualMonth = 11; actualYear--; }
      muted = true;
    } else if (index >= mondayOffset + daysInMonth) {
      day = index - mondayOffset - daysInMonth + 1;
      actualMonth++;
      if (actualMonth > 11) { actualMonth = 0; actualYear++; }
      muted = true;
    } else {
      day = index - mondayOffset + 1;
    }
    const iso = `${actualYear}-${String(actualMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const classes = [className, muted ? "muted" : "", iso === todayISO() ? "today" : "", eventDates.has(iso) ? "has-event" : ""].filter(Boolean).join(" ");
    const eventLabel = state.events.filter(event => event.date === iso).map(event => event.title).join(", ");
    days += `<div class="${classes}" aria-label="${iso}${eventLabel ? `: ${safe(eventLabel)}` : ""}">${day}</div>`;
  }
  return days;
}

function renderMiniCalendar() {
  const year = miniMonth.getFullYear();
  const month = miniMonth.getMonth();
  $("#miniMonthLabel").textContent = monthName(miniMonth).replace(/^./, char => char.toUpperCase());
  $("#miniCalendar").innerHTML = ["L", "M", "X", "J", "V", "S", "D"].map(day => `<div class="calendar-weekday">${day}</div>`).join("") + buildCalendarDays(year, month);
}

function upcomingEvents(limit = 3) {
  return [...state.events].filter(event => event.date >= todayISO()).sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit);
}

function renderUpcoming() {
  const items = upcomingEvents(3);
  $("#upcomingList").innerHTML = items.length ? items.map(event => {
    const date = new Date(`${event.date}T12:00:00`);
    return `<div class="upcoming-item">
      <div class="date-block"><strong>${date.getDate()}</strong><small>${date.toLocaleDateString("es-ES", { month: "short" }).toUpperCase()}</small></div>
      <div class="event-detail"><strong>${safe(event.title)}</strong><small>${safe(event.location || "Sin ubicación")}</small></div>
      <span class="event-type">${safe(event.type).toUpperCase()}</span>
    </div>`;
  }).join("") : '<div class="empty-state">No hay eventos próximos.</div>';
}

function transactionRow(item) {
  const sign = item.type === "income" ? "+" : "−";
  const icon = item.type === "income" ? "↗" : "↙";
  const attachment = item.attachment
    ? `<a class="attachment-link" href="${item.attachment}" target="_blank" rel="noopener">▣ Ver factura</a>`
    : safe(item.notes || "Registrado");
  return `<div class="activity-row">
    <span class="activity-icon">${icon}</span>
    <div class="activity-main"><strong>${safe(item.concept)}</strong><small>${shortDate(item.date)} · ${safe(item.method || "—")}</small></div>
    <span class="activity-category">${safe(item.category)}</span>
    <span class="activity-meta">${attachment}</span>
    <span class="activity-amount ${item.type}">${sign}${fullEuro(item.amount)}</span>
  </div>`;
}

function renderTransactions() {
  const transactions = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  $("#recentActivity").innerHTML = transactions.length ? transactions.slice(0, 5).map(transactionRow).join("") : '<div class="empty-state">Todavía no hay movimientos registrados.</div>';
  const filter = $("#transactionFilter")?.value || "all";
  const filtered = filter === "all" ? transactions : transactions.filter(item => item.type === filter);
  const header = `<div class="activity-row table-head"><span></span><span>Concepto / fecha</span><span>Categoría</span><span>Detalle</span><span>Importe</span></div>`;
  $("#transactionsTable").innerHTML = filtered.length ? header + filtered.map(transactionRow).join("") : '<div class="empty-state">No hay movimientos en esta selección.</div>';
}

function renderFinanceSummary() {
  const totals = currentTotals();
  const totalTransactions = state.transactions.filter(item => item.date.startsWith("2026-07")).length;
  $("#financeSummary").innerHTML = `
    <article class="kpi-card"><div class="kpi-top"><span>Ingresos de julio</span><span class="trend positive">VENTAS</span></div><strong class="kpi-value">${euro(totals.income)}</strong><span class="kpi-caption">${totalTransactions} movimientos este mes</span></article>
    <article class="kpi-card"><div class="kpi-top"><span>Gastos de julio</span><span class="trend neutral">COSTES</span></div><strong class="kpi-value">${euro(totals.expense)}</strong><span class="kpi-caption">stock y operaciones</span></article>
    <article class="kpi-card"><div class="kpi-top"><span>Resultado neto</span><span class="trend positive">BALANCE</span></div><strong class="kpi-value">${euro(totals.profit)}</strong><span class="kpi-caption">antes de impuestos</span></article>`;
}

function renderFullCalendar() {
  const months = [new Date(2026, 6, 1), new Date(2026, 7, 1), new Date(2026, 8, 1)];
  $("#fullCalendar").innerHTML = months.map(date => `
    <article class="month-card">
      <h3>${monthName(date)}</h3>
      <div class="large-calendar">
        ${["L", "M", "X", "J", "V", "S", "D"].map(day => `<div class="calendar-weekday">${day}</div>`).join("")}
        ${buildCalendarDays(date.getFullYear(), date.getMonth(), "large-day")}
      </div>
    </article>`).join("");
}

function renderAgenda() {
  const events = upcomingEvents(50);
  $("#agendaList").innerHTML = events.length ? events.map(event => {
    const date = new Date(`${event.date}T12:00:00`);
    const source = event.source ? ` · <a class="source-link" href="${safe(event.source)}" target="_blank" rel="noopener">Fuente oficial</a>` : "";
    const priorityClass = event.opportunity === "Alta" ? " priority" : "";
    return `<div class="agenda-item">
      <div class="agenda-date"><strong>${date.getDate()}</strong><small>${date.toLocaleDateString("es-ES", { month: "short", year: "numeric" }).toUpperCase()}</small></div>
      <div class="agenda-title"><strong>${safe(event.title)}</strong><small>${safe(event.type)} · ${safe(event.notes || "Sin notas adicionales")}${source}</small></div>
      <span class="agenda-meta">${safe(event.location || "Sin ubicación")}<small>${safe(event.status || "Pendiente de evaluar")}</small></span>
      <span class="status-badge${priorityClass}">ENCAJE ${safe(event.opportunity || "POR VALORAR").toUpperCase()}</span>
    </div>`;
  }).join("") : '<div class="empty-state">No hay eventos próximos.</div>';
}

function renderInventory() {
  $("#inventoryGrid").innerHTML = state.inventory.length ? state.inventory.map(item => `
    <article class="inventory-card">
      <div class="inventory-card-top"><strong>${safe(item.name)}</strong><span class="status-badge">${safe(item.category).toUpperCase()}</span></div>
      <p>Valor a coste ${fullEuro(Number(item.kg) * Number(item.costPerKg))} · venta estimada ${fullEuro(Number(item.kg) * Number(item.pricePerKg))}</p>
      <div class="inventory-numbers">
        <span>KILOS<b>${decimal(Number(item.kg))} kg</b></span>
        <span>COSTE / KG<b>${fullEuro(item.costPerKg)}</b></span>
        <span>VENTA EST. / KG<b>${fullEuro(item.pricePerKg)}</b></span>
      </div>
    </article>`).join("") : '<div class="empty-state">No hay lotes registrados. Pulsa “Añadir lote” para incorporar el primer stock.</div>';
}

function renderInventorySummary() {
  const kg = state.inventory.reduce((sum, item) => sum + Number(item.kg), 0);
  const costValue = state.inventory.reduce((sum, item) => sum + Number(item.kg) * Number(item.costPerKg), 0);
  const retailValue = state.inventory.reduce((sum, item) => sum + Number(item.kg) * Number(item.pricePerKg), 0);
  $("#inventorySummary").innerHTML = `
    <article class="kpi-card"><div class="kpi-top"><span>Stock disponible</span><span class="trend neutral">PESO</span></div><strong class="kpi-value">${decimal(kg)} kg</strong><span class="kpi-caption">${state.inventory.length} lotes registrados</span></article>
    <article class="kpi-card"><div class="kpi-top"><span>Valor a coste</span><span class="trend neutral">INVERSIÓN</span></div><strong class="kpi-value">${euro(costValue)}</strong><span class="kpi-caption">kilos × coste por kilo</span></article>
    <article class="kpi-card"><div class="kpi-top"><span>Venta estimada</span><span class="trend positive">PREVISIÓN</span></div><strong class="kpi-value">${euro(retailValue)}</strong><span class="kpi-caption">kilos × precio estimado por kilo</span></article>`;
}

function renderSyncStatus() {
  const connected = Boolean(state.settings?.endpoint);
  $$(".sync-status").forEach(element => element.classList.toggle("is-connected", connected));
  $(".sync-status strong").textContent = connected ? "Google Sheets" : "Modo demo";
  $(".sync-status small").textContent = connected ? "Sincronización configurada" : "Datos en este dispositivo";
  $("#dataModeLabel").textContent = connected ? "Sincronización compartida" : "Datos de demostración";
  $("#sheetStatus").textContent = connected ? "Configurado" : "Sin conectar";
  $("#sheetEndpoint").value = state.settings?.endpoint || "";
}

function navigate(view) {
  $$(".view").forEach(section => section.classList.toggle("is-visible", section.id === `view-${view}`));
  $$("[data-view]").forEach(button => button.classList.toggle("is-active", button.dataset.view === view));
  const titles = { inicio: "Panel de dirección", finanzas: "Finanzas", calendario: "Agenda Galicia", inventario: "Inventario" };
  $("#pageTitle").textContent = titles[view] || "Hot Dog Vintage";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDialog(id) {
  const dialog = $(id);
  if (!dialog) return;
  if (dialog === $("#transactionDialog")) dialog.querySelector('[name="date"]').value = todayISO();
  if (dialog === $("#eventDialog")) dialog.querySelector('[name="date"]').value = todayISO();
  if (dialog === $("#invoiceDialog")) dialog.querySelector('[name="date"]').value = todayISO();
  dialog.showModal();
}

function closeDialogs() {
  $$("dialog[open]").forEach(dialog => dialog.close());
}

function formObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function prepareAttachment(file) {
  if (!file) return Promise.resolve("");
  if (file.type === "application/pdf") {
    if (file.size > 1200000) return Promise.resolve("");
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => resolve("");
      reader.readAsDataURL(file);
    });
  }
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const max = 1200;
        const scale = Math.min(1, max / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", .72));
      };
      image.onerror = () => resolve("");
      image.src = reader.result;
    };
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

async function scheduleCloudSync() {
  if (!state.settings?.endpoint) return;
  try {
    const response = await fetch(state.settings.endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "save", data: state })
    });
    if (!response.ok) throw new Error("No se pudo sincronizar");
    const result = await response.json();
    if (!result?.ok) throw new Error(result?.error || "No se pudo sincronizar");
    if (result?.data?.version === 3) {
      const endpoint = state.settings.endpoint;
      state = result.data;
      state.settings.endpoint = endpoint;
    }
    state.settings.connected = true;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderAll();
  } catch {
    state.settings.connected = false;
  }
}

async function pullCloudData() {
  if (!state.settings?.endpoint) return;
  try {
    const response = await fetch(`${state.settings.endpoint}?action=load`);
    if (!response.ok) return;
    const result = await response.json();
    if (result?.data?.version === 3) {
      const endpoint = state.settings.endpoint;
      state = result.data;
      state.settings.endpoint = endpoint;
      state.settings.connected = true;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderAll();
      showToast("Datos compartidos actualizados");
    }
  } catch {
    state.settings.connected = false;
    renderSyncStatus();
  }
}

function bindEvents() {
  $$("[data-view]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.view)));
  $$("[data-go]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.go)));
  $$("[data-close]").forEach(button => button.addEventListener("click", closeDialogs));
  $$("dialog").forEach(dialog => dialog.addEventListener("click", event => {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }));

  ["#newEntryButton", "#mobileAddButton"].forEach(selector => $(selector).addEventListener("click", () => openDialog("#actionDialog")));
  $("#financeEntryButton").addEventListener("click", () => openDialog("#transactionDialog"));
  $("#scanInvoiceButton").addEventListener("click", () => openDialog("#invoiceDialog"));
  $("#newEventButton").addEventListener("click", () => openDialog("#eventDialog"));
  $("#newProductButton").addEventListener("click", () => openDialog("#productDialog"));
  ["#settingsButton", "#profileButton"].forEach(selector => $(selector).addEventListener("click", () => openDialog("#settingsDialog")));

  $$(".action-card").forEach(button => button.addEventListener("click", () => {
    $("#actionDialog").close();
    const targets = { transaction: "#transactionDialog", invoice: "#invoiceDialog", event: "#eventDialog", product: "#productDialog" };
    openDialog(targets[button.dataset.action]);
  }));

  $("#prevMonth").addEventListener("click", () => { miniMonth.setMonth(miniMonth.getMonth() - 1); renderMiniCalendar(); });
  $("#nextMonth").addEventListener("click", () => { miniMonth.setMonth(miniMonth.getMonth() + 1); renderMiniCalendar(); });
  $("#transactionFilter").addEventListener("change", renderTransactions);

  $("#transactionForm").addEventListener("submit", event => {
    event.preventDefault();
    const data = formObject(event.currentTarget);
    state.transactions.push({ id: uid("t"), ...data, amount: Number(data.amount) });
    event.currentTarget.reset();
    event.currentTarget.querySelector('[name="date"]').value = todayISO();
    closeDialogs();
    saveState("Movimiento guardado");
  });

  $("#eventForm").addEventListener("submit", event => {
    event.preventDefault();
    const data = formObject(event.currentTarget);
    state.events.push({ id: uid("e"), ...data, budget: Number(data.budget || 0) });
    event.currentTarget.reset();
    closeDialogs();
    saveState("Evento añadido al calendario");
  });

  $("#productForm").addEventListener("submit", event => {
    event.preventDefault();
    const data = formObject(event.currentTarget);
    state.inventory.push({ id: uid("p"), ...data, kg: Number(data.kg), costPerKg: Number(data.costPerKg), pricePerKg: Number(data.pricePerKg) });
    event.currentTarget.reset();
    closeDialogs();
    saveState("Lote añadido al stock");
  });

  $("#invoiceFile").addEventListener("change", event => {
    const file = event.target.files[0];
    const preview = $("#filePreview");
    if (!file) { preview.hidden = true; return; }
    preview.hidden = false;
    preview.textContent = `✓ ${file.name} · ${(file.size / 1024).toFixed(0)} KB`;
  });

  $("#invoiceForm").addEventListener("submit", async event => {
    event.preventDefault();
    const submitButton = event.currentTarget.querySelector('[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Guardando…";
    const data = formObject(event.currentTarget);
    const file = $("#invoiceFile").files[0];
    const attachment = await prepareAttachment(file);
    state.transactions.push({
      id: uid("t"), type: "expense", concept: `Factura · ${data.vendor}`, amount: Number(data.amount),
      date: data.date, category: data.category, method: "Factura", notes: file ? `Adjunto: ${file.name}` : "Factura sin adjunto",
      attachment
    });
    event.currentTarget.reset();
    submitButton.disabled = false;
    submitButton.textContent = "Guardar factura";
    $("#filePreview").hidden = true;
    closeDialogs();
    saveState(attachment ? "Factura guardada y vinculada al gasto" : "Gasto guardado; el adjunto era demasiado grande");
  });

  $("#settingsForm").addEventListener("submit", event => {
    event.preventDefault();
    const endpoint = $("#sheetEndpoint").value.trim();
    state.settings.endpoint = endpoint;
    state.settings.connected = Boolean(endpoint);
    closeDialogs();
    saveState(endpoint ? "Sincronización configurada" : "Modo local activado");
    if (endpoint) pullCloudData();
  });

  $("#exportButton").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `hot-dog-vintage-copia-${todayISO()}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast("Copia exportada");
  });

  $("#importFile").addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (imported.version !== 3) throw new Error();
        state = imported;
        closeDialogs();
        saveState("Copia importada correctamente");
      } catch {
        showToast("La copia no es válida");
      }
    };
    reader.readAsText(file);
  });

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    $("#installButton").hidden = false;
  });

  $("#installButton").addEventListener("click", async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      $("#installButton").hidden = true;
    } else {
      showToast("En iPhone: Compartir → Añadir a pantalla de inicio");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  renderAll();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js");
  if (state.settings?.endpoint) pullCloudData();
});

/**
 * Hot Dog Vintage · Google Apps Script
 *
 * 1. Crea una hoja de cálculo vacía en Google Sheets.
 * 2. Abre Extensiones → Apps Script y pega este archivo.
 * 3. Ejecuta setup() una vez y concede permisos.
 * 4. Pulsa Implementar → Nueva implementación → Aplicación web.
 * 5. Ejecutar como: tú. Acceso: cualquier usuario con el enlace.
 * 6. Copia la URL /exec en Configuración → Google Sheets del dashboard.
 */

const SHEET_NAMES = {
  transactions: "Movimientos",
  events: "Eventos",
  inventory: "Inventario",
  state: "_Estado"
};

function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  Object.values(SHEET_NAMES).forEach(name => {
    if (!book.getSheetByName(name)) book.insertSheet(name);
  });
  book.getSheetByName(SHEET_NAMES.state).hideSheet();
  writeState_({
    version: 3,
    settings: { endpoint: "", storeName: "Hot Dog Vintage", connected: true },
    transactions: [],
    events: [],
    inventory: []
  });
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "load";
  if (action !== "load") return json_({ ok: false, error: "Acción no válida" });
  return json_({ ok: true, data: readState_() });
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    if (payload.action !== "save" || !payload.data) throw new Error("Petición no válida");
    const lock = LockService.getDocumentLock();
    lock.waitLock(10000);
    try {
      payload.data.settings = payload.data.settings || {};
      payload.data.settings.connected = true;
      payload.data = saveAttachments_(payload.data);
      writeState_(payload.data);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true, updatedAt: new Date().toISOString(), data: payload.data });
  } catch (error) {
    return json_({ ok: false, error: String(error.message || error) });
  }
}

function writeState_(state) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  writeTable_(book.getSheetByName(SHEET_NAMES.transactions), [
    ["id", "tipo", "concepto", "importe", "fecha", "categoría", "método", "notas"],
    ...(state.transactions || []).map(item => [item.id, item.type, item.concept, item.amount, item.date, item.category, item.method, item.notes])
  ]);
  writeTable_(book.getSheetByName(SHEET_NAMES.events), [
    ["id", "evento", "fecha", "tipo", "lugar", "presupuesto", "notas"],
    ...(state.events || []).map(item => [item.id, item.title, item.date, item.type, item.location, item.budget, item.notes])
  ]);
  writeTable_(book.getSheetByName(SHEET_NAMES.inventory), [
    ["id", "lote", "categoría", "kilos", "coste por kilo", "venta estimada por kilo"],
    ...(state.inventory || []).map(item => [item.id, item.name, item.category, item.kg, item.costPerKg, item.pricePerKg])
  ]);
  const stateSheet = book.getSheetByName(SHEET_NAMES.state);
  stateSheet.clearContents();
  stateSheet.getRange("A1").setValue(JSON.stringify(state));
}

function readState_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAMES.state);
  const raw = sheet && sheet.getRange("A1").getValue();
  if (!raw) return { version: 3, settings: {}, transactions: [], events: [], inventory: [] };
  return JSON.parse(raw);
}

function saveAttachments_(state) {
  const folderName = "Hot Dog Vintage · Facturas";
  const folders = DriveApp.getFoldersByName(folderName);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);
  (state.transactions || []).forEach(item => {
    if (!item.attachment || !String(item.attachment).startsWith("data:")) return;
    const match = String(item.attachment).match(/^data:([^;]+);base64,(.+)$/);
    if (!match) return;
    const mime = match[1];
    const extension = mime === "application/pdf" ? "pdf" : "jpg";
    const bytes = Utilities.base64Decode(match[2]);
    const name = `${item.date || "sin-fecha"}-${String(item.concept || "factura").replace(/[^a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ -]/g, "").slice(0, 45)}.${extension}`;
    const file = folder.createFile(Utilities.newBlob(bytes, mime, name));
    item.attachment = file.getUrl();
  });
  return state;
}

function writeTable_(sheet, values) {
  sheet.clearContents();
  if (!values.length) return;
  sheet.getRange(1, 1, values.length, values[0].length).setValues(values);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, values[0].length).setFontWeight("bold").setBackground("#0a0a0a").setFontColor("#ffffff");
  sheet.autoResizeColumns(1, values[0].length);
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#1d1d1b">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="Hot Dog Vintage">
  <meta name="description" content="Centro de control compartido para una tienda vintage.">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="apple-touch-icon" href="icons/icon-192.png">
  <link rel="icon" href="icons/icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css">
  <title>Hot Dog Vintage</title>
</head>
<body>
  <div class="app-shell">
    <aside class="sidebar" aria-label="Navegación principal">
      <a class="brand" href="#inicio" aria-label="Hot Dog Vintage, inicio">
        <span class="brand-mark">HD</span>
        <span><strong>HOT DOG VINTAGE</strong><small>RETAIL OPERATIONS</small></span>
      </a>

      <nav class="side-nav">
        <button class="nav-item is-active" data-view="inicio">
          <span aria-hidden="true">⌂</span><span>Inicio</span>
        </button>
        <button class="nav-item" data-view="finanzas">
          <span aria-hidden="true">↗</span><span>Finanzas</span>
        </button>
        <button class="nav-item" data-view="calendario">
          <span aria-hidden="true">□</span><span>Calendario</span>
        </button>
        <button class="nav-item" data-view="inventario">
          <span aria-hidden="true">◇</span><span>Inventario</span>
        </button>
      </nav>

      <div class="side-footer">
        <button class="nav-item" id="settingsButton">
          <span aria-hidden="true">⚙</span><span>Configuración</span>
        </button>
        <div class="sync-status">
          <span class="status-dot"></span>
          <span><strong>Modo demo</strong><small>Datos en este dispositivo</small></span>
        </div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <div>
          <p class="eyebrow">HOT DOG VINTAGE · DIRECCIÓN</p>
          <h1 id="pageTitle">Panel de dirección</h1>
        </div>
        <div class="top-actions">
          <button class="icon-button" id="installButton" aria-label="Instalar como app" hidden>↓</button>
          <button class="button button-primary" id="newEntryButton"><span>＋</span> Añadir</button>
          <button class="avatar" id="profileButton" aria-label="Abrir configuración">RM</button>
        </div>
      </header>

      <section class="view is-visible" id="view-inicio">
        <div class="hero">
          <div>
            <p class="hero-kicker">INFORME DE GESTIÓN · 16 JUL 2026</p>
            <h2>Resumen ejecutivo</h2>
            <p>Situación comercial, financiera y operativa consolidada.</p>
          </div>
          <div class="hero-meta">
            <span class="live-pill"><i></i> DATOS DE DEMOSTRACIÓN</span>
            <span id="dataModeLabel">Datos de demostración</span>
          </div>
        </div>

        <section class="kpi-grid" aria-label="Indicadores principales">
          <article class="kpi-card">
            <div class="kpi-top"><span>Facturación neta</span><span class="trend positive">Δ <b id="revenueDelta">0,0%</b></span></div>
            <strong class="kpi-value" id="revenueKpi">—</strong>
            <span class="kpi-caption" id="revenueCaption">julio · variación mensual</span>
            <div class="sparkline" id="revenueSpark" aria-hidden="true"></div>
          </article>
          <article class="kpi-card">
            <div class="kpi-top"><span>Resultado operativo</span><span class="trend positive" id="marginBadge">31,2%</span></div>
            <strong class="kpi-value" id="profitKpi">—</strong>
            <span class="kpi-caption">antes de impuestos</span>
            <div class="sparkline" id="profitSpark" aria-hidden="true"></div>
          </article>
          <article class="kpi-card">
            <div class="kpi-top"><span>Coste operativo</span><span class="trend neutral">CONTROL</span></div>
            <strong class="kpi-value" id="expenseKpi">—</strong>
            <span class="kpi-caption" id="expenseCaption">compras, estructura y actividad</span>
            <div class="sparkline" id="expenseSpark" aria-hidden="true"></div>
          </article>
          <article class="kpi-card">
            <div class="kpi-top"><span>Stock disponible</span><span class="trend neutral" id="stockLow">—</span></div>
            <strong class="kpi-value" id="stockKpi">—</strong>
            <span class="kpi-caption">kilogramos comercializables</span>
            <div class="stock-progress"><span id="stockProgress"></span></div>
          </article>
        </section>

        <div class="dashboard-grid">
          <section class="panel chart-panel">
            <div class="section-heading">
              <div><p class="eyebrow">EVOLUCIÓN COMERCIAL</p><h3>Ingresos y costes operativos</h3></div>
              <div class="legend" aria-label="Leyenda">
                <span><i class="legend-income"></i> Ventas</span>
                <span><i class="legend-expense"></i> Costes</span>
              </div>
            </div>
            <div class="chart-wrap" id="performanceChart"></div>
          </section>

          <section class="panel calendar-panel">
            <div class="section-heading">
              <div><p class="eyebrow">RADAR COMERCIAL · GALICIA</p><h3>Mercados y festivales</h3></div>
              <button class="text-button" data-go="calendario">Ver calendario →</button>
            </div>
            <div class="month-switch">
              <button id="prevMonth" aria-label="Mes anterior">‹</button>
              <strong id="miniMonthLabel">Julio 2026</strong>
              <button id="nextMonth" aria-label="Mes siguiente">›</button>
            </div>
            <div class="mini-calendar" id="miniCalendar"></div>
            <div class="upcoming-list" id="upcomingList"></div>
          </section>
        </div>

        <section class="panel activity-panel">
          <div class="section-heading">
            <div><p class="eyebrow">REGISTRO OPERATIVO</p><h3>Últimos movimientos</h3></div>
            <button class="text-button" data-go="finanzas">Ver todos →</button>
          </div>
          <div class="activity-table" id="recentActivity"></div>
        </section>
      </section>

      <section class="view" id="view-finanzas">
        <div class="page-intro">
          <div><p class="eyebrow">CONTROL FINANCIERO</p><h2>Finanzas</h2><p>Registro de ventas, compras y gastos operativos.</p></div>
          <div class="button-row">
            <button class="button" id="scanInvoiceButton">▣ Escanear factura</button>
            <button class="button button-primary" id="financeEntryButton">＋ Nuevo movimiento</button>
          </div>
        </div>
        <div class="kpi-grid kpi-grid-3" id="financeSummary"></div>
        <section class="panel">
          <div class="section-heading">
            <div><p class="eyebrow">LIBRO DE MOVIMIENTOS</p><h3>Ingresos y gastos</h3></div>
            <select id="transactionFilter" class="select" aria-label="Filtrar movimientos">
              <option value="all">Todos</option>
              <option value="income">Ingresos</option>
              <option value="expense">Gastos</option>
            </select>
          </div>
          <div class="activity-table finance-table" id="transactionsTable"></div>
        </section>
      </section>

      <section class="view" id="view-calendario">
        <div class="page-intro">
          <div><p class="eyebrow">INTELIGENCIA COMERCIAL · GALICIA</p><h2>Agenda comercial</h2><p>Mercados recurrentes y festivales de rock, pop y cultura urbana.</p></div>
          <button class="button button-primary" id="newEventButton">＋ Añadir evento</button>
        </div>
        <div class="two-month-grid" id="fullCalendar"></div>
        <section class="panel">
          <div class="section-heading"><div><p class="eyebrow">PRÓXIMAS FECHAS</p><h3>Agenda</h3></div></div>
          <div class="agenda-list" id="agendaList"></div>
        </section>
      </section>

      <section class="view" id="view-inventario">
        <div class="page-intro">
          <div><p class="eyebrow">OPERACIONES</p><h2>Stock por lotes</h2><p>Control de kilos, coste de adquisición y valor estimado de venta.</p></div>
          <button class="button button-primary" id="newProductButton">＋ Añadir lote</button>
        </div>
        <div class="kpi-grid kpi-grid-3" id="inventorySummary"></div>
        <section class="panel channel-panel">
          <div class="section-heading">
            <div><p class="eyebrow">VENTA MULTICANAL</p><h3>Estado de integraciones</h3></div>
          </div>
          <div class="channel-grid">
            <div class="channel-row">
              <div class="channel-logo">VI</div>
              <div><strong>Vinted Pro</strong><small>Catálogo, stock, pedidos y ventas</small></div>
              <span class="status-badge priority">ACCESO POR APROBACIÓN</span>
            </div>
            <div class="channel-row">
              <div class="channel-logo">WA</div>
              <div><strong>Wallapop</strong><small>Seguimiento interno y actualización manual</small></div>
              <span class="status-badge">SIN API PÚBLICA</span>
            </div>
            <div class="channel-row">
              <div class="channel-logo">HD</div>
              <div><strong>Venta directa</strong><small>Mercados, festivales y canal propio</small></div>
              <span class="status-badge">ACTIVO</span>
            </div>
          </div>
        </section>
        <section class="panel">
          <div class="section-heading"><div><p class="eyebrow">LOTES DE COMPRA</p><h3>Stock actual</h3></div></div>
          <div class="inventory-grid" id="inventoryGrid"></div>
        </section>
      </section>
    </main>

    <nav class="mobile-nav" aria-label="Navegación móvil">
      <button class="mobile-nav-item is-active" data-view="inicio"><span>⌂</span><small>Inicio</small></button>
      <button class="mobile-nav-item" data-view="finanzas"><span>↗</span><small>Finanzas</small></button>
      <button class="mobile-add" id="mobileAddButton" aria-label="Añadir">＋</button>
      <button class="mobile-nav-item" data-view="calendario"><span>□</span><small>Agenda</small></button>
      <button class="mobile-nav-item" data-view="inventario"><span>◇</span><small>Stock</small></button>
    </nav>
  </div>

  <dialog id="actionDialog" class="dialog">
    <div class="dialog-header"><div><p class="eyebrow">ACCIÓN RÁPIDA</p><h2>¿Qué quieres añadir?</h2></div><button class="close-button" data-close aria-label="Cerrar">×</button></div>
    <div class="action-grid">
      <button class="action-card" data-action="transaction"><span>↗</span><strong>Movimiento</strong><small>Venta, compra o gasto</small></button>
      <button class="action-card" data-action="invoice"><span>▣</span><strong>Factura</strong><small>Fotografiar o adjuntar</small></button>
      <button class="action-card" data-action="event"><span>□</span><strong>Evento</strong><small>Feria, festival o tarea</small></button>
      <button class="action-card" data-action="product"><span>◇</span><strong>Lote de stock</strong><small>Registrar compra por kilos</small></button>
    </div>
  </dialog>

  <dialog id="transactionDialog" class="dialog">
    <form id="transactionForm">
      <div class="dialog-header"><div><p class="eyebrow">FINANZAS</p><h2>Nuevo movimiento</h2></div><button type="button" class="close-button" data-close aria-label="Cerrar">×</button></div>
      <div class="segmented">
        <label><input type="radio" name="type" value="income" checked><span>Ingreso</span></label>
        <label><input type="radio" name="type" value="expense"><span>Gasto</span></label>
      </div>
      <div class="form-grid">
        <label class="field field-wide">Concepto<input name="concept" required placeholder="Ej. Venta chaqueta Levi's"></label>
        <label class="field">Importe (€)<input name="amount" required inputmode="decimal" type="number" min="0.01" step="0.01" placeholder="0,00"></label>
        <label class="field">Fecha<input name="date" required type="date"></label>
        <label class="field">Categoría<select name="category"><option>Ventas</option><option>Stock</option><option>Ferias</option><option>Transporte</option><option>Marketing</option><option>Operaciones</option><option>Otros</option></select></label>
        <label class="field">Método<select name="method"><option>Tarjeta</option><option>Efectivo</option><option>Transferencia</option><option>Bizum</option></select></label>
        <label class="field field-wide">Notas<textarea name="notes" rows="2" placeholder="Opcional"></textarea></label>
      </div>
      <div class="dialog-actions"><button type="button" class="button" data-close>Cancelar</button><button class="button button-primary" type="submit">Guardar movimiento</button></div>
    </form>
  </dialog>

  <dialog id="eventDialog" class="dialog">
    <form id="eventForm">
      <div class="dialog-header"><div><p class="eyebrow">CALENDARIO</p><h2>Nuevo evento</h2></div><button type="button" class="close-button" data-close aria-label="Cerrar">×</button></div>
      <div class="form-grid">
        <label class="field field-wide">Nombre<input name="title" required placeholder="Ej. Mercado vintage de Galicia"></label>
        <label class="field">Fecha<input name="date" required type="date"></label>
        <label class="field">Tipo<select name="type"><option>Mercado</option><option>Festival</option><option>Feria</option><option>Pop-up</option><option>Campaña</option><option>Tarea</option><option>Entrega</option></select></label>
        <label class="field">Lugar<input name="location" placeholder="Ciudad o recinto"></label>
        <label class="field">Presupuesto (€)<input name="budget" inputmode="decimal" type="number" min="0" step="0.01" placeholder="0,00"></label>
        <label class="field field-wide">Notas<textarea name="notes" rows="2" placeholder="Montaje, contacto, horario…"></textarea></label>
      </div>
      <div class="dialog-actions"><button type="button" class="button" data-close>Cancelar</button><button class="button button-primary" type="submit">Añadir al calendario</button></div>
    </form>
  </dialog>

  <dialog id="invoiceDialog" class="dialog">
    <form id="invoiceForm">
      <div class="dialog-header"><div><p class="eyebrow">CAPTURA DE DOCUMENTOS</p><h2>Registrar factura</h2></div><button type="button" class="close-button" data-close aria-label="Cerrar">×</button></div>
      <label class="upload-zone" id="uploadZone">
        <input id="invoiceFile" name="file" type="file" accept="image/*,application/pdf" capture="environment">
        <span class="upload-icon">▣</span>
        <strong>Haz una foto o adjunta la factura</strong>
        <small>JPG, PNG o PDF · La imagen queda vinculada al movimiento</small>
      </label>
      <div class="file-preview" id="filePreview" hidden></div>
      <p class="notice"><strong>Versión inicial:</strong> revisa los campos antes de guardar. La lectura automática con IA se activará al conectar la función segura de producción.</p>
      <div class="form-grid">
        <label class="field field-wide">Proveedor<input name="vendor" required placeholder="Nombre del proveedor"></label>
        <label class="field">Total (€)<input name="amount" required inputmode="decimal" type="number" min="0.01" step="0.01"></label>
        <label class="field">Fecha<input name="date" required type="date"></label>
        <label class="field field-wide">Categoría<select name="category"><option>Stock</option><option>Ferias</option><option>Transporte</option><option>Marketing</option><option>Operaciones</option><option>Otros</option></select></label>
      </div>
      <div class="dialog-actions"><button type="button" class="button" data-close>Cancelar</button><button class="button button-primary" type="submit">Guardar factura</button></div>
    </form>
  </dialog>

  <dialog id="productDialog" class="dialog">
    <form id="productForm">
      <div class="dialog-header"><div><p class="eyebrow">STOCK</p><h2>Nuevo lote</h2></div><button type="button" class="close-button" data-close aria-label="Cerrar">×</button></div>
      <div class="form-grid">
        <label class="field field-wide">Referencia del lote<input name="name" required placeholder="Ej. Lote julio · proveedor 01"></label>
        <label class="field">Categoría<select name="category"><option>Vintage</option><option>Sport</option><option>Grado A</option></select></label>
        <label class="field">Cantidad (kg)<input name="kg" required type="number" min="0.01" step="0.01" placeholder="0,00"></label>
        <label class="field">Coste por kg (€)<input name="costPerKg" required type="number" min="0" step="0.01" placeholder="0,00"></label>
        <label class="field">Venta estimada por kg (€)<input name="pricePerKg" required type="number" min="0" step="0.01" placeholder="0,00"></label>
      </div>
      <div class="dialog-actions"><button type="button" class="button" data-close>Cancelar</button><button class="button button-primary" type="submit">Añadir al stock</button></div>
    </form>
  </dialog>

  <dialog id="settingsDialog" class="dialog">
    <form id="settingsForm">
      <div class="dialog-header"><div><p class="eyebrow">CONFIGURACIÓN</p><h2>Datos y sincronización</h2></div><button type="button" class="close-button" data-close aria-label="Cerrar">×</button></div>
      <div class="settings-block">
        <div><strong>Google Sheets</strong><p>Conecta el endpoint seguro para que ambos socios veáis y editéis los mismos datos.</p></div>
        <span class="status-badge" id="sheetStatus">Sin conectar</span>
      </div>
      <label class="field">URL de sincronización<input id="sheetEndpoint" name="endpoint" type="url" placeholder="https://script.google.com/macros/s/…/exec"></label>
      <p class="field-help">La URL se genera al publicar el complemento de Google Apps Script incluido con esta entrega.</p>
      <div class="settings-actions">
        <button class="button" type="button" id="exportButton">Exportar copia</button>
        <label class="button file-button">Importar copia<input id="importFile" type="file" accept="application/json"></label>
      </div>
      <div class="dialog-actions"><button type="button" class="button" data-close>Cancelar</button><button class="button button-primary" type="submit">Guardar configuración</button></div>
    </form>
  </dialog>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="app.js"></script>
</body>
</html>

{
  "name": "Hot Dog Vintage — Centro de control",
  "short_name": "Hot Dog",
  "description": "Dashboard compartido para la gestión de una tienda vintage.",
  "lang": "es",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#0a0a0a",
  "icons": [
    {
      "src": "icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}

# Hot Dog Vintage

Dashboard móvil y de escritorio para gestionar una tienda vintage entre dos socios.

## Qué incluye

- Indicadores de facturación, gastos, beneficio y stock.
- Gráfica mensual de ventas y costes.
- Calendario del mes actual y siguiente.
- Registro manual de ingresos, gastos, facturas, eventos y lotes de stock.
- Inventario por kilos, con categoría, coste por kilo y venta estimada por kilo.
- Captura de factura desde la cámara del móvil, comprimida y vinculada al movimiento.
- Copias de seguridad en JSON.
- Modo PWA instalable en la pantalla de inicio del iPhone.
- Conector para sincronizar los datos con Google Sheets.
- Panel de control multicanal para Vinted Pro, Wallapop y venta directa.

Los datos iniciales son demostrativos. Mientras no se conecte Google Sheets, los cambios se guardan únicamente en el navegador del dispositivo.

## Probar en local

Desde esta carpeta:

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080`.

## Conectar Google Sheets

1. Crea una hoja nueva en Google Sheets.
2. Abre **Extensiones → Apps Script**.
3. Copia el contenido de `google-apps-script.gs`.
4. Ejecuta `setup()` una vez y concede los permisos.
5. Abre **Implementar → Nueva implementación → Aplicación web**.
6. Elige **Ejecutar como: tú** y el acceso adecuado para vosotros.
7. Copia la URL terminada en `/exec`.
8. En Hot Dog Vintage abre **Configuración**, pega esa URL y guarda.

El conector crea automáticamente en Drive la carpeta **Hot Dog Vintage · Facturas**. Compártela con tu socio para que ambos podáis abrir los justificantes desde el dashboard.

## Publicar e instalar en iPhone

Publica la carpeta completa en GitHub Pages, Netlify, Vercel o cualquier alojamiento HTTPS. Después, en Safari:

1. Abre la URL publicada.
2. Pulsa **Compartir**.
3. Elige **Añadir a pantalla de inicio**.
4. Confirma **Añadir**.

La aplicación aparecerá como un icono y se abrirá sin la interfaz habitual del navegador.

## Vinted y Wallapop

Vinted dispone de una API oficial para Vinted Pro Integrations, pero el acceso está limitado a empresas admitidas en su lista autorizada. Si Hot Dog Vintage obtiene acceso, el dashboard podrá sincronizar catálogo, stock, pedidos, ventas y etiquetas de envío.

Wallapop no ofrece actualmente una API pública equivalente para vendedores. El dashboard puede registrar enlaces, referencias, precios y estados de los anuncios, pero la publicación y los cambios deben hacerse manualmente en Wallapop. No se recomienda automatizarla mediante métodos no oficiales.

## Paso de producción recomendado

Para uso real conviene añadir autenticación para los dos socios y mover la lectura automática de facturas a una función segura en servidor. Nunca se debe poner una clave de API directamente en el navegador.

:root {
  --ink: #0a0a0a;
  --ink-soft: #656565;
  --paper: #f4f4f4;
  --surface: #ffffff;
  --line: #d9d9d9;
  --olive: #8a8a8a;
  --olive-dark: #1b1b1b;
  --sand: #bdbdbd;
  --rust: #c5161d;
  --green: #1d1d1d;
  --shadow: 0 6px 24px rgba(0, 0, 0, .04);
  --radius: 12px;
  --font-sans: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-serif: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* { box-sizing: border-box; }
html { background: var(--surface); color: var(--ink); scroll-behavior: smooth; }
body { margin: 0; min-width: 320px; font-family: var(--font-sans); background: var(--surface); }
button, input, select, textarea { font: inherit; }
button { color: inherit; }
button, a, label { -webkit-tap-highlight-color: transparent; }
button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
  outline: 3px solid rgba(96, 102, 67, .28);
  outline-offset: 2px;
}

.app-shell { min-height: 100vh; }
.sidebar {
  position: fixed; inset: 0 auto 0 0; z-index: 20; width: 236px;
  display: flex; flex-direction: column; padding: 26px 18px;
  color: #fff; background: #080808;
}
.brand { display: flex; align-items: center; gap: 12px; padding: 0 8px 28px; color: inherit; text-decoration: none; }
.brand-mark {
  display: grid; place-items: center; width: 38px; height: 38px; border: 1px solid rgba(255,255,255,.34);
  border-radius: 8px; font-family: var(--font-sans); font-size: 12px; font-style: normal; font-weight: 700; letter-spacing: -.04em;
}
.brand strong, .brand small { display: block; letter-spacing: .13em; }
.brand strong { font-size: 11px; }
.brand small { margin-top: 5px; color: #8c8c8c; font-size: 7px; }
.side-nav { display: grid; gap: 6px; }
.nav-item {
  display: flex; align-items: center; gap: 13px; width: 100%; padding: 12px 14px;
  border: 0; border-radius: 10px; color: #aaa99f; background: transparent; cursor: pointer; text-align: left;
}
.nav-item > span:first-child { width: 18px; font-size: 18px; text-align: center; }
.nav-item:hover { color: #fff; background: rgba(255,255,255,.08); }
.nav-item.is-active { color: #050505; background: #fff; }
.side-footer { margin-top: auto; display: grid; gap: 14px; }
.sync-status {
  display: flex; align-items: center; gap: 10px; padding: 14px; border-top: 1px solid rgba(255,255,255,.11);
  color: #d5d4cc;
}
.sync-status span:last-child { display: grid; gap: 3px; }
.sync-status strong { font-size: 11px; font-weight: 500; }
.sync-status small { color: #8e8e87; font-size: 9px; }
.status-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--rust); box-shadow: 0 0 0 4px rgba(197,22,29,.14); }
.sync-status.is-connected .status-dot { background: #fff; }

.main { margin-left: 236px; min-height: 100vh; padding: 0 34px 56px; }
.topbar {
  display: flex; align-items: center; justify-content: space-between; min-height: 104px;
  border-bottom: 1px solid var(--line);
}
.eyebrow { margin: 0 0 7px; color: var(--ink-soft); font-size: 10px; font-weight: 700; letter-spacing: .18em; }
.topbar h1 { margin: 0; font-family: var(--font-serif); font-size: clamp(24px, 3vw, 31px); font-weight: 500; letter-spacing: -.035em; }
.top-actions, .button-row { display: flex; align-items: center; gap: 10px; }
.button, .icon-button, .avatar, .close-button, .text-button, .month-switch button {
  border: 0; cursor: pointer;
}
.button {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 42px;
  padding: 0 16px; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); font-size: 13px;
}
.button:hover { border-color: #b6b09f; }
.button-primary { color: #fff; border-color: var(--ink); background: var(--ink); }
.button-primary:hover { background: #31342e; }
.icon-button, .avatar {
  display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--surface);
}
.avatar { color: #fff; background: var(--ink); font-size: 11px; letter-spacing: .05em; }

.view { display: none; padding-top: 28px; animation: reveal .22s ease; }
.view.is-visible { display: block; }
@keyframes reveal { from { opacity: 0; transform: translateY(4px); } }
.hero {
  display: flex; justify-content: space-between; gap: 24px; padding: 9px 2px 27px; border-bottom: 1px solid var(--line); margin-bottom: 20px;
}
.hero-kicker { margin: 0 0 9px; color: var(--rust); font-size: 9px; font-weight: 700; letter-spacing: .17em; }
.hero h2, .page-intro h2 { margin: 0; font-family: var(--font-serif); font-size: clamp(28px, 4vw, 43px); font-weight: 500; letter-spacing: -.045em; }
.hero p:last-child, .page-intro p:last-child { margin: 9px 0 0; color: var(--ink-soft); font-size: 13px; }
.hero-meta { display: flex; flex-direction: column; align-items: flex-end; justify-content: flex-end; gap: 8px; color: var(--ink-soft); font-size: 10px; }
.live-pill { display: inline-flex; align-items: center; gap: 6px; letter-spacing: .1em; }
.live-pill i { width: 7px; height: 7px; border-radius: 50%; background: var(--rust); box-shadow: 0 0 0 4px rgba(197,22,29,.10); }

.kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-bottom: 18px; }
.kpi-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.kpi-card, .panel { border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow); }
.kpi-card { position: relative; min-height: 150px; padding: 20px; overflow: hidden; }
.kpi-card::before { content: ""; position: absolute; inset: 0 0 auto; height: 3px; background: var(--ink); }
.kpi-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: var(--ink-soft); font-size: 11px; }
.trend { padding: 4px 6px; border-radius: 6px; font-size: 8px; font-weight: 700; letter-spacing: .07em; }
.trend.positive { color: var(--ink); background: #ededed; }
.trend.neutral { color: var(--ink-soft); background: #f0f0f0; }
.kpi-value { display: block; margin-top: 22px; font-family: var(--font-serif); font-size: clamp(26px, 3vw, 34px); font-weight: 500; letter-spacing: -.045em; }
.kpi-caption { display: block; margin-top: 3px; color: var(--ink-soft); font-size: 10px; }
.sparkline { position: absolute; inset: auto 12px 4px auto; width: 82px; height: 37px; opacity: .8; }
.sparkline svg { width: 100%; height: 100%; overflow: visible; }
.sparkline path { fill: none; stroke: #2b2b2b; stroke-width: 2; }
.sparkline .fill { fill: rgba(0,0,0,.05); stroke: none; }
.stock-progress { position: absolute; inset: auto 20px 16px 20px; height: 4px; border-radius: 4px; background: var(--line); overflow: hidden; }
.stock-progress span { display: block; width: 72%; height: 100%; background: var(--ink); }

.dashboard-grid { display: grid; grid-template-columns: minmax(0, 1.65fr) minmax(310px, .85fr); gap: 18px; }
.panel { padding: 22px; }
.section-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; margin-bottom: 18px; }
.section-heading h3 { margin: 0; font-family: var(--font-serif); font-size: 19px; font-weight: 500; letter-spacing: -.025em; }
.legend { display: flex; gap: 14px; color: var(--ink-soft); font-size: 10px; }
.legend span { display: flex; align-items: center; gap: 5px; }
.legend i { width: 8px; height: 8px; border-radius: 2px; }
.legend-income { background: #111; }
.legend-expense { background: #b8b8b8; }
.text-button { padding: 4px 0; color: var(--ink); background: transparent; font-size: 10px; font-weight: 700; letter-spacing: .03em; }
.chart-wrap { min-height: 240px; }
.chart-wrap svg { display: block; width: 100%; height: auto; overflow: visible; }
.chart-label { fill: var(--ink-soft); font-size: 9px; font-family: var(--font-sans); }
.chart-grid { stroke: var(--line); stroke-width: 1; }
.chart-bar-income { fill: #111; }
.chart-bar-expense { fill: #b8b8b8; }

.month-switch { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
.month-switch button { width: 28px; height: 28px; border-radius: 8px; background: transparent; font-size: 20px; }
.month-switch button:hover { background: var(--paper); }
.month-switch strong { font-family: var(--font-serif); font-size: 13px; font-weight: 600; }
.mini-calendar { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; }
.calendar-weekday { padding: 3px 0 6px; color: var(--ink-soft); font-size: 8px; font-weight: 700; }
.calendar-day {
  position: relative; display: grid; place-items: center; aspect-ratio: 1; border-radius: 50%; font-size: 10px;
}
.calendar-day.muted { color: #b8b4aa; }
.calendar-day.today { color: #fff; background: var(--ink); }
.calendar-day.has-event:not(.today)::after { content: ""; position: absolute; bottom: 2px; width: 4px; height: 4px; border-radius: 50%; background: var(--rust); }
.upcoming-list { display: grid; gap: 9px; margin-top: 18px; padding-top: 15px; border-top: 1px solid var(--line); }
.upcoming-item { display: grid; grid-template-columns: 34px 1fr auto; align-items: center; gap: 10px; }
.date-block { display: grid; place-items: center; min-height: 35px; border-radius: 6px; border: 1px solid var(--line); background: var(--surface); }
.date-block strong { font-family: var(--font-serif); font-size: 14px; font-weight: 600; line-height: 1; }
.date-block small, .event-detail small { color: var(--ink-soft); font-size: 7px; letter-spacing: .08em; }
.event-detail { display: grid; gap: 3px; min-width: 0; }
.event-detail strong { overflow: hidden; font-size: 10px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.event-type { padding: 4px 6px; border-radius: 20px; color: #fff; background: var(--rust); font-size: 7px; font-weight: 700; letter-spacing: .07em; }

.activity-panel { margin-top: 18px; }
.activity-table { display: grid; }
.activity-row {
  display: grid; grid-template-columns: 36px minmax(180px, 1.3fr) minmax(110px, .7fr) minmax(92px, .5fr) auto;
  align-items: center; gap: 12px; padding: 12px 0; border-top: 1px solid var(--line); font-size: 11px;
}
.activity-row.table-head { min-height: 34px; padding: 8px 0; color: var(--ink-soft); background: #f7f7f7; font-size: 8px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.activity-row:first-child { border-top: 0; }
.activity-icon { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 6px; background: #efefef; font-size: 13px; }
.activity-main { display: grid; gap: 3px; }
.activity-main strong { font-size: 11px; font-weight: 600; }
.activity-main small, .activity-meta { color: var(--ink-soft); font-size: 9px; }
.attachment-link { color: var(--olive-dark); font-weight: 700; text-decoration: none; }
.attachment-link:hover { text-decoration: underline; }
.activity-amount { text-align: right; font-weight: 700; }
.activity-amount.income { color: var(--ink); }
.activity-amount.expense { color: var(--ink); }

.page-intro { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 27px; }
.page-intro h2 { font-size: 42px; }
.select, .field input, .field select, .field textarea {
  width: 100%; border: 1px solid var(--line); border-radius: 9px; color: var(--ink); background: var(--surface);
}
.select { min-height: 38px; padding: 0 12px; font-size: 11px; }
.finance-table .activity-row { grid-template-columns: 38px minmax(180px, 1.4fr) minmax(100px, .65fr) minmax(100px, .65fr) auto; }

.two-month-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 18px; margin-bottom: 18px; }
.month-card { padding: 22px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow); }
.month-card h3 { margin: 0 0 18px; font-family: var(--font-serif); font-size: 18px; font-weight: 600; text-transform: capitalize; }
.large-calendar { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; }
.large-day {
  position: relative; display: grid; place-items: center; min-height: 42px; border-radius: 9px; font-size: 11px;
}
.large-day.muted { color: #bbb7ae; }
.large-day.today { color: #fff; background: var(--ink); }
.large-day.has-event:not(.today) { background: #f2f2f2; }
.large-day.has-event::after { content: ""; position: absolute; bottom: 5px; width: 4px; height: 4px; border-radius: 50%; background: var(--rust); }
.agenda-list { display: grid; }
.agenda-item {
  display: grid; grid-template-columns: 76px minmax(180px,1fr) minmax(100px,.5fr) auto; align-items: center;
  gap: 16px; padding: 15px 0; border-top: 1px solid var(--line);
}
.agenda-item:first-child { border-top: 0; }
.agenda-date strong { display: block; font-family: var(--font-serif); font-size: 22px; font-weight: 600; }
.agenda-date small, .agenda-meta { color: var(--ink-soft); font-size: 9px; }
.agenda-meta { display: grid; gap: 4px; }
.agenda-meta small { color: var(--rust); font-size: 8px; font-weight: 700; text-transform: uppercase; }
.agenda-title { display: grid; gap: 4px; }
.agenda-title strong { font-size: 12px; }
.status-badge {
  display: inline-flex; align-items: center; width: fit-content; padding: 5px 8px; border-radius: 20px;
  color: var(--ink); background: #ededed; font-size: 8px; font-weight: 700; letter-spacing: .07em;
}
.status-badge.priority { color: #fff; background: var(--rust); }
.source-link { color: var(--ink); font-size: 9px; font-weight: 700; text-decoration: underline; text-underline-offset: 2px; }

.inventory-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 12px; }
.channel-panel { margin-bottom: 18px; }
.channel-grid { display: grid; }
.channel-row {
  display: grid; grid-template-columns: 38px minmax(170px, 1fr) auto; align-items: center; gap: 12px;
  min-height: 58px; padding: 10px 0; border-top: 1px solid var(--line);
}
.channel-row:first-child { border-top: 0; }
.channel-logo { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 7px; color: #fff; background: var(--ink); font-size: 9px; font-weight: 700; }
.channel-row > div:nth-child(2) { display: grid; gap: 4px; }
.channel-row strong { font-size: 11px; }
.channel-row small { color: var(--ink-soft); font-size: 9px; }
.inventory-card { padding: 16px; border: 1px solid var(--line); border-radius: 8px; background: #f7f7f7; }
.inventory-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.inventory-card strong { font-size: 12px; }
.inventory-card p { margin: 5px 0 16px; color: var(--ink-soft); font-size: 9px; }
.inventory-numbers { display: flex; justify-content: space-between; gap: 10px; padding-top: 12px; border-top: 1px solid var(--line); }
.inventory-numbers span { display: grid; gap: 4px; color: var(--ink-soft); font-size: 8px; }
.inventory-numbers b { color: var(--ink); font-family: var(--font-serif); font-size: 18px; font-weight: 600; }

.mobile-nav { display: none; }
.dialog {
  width: min(600px, calc(100% - 28px)); max-height: min(86vh, 760px); padding: 0; border: 0;
  border-radius: 20px; color: var(--ink); background: var(--surface); box-shadow: 0 30px 90px rgba(25,24,20,.25); overflow: auto;
}
.dialog::backdrop { background: rgba(24,25,22,.55); backdrop-filter: blur(3px); }
.dialog > form, .dialog > .dialog-header, .dialog > .action-grid { margin: 0; }
.dialog form { padding: 24px; }
#actionDialog { padding: 24px; }
.dialog-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; margin-bottom: 22px; }
.dialog-header h2 { margin: 0; font-family: var(--font-serif); font-size: 27px; font-weight: 600; letter-spacing: -.04em; }
.close-button { width: 34px; height: 34px; border-radius: 50%; background: var(--paper); font-size: 22px; line-height: 1; }
.action-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.action-card {
  display: grid; gap: 7px; padding: 18px; border: 1px solid var(--line); border-radius: 13px; background: var(--surface); cursor: pointer; text-align: left;
}
.action-card:hover { border-color: var(--olive); background: var(--paper); }
.action-card > span { font-size: 22px; }
.action-card strong { font-family: var(--font-serif); font-size: 17px; font-weight: 600; }
.action-card small { color: var(--ink-soft); font-size: 10px; }
.segmented { display: grid; grid-template-columns: repeat(2, 1fr); gap: 4px; margin-bottom: 18px; padding: 4px; border-radius: 11px; background: var(--paper); }
.segmented label { cursor: pointer; }
.segmented input { position: absolute; opacity: 0; pointer-events: none; }
.segmented span { display: grid; place-items: center; min-height: 38px; border-radius: 8px; color: var(--ink-soft); font-size: 12px; }
.segmented input:checked + span { color: var(--ink); background: var(--surface); box-shadow: 0 2px 8px rgba(30,30,25,.08); }
.form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
.field { display: grid; gap: 7px; color: var(--ink-soft); font-size: 10px; font-weight: 600; }
.field-wide { grid-column: 1 / -1; }
.field input, .field select, .field textarea { min-height: 42px; padding: 10px 12px; outline: 0; }
.field textarea { resize: vertical; }
.field input:focus, .field select:focus, .field textarea:focus { border-color: var(--olive-dark); box-shadow: 0 0 0 3px rgba(96,102,67,.10); }
.dialog-actions { display: flex; justify-content: flex-end; gap: 9px; margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--line); }
.upload-zone {
  display: grid; place-items: center; gap: 8px; min-height: 145px; margin-bottom: 14px;
  border: 1px dashed #aaa590; border-radius: 14px; background: var(--paper); cursor: pointer; text-align: center;
}
.upload-zone input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.upload-zone strong { font-size: 12px; }
.upload-zone small { color: var(--ink-soft); font-size: 9px; }
.upload-icon { font-size: 28px; }
.file-preview { margin-bottom: 12px; padding: 10px 12px; border-radius: 9px; background: #ededed; color: var(--ink); font-size: 10px; }
.notice { padding: 10px 12px; border-left: 3px solid var(--sand); background: var(--paper); color: var(--ink-soft); font-size: 10px; line-height: 1.5; }
.settings-block { display: flex; justify-content: space-between; gap: 20px; margin-bottom: 18px; padding: 14px; border-radius: 12px; background: var(--paper); }
.settings-block strong { font-size: 12px; }
.settings-block p { max-width: 420px; margin: 5px 0 0; color: var(--ink-soft); font-size: 10px; line-height: 1.45; }
.field-help { margin: 7px 0 0; color: var(--ink-soft); font-size: 9px; }
.settings-actions { display: flex; gap: 9px; margin-top: 18px; }
.file-button { position: relative; overflow: hidden; }
.file-button input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.toast {
  position: fixed; right: 24px; bottom: 24px; z-index: 100; max-width: min(360px, calc(100% - 32px));
  padding: 12px 16px; border-radius: 10px; color: #fff; background: var(--ink); box-shadow: var(--shadow);
  font-size: 11px; opacity: 0; transform: translateY(12px); pointer-events: none; transition: .22s ease;
}
.toast.is-visible { opacity: 1; transform: translateY(0); }
.empty-state { padding: 30px 0; color: var(--ink-soft); font-size: 11px; text-align: center; }

@media (max-width: 1120px) {
  .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .kpi-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .dashboard-grid { grid-template-columns: 1fr; }
  .chart-panel { min-width: 0; }
}

@media (max-width: 820px) {
  body { padding-bottom: 82px; }
  .sidebar { display: none; }
  .main { margin-left: 0; padding: 0 18px 30px; }
  .topbar { min-height: 82px; }
  .topbar .eyebrow { display: none; }
  .topbar h1 { font-size: 25px; }
  .top-actions .button { width: 42px; padding: 0; font-size: 0; }
  .top-actions .button span { font-size: 19px; }
  .mobile-nav {
    position: fixed; inset: auto 0 0; z-index: 30; display: grid; grid-template-columns: repeat(5, 1fr);
    min-height: 72px; padding: 7px max(8px, env(safe-area-inset-right)) calc(6px + env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left));
    border-top: 1px solid rgba(207,201,188,.9); background: rgba(251,250,246,.94); backdrop-filter: blur(18px);
  }
  .mobile-nav-item { display: grid; place-items: center; gap: 2px; border: 0; color: var(--ink-soft); background: transparent; cursor: pointer; }
  .mobile-nav-item span { font-size: 19px; }
  .mobile-nav-item small { font-size: 8px; }
  .mobile-nav-item.is-active { color: var(--ink); }
  .mobile-add {
    align-self: center; justify-self: center; display: grid; place-items: center; width: 48px; height: 48px; margin-top: -23px;
    border: 5px solid var(--paper); border-radius: 50%; color: #fff; background: var(--ink); font-size: 21px; box-shadow: 0 7px 18px rgba(31,33,29,.2);
  }
  .hero { padding-top: 4px; }
  .hero-meta { display: none; }
  .hero h2 { font-size: 34px; }
  .two-month-grid { grid-template-columns: 1fr; }
  .inventory-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
}

@media (max-width: 560px) {
  .main { padding-inline: 13px; }
  .view { padding-top: 21px; }
  .hero { padding-bottom: 20px; }
  .hero h2 { max-width: 320px; font-size: 31px; }
  .hero p:last-child { max-width: 340px; line-height: 1.5; }
  .kpi-grid, .kpi-grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
  .kpi-card { min-height: 133px; padding: 14px; }
  .kpi-top { align-items: flex-start; font-size: 9px; }
  .trend { font-size: 7px; }
  .kpi-value { margin-top: 16px; font-size: 25px; }
  .sparkline { width: 64px; }
  .panel { padding: 16px; }
  .section-heading { margin-bottom: 15px; }
  .section-heading h3 { font-size: 19px; }
  .legend { gap: 8px; font-size: 8px; }
  .chart-wrap { min-height: 180px; overflow: hidden; }
  .activity-row, .finance-table .activity-row {
    grid-template-columns: 34px minmax(0,1fr) auto; gap: 9px;
  }
  .activity-meta, .activity-category { display: none; }
  .page-intro { align-items: flex-start; margin-bottom: 22px; }
  .page-intro h2 { font-size: 34px; }
  .page-intro p:last-child { max-width: 250px; line-height: 1.45; }
  .page-intro .button-row { display: grid; }
  .page-intro > .button, .page-intro .button-row .button { min-width: 42px; padding-inline: 11px; font-size: 0; }
  .page-intro > .button::first-letter, .page-intro .button-row .button::first-letter { font-size: 17px; }
  .large-day { min-height: 34px; }
  .agenda-item { grid-template-columns: 54px 1fr auto; gap: 10px; }
  .agenda-meta { display: none; }
  .inventory-grid { grid-template-columns: 1fr; }
  .channel-row { grid-template-columns: 36px 1fr; }
  .channel-row .status-badge { grid-column: 2; }
  .dialog { max-height: 91vh; }
  .dialog form, #actionDialog { padding: 18px; }
  .form-grid { grid-template-columns: 1fr; }
  .field-wide { grid-column: auto; }
  .action-grid { grid-template-columns: 1fr 1fr; }
  .dialog-actions .button { flex: 1; padding-inline: 10px; }
  .toast { right: 16px; bottom: 88px; }
}

const CACHE = "hot-dog-vintage-v2";
const ASSETS = ["./", "index.html", "styles.css", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match("./")))
  );
});
