chrome.runtime.onMessage.addListener((msg) => {

  if (msg.action !== "processNames") return;

  const names = msg.names.map(n => String(n).toLowerCase());

  const rows = document.querySelectorAll("table tr");

  rows.forEach(row => {

    const text = row.innerText.toLowerCase();

    const match = names.find(n => text.includes(n));

    if (match) {

      const checkbox = row.querySelector('input[type="checkbox"]');

      if (checkbox) {
        checkbox.checked = false;   // uncheck it
      }

    }

  });

});