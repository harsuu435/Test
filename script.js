//Artimetic  operators
// let a = 5;
// let b = 2;

// console.log("a= ", a," & b = ", b);
// console.log("a + b=", a + b);
// console.log("a - b=", a - b);
// console.log("a * b=", a * b);
// console.log("a / b=", a / b);
// console.log("a % b=", a % b);
// console.log("a ** b=", a ** b);

// Unary operator
// let a = 5;
// let b = 2;

// console.log("a = ", a, "& b = ", b);

// console.log("a-- =", a--);
// console.log("a =", a);

//Asignment Operator
//  let a = 5;
//  let b = 2;

//  a **= 4; //a = a ** 4
//  console.log("a =", a); //625

//Comparision Operator
//   let a = 5;
//   let b = 2;

//   console.log("a!=b", a!=b);

//Logical Operator
// let a = 6;
// let b = 5;

// console.log(" !(6<5) =", !(a === 6)) ; //true

//Conditional Statement

// if (age >= 18) {
//     console.log("you can vote");
// }

// if (age < 18) {
//     console.log("you can't vote");
// }


// if (age >= 18) {
//     console.log("you can vote");
// }

// if (age < 18) {
//     console.log("you can't vote");
// }






//odd or even

// let num = 115;

// if (num % 2 === 0) {
//     console.log (num, "is even"); 
//      } else {
//         console.log(num, "is odd");
//     }

//  let age = 17;

//  let result = age >=18 ? "adult" : "not adult"
//  console.log(result);

// let num = prompt("enter a number");

// if (num % 3 === 0) {
//     console.log(num, "is multiple of 3 ");
// }  else { 
//      console.log(num, "is not multiple of 3 "); 
// }

// let i = 1;
// do {
//     console.log("i=", i);
//     i++;
// } while (i <= 5);

// for (let num = 0; num <= 100; num++) {
//     if(num%2 !== 0)
//         console.log("num=", num);
// }


//Strings
// let str = "ShivamRajput";

// console.log(str[8]);

//Template literals

// let SpecialString = `this is a template literal ${2+2+2}`;
// console.log(SpecialString)
// console.log("Shivam\nRajput")  //next line
// console.log("Shivam\tRajput") //tab space

// let str = "ShivamRajput";

// // let fullName = prompt("enter your fullname without spaces")
// let username = "@" + fullName +fullName.length
// // console.log (username);

//arryas

// let marks = [97, 82, 75, 64, 36,];
// console.log(marks);

// let heroes = ["ironman", "spinderman", "antman", "hulk", "thor", "loki" ]; 
// for (let idx = 0; idx <heroes.length; idx++) {
//     console.log(heroes[idx]);
// }

//for of
// for(let hero of heroes) {
//     console.log(hero.toUpperCase());
// }

//Function -> 2 number,sum

// function sum(x, y) {
//     console.log(x+y);
// }
// const arroMul = (a, b) => {
//     console.log(a*b);
// }

// function countVowels(str)  => {
//     printhello
//     console.log(countVowels);
// }

// let num = [2,3,4]
// num.forEach((num) => {
// console.log(num*num);

// }) =[1,2,3,4,5,6,7]

// let arr =[1,2,3,4,5,6,7]
// let evenArr = arr.filter ((val) =>{
//     return val  % 2 === 0;
// });

// console.log(evenArr);

// let arr = [4,6,5,1]
// const output = arr.reduce((prev,curr) => {
//     return prev > curr ? prev : curr;
// });

// console.log(output);

// console.log("hello!");
// alert("shivam rajput");

// let div = document.querySelector("div");
// console.dir(div);

// # Theme

// let modeBtn = document.querySelector("#mode");
// let currMode = "light";

// modeBtn.addEventListener("click",() => {
//     if (currMode === "light") {
//         currMode = "dark";
//         document.querySelector("body").style.backgroundColor = "black";
//     } else {
//         currMode = "light";
//          document.querySelector("body").style.backgroundColor = "white";
//     }

//     console.log(currMode);
// });


// let DATA = "secret information";

// class User {
//     constructor(name, email) {
//         this.name = name;
//         this.email = email;
//     }

//     viewData() {
//         console.log("data =", DATA);
//     }
// }

// let student1 = new User("shivamrajput", "abc@email.com");
// let student2 = new User("sanjurajput", "sanju@email.com");
 

