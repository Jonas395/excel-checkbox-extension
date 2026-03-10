document.getElementById("excelFile").addEventListener("change", function () {

  const file = this.files[0];

  readXlsxFile(file).then((rows) => {

    // assume first column contains names
    const names = rows.slice(1).map(r => r[0]);

    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: "processNames",
        names: names
      });
    });

  });

});