let tenSach = prompt("Nhập tên sách");
let trangThai = prompt("Nhập trạng thái sách (co san / da muon)");
let namXuatBan = prompt("Nhập năm xuất bản");

let namHienTai = 2025;

if (trangThai == "co san" && namHienTai - namXuatBan <= 5) {
    console.log("Sách này mới và có sẵn để mượn");
} else if (trangThai == "da muon" && namHienTai - namXuatBan <= 10) {
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
} else if (trangThai == "da muon" && namHienTai - namXuatBan > 10) {
    console.log("Sách này đã mượn và khá cũ");
} else if (trangThai == "co san" && namHienTai - namXuatBan > 5) {
    console.log("Sách này có sẵn nhưng đã lâu năm");
}
