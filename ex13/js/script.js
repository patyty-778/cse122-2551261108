let hienHaiCham = true;

function capNhat() {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();

    // Tách chữ số hàng chục và hàng đơn vị
    const h1 = Math.floor(gio / 10);
    const h2 = gio % 10;
    const m1 = Math.floor(phut / 10);
    const m2 = phut % 10;
    const s1 = Math.floor(giay / 10);
    const s2 = giay % 10;

    // Cập nhật ảnh chữ số (00.gif -> 09.gif)
    document.getElementById("h1").src = `images/0${h1}.gif`;
    document.getElementById("h2").src = `images/0${h2}.gif`;
    document.getElementById("m1").src = `images/0${m1}.gif`;
    document.getElementById("m2").src = `images/0${m2}.gif`;
    document.getElementById("s1").src = `images/0${s1}.gif`;
    document.getElementById("s2").src = `images/0${s2}.gif`;

    // Hiệu ứng nhấp nháy dấu hai chấm
    const cacDauHaiCham = document.querySelectorAll(".haicham");
    cacDauHaiCham.forEach((img) => {
        img.style.visibility = hienHaiCham ? "visible" : "hidden";
    });
    hienHaiCham = !hienHaiCham;

    // Cập nhật lời chào theo giờ hiện tại
    const loiChaoEl = document.getElementById("loi-chao");
    if (gio < 12) {
        loiChaoEl.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChaoEl.textContent = "Chào buổi chiều!";
    } else {
        loiChaoEl.textContent = "Chào buổi tối!";
    }
}

// Chạy ngay khi mở trang và tự động lặp lại mỗi 1 giây
capNhat();
setInterval(capNhat, 1000);
