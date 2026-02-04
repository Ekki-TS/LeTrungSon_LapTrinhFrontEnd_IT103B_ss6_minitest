let str = "Quý , Nam, Lan, Hùng, Nam";

let students = str.split(",");

let reversedStudents = students.reverse();
console.log(reversedStudents);
console.log("reverse làm thay đổi mảng gốc:", students);

let name = "Lan"

for(i = 0; i < students.length; i++){
    if ( students === `Lan`){
        console.log("Lan tồn tại trong mảng");
    } else {
        console.log("Lan không tồn tại trong mảng")
    }
}

let index = students.indexOf(name);
console.log("Vị trí đầu tiên của " + name + " là:", index);

