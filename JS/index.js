let name = "amahle"
let age = 23;
let isStudent = false;
console.log("name: "+ name);
console.log("age: "+ age);
console.log("Is Student: "+ isStudent);

let a = 10;
let b = 5;

console.log(a + "+" +b + "=" +(a+b));
console.log(a + "-" +b + "=" +(a-b));
console.log(a + "*" +b + "=" +(a*b));
console.log(a + "/" + b + "=" +(a/b));

function add task (){
    let task = document.getElementById("task").value;
    let list = document.getElementById("list");
    let li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);
    document.getElementById("list").appendChild(li);
}
