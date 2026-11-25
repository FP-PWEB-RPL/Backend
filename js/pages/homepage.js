/* Beranda: daftar "Yang sering dipesan" dihitung dari transaksi yang tersimpan. */
(function () {
  const section = document.getElementById("top-menu");
  const list = document.getElementById("top-menu-list");

  function render() {
    const top = Store.topMenu(3);
    section.hidden = top.length === 0;
    list.innerHTML = top
      .map(
        (item, index) => `<li>
          <a class="top-item" href="menu.html">
            <span class="top-item__rank">${index + 1}</span>
            <span class="top-item__body">
              <span class="kicker">${UI.esc(item.category)}</span>
              <span class="top-item__name">${UI.esc(item.name)}</span>
              <span class="top-item__price">${UI.rupiah(item.price)}</span>
            </span>
          </a>
        </li>`,
      )
      .join("");
  }

  render();
  Store.subscribe(render);
})();
