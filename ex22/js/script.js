const nutGat = document.getElementById("nut-gat");
const trangThaiEl = document.getElementById("trang-thai");

function capNhatTrangThai() {
    const dangToi = document.body.classList.contains("toi");
    trangThaiEl.textContent = dangToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

nutGat.addEventListener("click", () => {
    document.body.classList.toggle("toi");
    capNhatTrangThai();
});

capNhatTrangThai();
