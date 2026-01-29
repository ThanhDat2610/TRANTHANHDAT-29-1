let name = prompt("Nhập tên người dùng");
let role = prompt("Nhập vai trò").toLowerCase();
let money = prompt("Nhập số dư tài khoản");
let addition = prompt("Nhập trạng thái thewr của bạn").toLowerCase();
let day = prompt("Nhập số ngày của bạn");

let isActive=false;
if(role == "admin"){
    alert("Xin chào bạn có toàn quyền");
    isActive=true;
}else if(role == "student"){
    alert("Chào sinh viên bạn có thể mượn sách");
    isActive=true
}else if(role == "guest"){
    alert("Chào kahchs, bạn có thể mượn sách");
}else if(role == "default"){
    alert("Lỗi Vai trò không hợp lệ");
}
if (isActive == true && Boolean(name) == true) {
    alert("Bạn đủ điều kiện mượn sách");
}else {
    alert("Bạn không đủ điều kiên mượn sách");
}
let price;
if (day <= 0) {
  console.log("Cảm ơn bạn đã trả đúng hạn");
} else if (1 < day && day < 5) {
  price = day * 5000;
  console.log(`Bạn phải nôp${price}`);
} else if (6 < day && day <= 10) {
  price = day * 10000;
  console.log(`Bạn phải nộp ${price}`);
} else if (day > 10) {
  price = 200000;
  console.log(`Bạn phải nộp ${price} và tài khoản sẽ bị khóa`);
  isActive=false;
}
console.log(`
--- HỆ THỐNG MƯỢN TRẢ ---

Người dùng: ${name}

Quyền hạn: ${role}

Kết quả mượn: ${(isActive==true)? "Duoc phep muon sach":"Khong duoc phep muon sasch"}

Tình trạng trả sách: Quá hạn ${day} ngày

Tiền phạt: ${price}VNĐ
    `);









