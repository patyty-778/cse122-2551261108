const formDk = document.getElementById("form-dk");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanMkInput = document.getElementById("xac-nhan-mk");
const tbChung = document.getElementById("tb-chung");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(input, tbEl, hopLe, thongBao) {
    input.classList.remove("loi", "ok");
    tbEl.classList.remove("loi", "ok");

    if (hopLe) {
        input.classList.add("ok");
        tbEl.classList.add("ok");
        tbEl.textContent = "✓ Hợp lệ";
    } else {
        input.classList.add("loi");
        tbEl.classList.add("loi");
        tbEl.textContent = `✗ ${thongBao}`;
    }
}

function kiemTraHoTen() {
    const tb = document.getElementById("tb-ho-ten");
    const val = hoTenInput.value.trim();

    if (val.length < 2) {
        datTrangThai(hoTenInput, tb, false, "Họ và tên phải có ít nhất 2 ký tự");
        return false;
    }
    datTrangThai(hoTenInput, tb, true, "");
    return true;
}

function kiemTraEmail() {
    const tb = document.getElementById("tb-email");
    const val = emailInput.value.trim();

    if (!val) {
        datTrangThai(emailInput, tb, false, "Email không được để trống");
        return false;
    }
    if (!val.includes("@")) {
        datTrangThai(emailInput, tb, false, "Email không hợp lệ (thiếu @)");
        return false;
    }
    const phanSauAt = val.split("@")[1] || "";
    if (!phanSauAt || !phanSauAt.includes(".")) {
        datTrangThai(emailInput, tb, false, "Email không hợp lệ (thiếu tên miền)");
        return false;
    }
    if (!emailRegex.test(val)) {
        datTrangThai(emailInput, tb, false, "Email không đúng định dạng");
        return false;
    }
    datTrangThai(emailInput, tb, true, "");
    return true;
}

function kiemTraMatKhau() {
    const tb = document.getElementById("tb-mat-khau");
    const val = matKhauInput.value;

    if (val.length < 6) {
        datTrangThai(matKhauInput, tb, false, "Mật khẩu phải có ít nhất 6 ký tự");
        return false;
    }
    datTrangThai(matKhauInput, tb, true, "");
    return true;
}

function kiemTraXacNhanMk() {
    const tb = document.getElementById("tb-xac-nhan-mk");
    const val = xacNhanMkInput.value;

    if (!val) {
        datTrangThai(xacNhanMkInput, tb, false, "Vui lòng xác nhận mật khẩu");
        return false;
    }
    if (val !== matKhauInput.value) {
        datTrangThai(xacNhanMkInput, tb, false, "Mật khẩu xác nhận không khớp");
        return false;
    }
    datTrangThai(xacNhanMkInput, tb, true, "");
    return true;
}

hoTenInput.addEventListener("input", kiemTraHoTen);
emailInput.addEventListener("input", kiemTraEmail);
matKhauInput.addEventListener("input", () => {
    kiemTraMatKhau();
    if (xacNhanMkInput.value.length > 0) {
        kiemTraXacNhanMk();
    }
});
xacNhanMkInput.addEventListener("input", kiemTraXacNhanMk);

formDk.addEventListener("submit", (e) => {
    e.preventDefault();

    const hopLe =
        kiemTraHoTen() &
        kiemTraEmail() &
        kiemTraMatKhau() &
        kiemTraXacNhanMk();

    if (hopLe) {
        tbChung.textContent = "Đăng ký thành công! Dữ liệu đã hợp lệ.";
    } else {
        tbChung.textContent = "";
    }
});
