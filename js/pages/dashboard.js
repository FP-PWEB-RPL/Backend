/* Dashboard owner: rekap penjualan dari transaksi yang dicatat di Kasir. */
(function () {
  // ?state=empty untuk meninjau tampilan tanpa transaksi.
  const forceEmpty = new URLSearchParams(location.search).get("state") === "empty";
  const METHODS = {
    qris: { label: "QRIS", icon: "qr-code" },
    tunai: { label: "Tunai", icon: "banknote" },
  };
  const $ = (id) => document.getElementById(id);
  let period = "today"; // "today" | "all"

  const summary = (tx) =>
    tx.lines.map((l) => (l.qty > 1 ? `${l.name} ×${l.qty}` : l.name)).join(", ");

  function transactionRow(tx) {
    const method = METHODS[tx.method] || METHODS.tunai;
    return `<li class="tx">
      <span class="tx__icon">${UI.icon(method.icon)}</span>
      <div class="tx__body">
        <p class="tx__summary">${UI.esc(summary(tx))}</p>
        <p class="tx__meta">${UI.dayLabel(tx.createdAt)}, ${UI.formatTime(tx.createdAt)} · ${method.label}</p>
      </div>
      <p class="tx__total">${UI.rupiah(tx.total)}</p>
    </li>`;
  }

  function render() {
    const list = forceEmpty
      ? []
      : Store.getTransactions()
          .filter((tx) => period === "all" || UI.isToday(tx.createdAt))
          .sort((a, b) => b.createdAt - a.createdAt);
    const total = list.reduce((sum, tx) => sum + tx.total, 0);
    const empty = list.length === 0;
    const stats = {};
    Object.keys(METHODS).forEach((method) => {
      const rows = list.filter((tx) => tx.method === method);
      const sum = rows.reduce((s, tx) => s + tx.total, 0);
      stats[method] = { sum, count: rows.length, pct: total ? Math.round((sum / total) * 100) : 0 };
    });

    document.querySelectorAll("[data-period]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.period === period));
    });
    $("dash-grid").classList.toggle("is-empty", empty);

    // Total dana masuk
    $("period-label").textContent = period === "today" ? "Hari ini" : "Semua waktu";
    $("total").textContent = UI.rupiah(total);
    $("total").classList.toggle("is-empty", empty);
    $("total-meta").textContent = empty ? "Belum ada transaksi" : `${list.length} transaksi tercatat`;

    // QRIS vs Tunai
    $("split").hidden = empty;
    $("split-bar").setAttribute(
      "aria-label",
      `QRIS ${stats.qris.pct} persen, Tunai ${stats.tunai.pct} persen`,
    );
    $("split-qris").style.width = stats.qris.pct + "%";
    $("split-tunai").style.width = stats.tunai.pct + "%";
    $("split-stats").innerHTML = Object.keys(METHODS)
      .map(
        (method) => `<div>
          <p class="split-stat__label">
            <span class="dot dot--${method}" aria-hidden="true"></span>
            ${UI.icon(METHODS[method].icon, "i-4")}${METHODS[method].label}
          </p>
          <p class="split-stat__value">${UI.rupiah(stats[method].sum)}</p>
          <p class="split-stat__meta">${stats[method].count} transaksi · ${stats[method].pct}%</p>
        </div>`,
      )
      .join("");

    // Transaksi terbaru, atau pesan kosong
    $("recent").innerHTML = empty
      ? UI.emptyState({
          icon: "receipt",
          title: "Belum ada transaksi",
          text:
            period === "today"
              ? "Transaksi hari ini akan muncul di sini begitu pesanan pertama disimpan lewat Kasir."
              : "Belum ada transaksi tercatat. Mulai dari Kasir untuk mencatat pesanan pertama.",
          action: `<a class="btn btn-primary" href="kasir.html">${UI.icon("calculator")}Buka Kasir</a>`,
          className: "empty--fill",
        })
      : `<div class="panel panel--roomy">
          <h2 class="panel__title">Transaksi terbaru</h2>
          <ul class="tx-list">${list.slice(0, 8).map(transactionRow).join("")}</ul>
        </div>`;

    // Menu yang paling sering dipesan pada periode ini
    $("top-panel").hidden = empty;
    const counts = new Map();
    list.forEach((tx) =>
      tx.lines.forEach((l) => counts.set(l.name, (counts.get(l.name) || 0) + l.qty)),
    );
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
    const max = top.length ? top[0][1] : 1;
    $("rank-list").innerHTML = top
      .map(
        ([name, qty], index) => `<li>
          <div class="rank__row">
            <span class="rank__no">${index + 1}</span>
            <span class="rank__name">${UI.esc(name)}</span>
            <span class="rank__qty">${qty}x</span>
          </div>
          <div class="rank__bar"><span style="width: ${(qty / max) * 100}%"></span></div>
        </li>`,
      )
      .join("");
  }

  $("today").textContent = UI.todayLong();
  $("period").addEventListener("click", (event) => {
    const button = event.target.closest("[data-period]");
    if (!button) return;
    period = button.dataset.period;
    render();
  });

  render();
  Store.subscribe(render);
})();
