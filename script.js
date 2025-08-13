let qrText = document.querySelector("#qr-text");
let sizes = document.getElementById("sizes");
let generateBtn = document.getElementById("generate");
let downloadBtn = document.getElementById("download");
let qrContainer = document.querySelector(".qr-body");
let size = sizes.value;

generateBtn.addEventListener("click", (e) => {
  e.preventDefault();
  isEmptyInput();
});
sizes.addEventListener("change", (e) => {
  size = e.target.value;
  //   isEmptyInput();
});

function generateQRCode() {
  qrContainer.innerHTML = "";
  new QRCode(qrContainer, {
    text: qrText.value,
    height: size,
    width: size,
    colorLight: "#fff",
    colorDark: "#000",
  });
}

function isEmptyInput() {
  if (qrText.value.length > 0) {
    generateQRCode();
  } else {
    alert("Please enter a text to generate a QR code");
  }
}

downloadBtn.addEventListener("click", () => {
  let img = document.querySelector(".qr-body img");
  if (img !== null) {
    downloadBtn.setAttribute("href", img.getAttribute("src"));
  } else {
    downloadBtn.setAttribute(
      "href",
      `${document.querySelector("canvas".toDataURL())}`
    );
  }
});
