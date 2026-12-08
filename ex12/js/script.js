const danhSachThu = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy"
];

const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const elNam = document.getElementById("nam");
const elThang = document.getElementById("thang");
const elNgay = document.getElementById("ngay");
const elThu = document.getElementById("thu");
const elLoiChao = document.getElementById("loi-chao");

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    elLoiChao.textContent = "Chào buổi sáng!";
  } else if (gio <= 17) {
    elLoiChao.textContent = "Chào buổi chiều!";
  } else {
    elLoiChao.textContent = "Chào buổi tối!";
  }
}

function capNhatToLich(ngay, thang, nam) {
  const dateObj = new Date(nam, thang - 1, ngay);
  const hopLe =
    dateObj.getFullYear() === nam &&
    dateObj.getMonth() === thang - 1 &&
    dateObj.getDate() === ngay;

  if (!hopLe) {
    alert("Ngày, tháng, năm không hợp lệ! Vui lòng kiểm tra lại.");
    return;
  }

  elNam.textContent = nam;
  elThang.textContent = "Tháng " + thang;
  elNgay.textContent = ngay;
  elThu.textContent = danhSachThu[dateObj.getDay()];
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = parseInt(inputNgay.value, 10);
  const thang = parseInt(inputThang.value, 10);
  const nam = parseInt(inputNam.value, 10);
  capNhatToLich(ngay, thang, nam);
});

capNhatLoiChao();
capNhatToLich(24, 12, 2026);
