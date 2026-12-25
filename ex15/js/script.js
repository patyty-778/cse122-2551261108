const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const cacNut = document.querySelectorAll(".nut");

let bieuThuc = "";

function hienThiBieuThuc(str) {
    return str
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/\+/g, " + ")
        .replace(/-/g, " − ");
}

function tinhToanAnToan(expr) {
    // Chuyển % thành /100
    const chuanHoa = expr.replace(/%/g, "/100");
    // Chỉ cho phép ký tự số, toán tử và ngoặc
    if (!/^[0-9+\-*/().\s]+$/.test(chuanHoa)) {
        throw new Error("Biểu thức không hợp lệ");
    }
    const ketQua = Function(`"use strict"; return (${chuanHoa})`)();
    if (!Number.isFinite(ketQua)) {
        throw new Error("Lỗi phép tính");
    }
    return Number(ketQua.toFixed(10));
}

cacNut.forEach((nut) => {
    nut.addEventListener("click", () => {
        const hanhDong = nut.dataset.action;
        const giaTri = nut.dataset.value;

        if (hanhDong === "clear") {
            bieuThuc = "";
            phepTinhEl.innerHTML = "&nbsp;";
            ketQuaEl.textContent = "0";
            return;
        }

        if (hanhDong === "equals") {
            if (!bieuThuc) return;
            try {
                const kq = tinhToanAnToan(bieuThuc);
                phepTinhEl.textContent = hienThiBieuThuc(bieuThuc) + " =";
                ketQuaEl.textContent = kq;
                bieuThuc = String(kq);
            } catch {
                ketQuaEl.textContent = "Lỗi";
                bieuThuc = "";
            }
            return;
        }

        if (giaTri === "()") {
            const mo = (bieuThuc.match(/\(/g) || []).length;
            const dong = (bieuThuc.match(/\)/g) || []).length;
            const kyTuCuoi = bieuThuc.slice(-1);

            if (mo > dong && /[0-9)%]/.test(kyTuCuoi)) {
                bieuThuc += ")";
            } else {
                bieuThuc += "(";
            }
        } else {
            bieuThuc += giaTri;
        }

        phepTinhEl.textContent = hienThiBieuThuc(bieuThuc);
    });
});
