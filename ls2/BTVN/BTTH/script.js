let name = prompt("Nhap ten nguoi dung");
let role = prompt("Nhap vai tro");
let money = prompt("Nhap so du tai khoan");
let addition = prompt("Nhap trang thai the cua bn");
let day = prompt("Nhap so ngay qua han");

let isActive = false;

console.log(role);

if ((role == "admin")) {
  alert("Xin chao ban co toan quyen");
  isActive = true;
} else if ((role == "student")) {
  alert("Chào sinh viên, bạn có thể mượn sách");
  isActive = true;
} else if ((role == "guest")) {
  alert("Chào khách, bạn chỉ có thể đọc tại chỗ");
} else {
  alert("Vai tro cua ban khong kha dung");
}


if (isActive == true && Boolean(name) == true) {
  alert("Ban du dieu kien muon sach");
} else {
  alert("Ban khong co du dieu kien muon sach");
}

let price;
if (day <= 0) {
  console.log("Cam on ban da tra dung han");
} else if (1 < day && day < 5) {
  price = day * 5000;
  console.log(`Ban phai nop ${price}`);
} else if (6 < day && day <= 10) {
  price = day * 10000;
  console.log(`Ban phai nop ${price}`);
} else if (day > 10) {
  price = 200000;
  console.log(`Ban phai nop ${price} va tai khoan se bi khoa`);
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
