let isActive = "true";
let isActive_v2 = true;

console.log(typeof isActive);
console.log(typeof isActive_v2);

let check = 5 == "5";
let check_v2 = 5==="5";
let check_v3 = 5!=5;

let age = 20;

if(age >25){
    console.log("Toi da du tuoi di lam");
}else{
    console.log("Toi ko du tuoi di lam");
}

//Toan tu ba ngoi

let city = (age>25)? "Ha Noi" : "Ha Nam"



//Toan tu logic
let tuoi = 8;
let diem = 10; 
if(tuoi<18&&diem>9){
    console.log("Toi da du tuoi di lam");
}else{
    console.log("Toi ko du tuoi di lam");
}

if(tuoi<18||diem>9){
    console.log("Toi da du tuoi di lam");
}else{
    console.log("Toi ko du tuoi di lam");
}

let day = 10;

switch(day) {
    case 1:
        console.log("Hom nay la ngay mot");
        break;
    case 2:
        console.log("Hom nay la ngay hai");
        break;
    default:
        break;    
}