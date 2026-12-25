const formThem = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

let congViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

function capNhatThongKe() {
    const soChuaXong = congViec.filter((item) => !item.done).length;
    chanTrangEl.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
}

function render() {
    danhSachEl.innerHTML = "";

    congViec.forEach((item) => {
        const li = document.createElement("li");
        if (item.done) li.classList.add("done");

        const benTrai = document.createElement("div");
        benTrai.className = "ben-trai";

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = item.ten;

        benTrai.append(oKiem, tenViec);

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";

        li.addEventListener("click", () => {
            item.done = !item.done;
            render();
        });

        nutXoa.addEventListener("click", (e) => {
            e.stopPropagation();
            congViec = congViec.filter((v) => v.id !== item.id);
            render();
        });

        li.append(benTrai, nutXoa);
        danhSachEl.appendChild(li);
    });

    capNhatThongKe();
}

formThem.addEventListener("submit", (e) => {
    e.preventDefault();
    const ten = oNhap.value.trim();
    if (!ten) return;

    congViec.push({
        id: Date.now(),
        ten,
        done: false
    });

    oNhap.value = "";
    oNhap.focus();
    render();
});

render();
