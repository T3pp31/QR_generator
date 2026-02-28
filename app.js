document.addEventListener("DOMContentLoaded", function () {
  var input = document.getElementById("qr-input");
  var sizeSelect = document.getElementById("qr-size");
  var colorInput = document.getElementById("qr-color");
  var bgInput = document.getElementById("qr-bg");
  var generateBtn = document.getElementById("generate-btn");
  var resultArea = document.getElementById("qr-result");
  var qrCanvas = document.getElementById("qr-canvas");
  var downloadBtn = document.getElementById("download-btn");

  var currentDataURL = null;

  generateBtn.addEventListener("click", generate);

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      generate();
    }
  });

  downloadBtn.addEventListener("click", function () {
    if (!currentDataURL) return;
    var link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = currentDataURL;
    link.click();
  });

  function generate() {
    var text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }

    var size = parseInt(sizeSelect.value, 10);
    var fgColor = colorInput.value;
    var bgColor = bgInput.value;

    // Determine the best type number (0 = auto)
    var qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();

    var moduleCount = qr.getModuleCount();
    var cellSize = Math.floor(size / moduleCount);
    var actualSize = cellSize * moduleCount;

    // Draw to canvas for precise color control
    var canvas = document.createElement("canvas");
    canvas.width = actualSize;
    canvas.height = actualSize;
    var ctx = canvas.getContext("2d");

    // Background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, actualSize, actualSize);

    // Modules
    ctx.fillStyle = fgColor;
    for (var row = 0; row < moduleCount; row++) {
      for (var col = 0; col < moduleCount; col++) {
        if (qr.isDark(row, col)) {
          ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    }

    currentDataURL = canvas.toDataURL("image/png");

    // Display result
    qrCanvas.innerHTML = "";
    var img = document.createElement("img");
    img.src = currentDataURL;
    img.alt = "QR Code";
    img.width = actualSize;
    img.height = actualSize;
    qrCanvas.appendChild(img);

    resultArea.classList.remove("hidden");
  }
});
