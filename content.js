chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action !== "uncheckRows") return;

  const names = new Set(msg.names);

  const rows = document.querySelectorAll("table tr");

  rows.forEach((row) => {
    const nameCell = row.cells[0];
    if (!nameCell) return;

    const name = nameCell.innerText.trim().toLowerCase();

    if (names.has(name)) {
      const checkboxes = row.querySelectorAll('input[type="checkbox"]');

      checkboxes.forEach((cb) => {
        cb.checked = false;
        cb.dispatchEvent(new Event("change", { bubbles: true }));
      });
    }
  });
});
