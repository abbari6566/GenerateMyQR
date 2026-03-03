const qr = document.getElementById("qr-container");
const input = document.getElementById("text-input");
const display = document.getElementById("canvas");
const downloadPng = document.getElementById("download-png");
const downloadSvg = document.getElementById("download-svg");
const QR_SIZE = 250;

display.width = QR_SIZE;
display.height = QR_SIZE;

input.addEventListener("input", (e) => {
  const curVal = e.target.value;
  if (curVal) {
    QRCode.toCanvas(display, curVal, { width: QR_SIZE, margin: 1 });
  } else {
    const ctx = display.getContext("2d");
    display.width = QR_SIZE;
    display.height = QR_SIZE;
    ctx.clearRect(0, 0, display.width, display.height);
  }
});

downloadPng.addEventListener("click", function () {
  if (!input.value.trim()) return;
  const imageURL = display.toDataURL("image/png");
  const tag = document.createElement("a");
  tag.href = imageURL;
  tag.download = "qr-code.png";
  tag.click();
});

downloadSvg.addEventListener("click", async function () {
  const text = input.value.trim();
  if (!text) return;
  const svgMarkup = await QRCode.toString(text, { type: "svg" });
  const blob = new Blob([svgMarkup], { type: "image/svg+xml" });
  const objectURL = URL.createObjectURL(blob);
  const tag = document.createElement("a");
  tag.href = objectURL;
  tag.download = "qr-code.svg";
  tag.click();
  URL.revokeObjectURL(objectURL);
});
