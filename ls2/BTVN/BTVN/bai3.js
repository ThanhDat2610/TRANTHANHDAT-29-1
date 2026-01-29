let tenSach = prompt("Nhập tên sách");
let theLoai = prompt("Nhập thể loại sách");
let tinhTrang = prompt("Nhập tình trạng sách (co san / da muon)");

if (theLoai == "Khoa học" || theLoai == "Lịch sử") {
    if (tinhTrang == "co san") {
        console.log("Sách này có sẵn trong thư viện");
    } else {
        console.log("Sách đã được mượn");
    }
} else if (theLoai == "Văn học" || theLoai == "Truyện") {
    console.log("Sách này có thể đọc giải trí");
}
