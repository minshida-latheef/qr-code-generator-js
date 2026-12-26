const form = document.getElementById("qr-form");
const qrInput = document.getElementById("qr-input");
const qrSize = document.getElementById("qr-size");
const qrImg = document.getElementById("qr-img");
const downloadBtn = document.getElementById("download-btn");

function generateQR() {
  const data = qrInput.value.trim();
  if (!data) return;

  const size = qrSize.value;
  qrImg.src = `https://qrserver.com{size}x${size}&data=${encodeURIComponent(data)}`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  generateQR();
});

qrSize.addEventListener("change", generateQR);

downloadBtn.addEventListener("click", async () => {
  if (!qrImg.src) return;
  try {
    const response = await fetch(qrImg.src);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "qrcode.png";
    link.click();
    URL.revokeObjectURL(url);
  } catch {
    window.open(qrImg.src, "_blank");
  }
});

generateQR();
