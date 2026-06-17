const api = (path, opts = {}) => fetch(path, opts).then((r) => r.json());

async function refresh() {
  const wallets = await api("/api/wallets");
  const container = document.getElementById("wallets");
  container.innerHTML = "";
  wallets.forEach((w) => {
    const el = document.createElement("div");
    el.className = "wallet";
    el.innerHTML = `
      <strong>${w.name}</strong> <small>(${w.id})</small>
      <div>Balances: ${Object.entries(w.balances || {})
        .map(([s, a]) => `${s}: ${Number(a).toFixed(6)}`)
        .join(" | ")}</div>
      <div>
        <button data-id="${w.id}" class="deposit">Depositar USD</button>
        <button data-id="${w.id}" class="withdraw">Sacar USD</button>
        <button data-id="${w.id}" class="transactions">Ver transações</button>
      </div>
    `;
    container.appendChild(el);
  });
}

document.getElementById("createWallet").addEventListener("click", async () => {
  const name = document.getElementById("walletName").value;
  if (!name) return alert("Informe um nome");
  await api("/api/wallets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  document.getElementById("walletName").value = "";
  refresh();
});

document.body.addEventListener("click", async (ev) => {
  if (ev.target.classList.contains("deposit")) {
    const id = ev.target.dataset.id;
    const val = parseFloat(prompt("Quantos USD depositar?", "100"));
    if (isNaN(val)) return;
    await api(`/api/wallets/${id}/coins`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symbol: "USD", amount: val }),
    });
    refresh();
  }
  if (ev.target.classList.contains("withdraw")) {
    const id = ev.target.dataset.id;
    const val = parseFloat(prompt("Quantos USD sacar?", "10"));
    if (isNaN(val)) return;
    await api(`/api/wallets/${id}/coins/remove`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symbol: "USD", amount: val }),
    });
    refresh();
  }
  if (ev.target.classList.contains("transactions")) {
    const id = ev.target.dataset.id;
    const txs = await api(`/api/wallets/${id}/transactions`);
    alert(
      "Transações:\n" +
        txs
          .map(
            (t) =>
              `${t.date} ${t.type} ${t.symbol} ${t.amount} - ${t.description || ""}`,
          )
          .join("\n"),
    );
  }
});

refresh();
