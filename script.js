function generateQR() {
  const qrText = document.getElementById("qrText").value.trim();
  const qrImage = document.getElementById("qrImage");
  const downloadBtn = document.getElementById("downloadBtn");

  if (qrText === "") {
    alert("Please enter text or URL");
    return;
  }

  const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(qrText);

  qrImage.src = qrUrl;
  qrImage.style.display = "block";

  downloadBtn.href = qrUrl;
  downloadBtn.style.display = "block";
}
