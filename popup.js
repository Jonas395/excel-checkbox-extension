const fileInput = document.getElementById("excelFile");
const applyBtn = document.getElementById("applyAction");

fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];

  const rows = await readXlsxFile(file);

  const names = rows.slice(1).map((r) => String(r[0]).toLowerCase());

  await chrome.storage.local.set({ excelNames: names });

  alert("Excel loaded and saved");
});

applyBtn.addEventListener("click", async () => {
  const data = await chrome.storage.local.get("excelNames");

  const names = data.excelNames || [];

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, {
      action: "uncheckRows",
      names: names,
    });
  });
});
