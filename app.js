let age = prompt("Enter your age:");
if(age<13){
   alert("Child");
}
else if(age>=13 && age<=19){
    alert("Teenager")
}
else{
    alert("Adult")
}
// Second Question
let number = prompt("Enter a number:");
if(number%2===0 && number%3===0){
    alert("The number is divisible by both")
}
else{
    alert("The number is not divisible by both")
}
// Third Question
let password = prompt("Enter a password:");
if (password.toLowerCase()==="saylani123"){
    alert("Access Granted")
}
else{
    alert("Access Denied")
}
// Fourth Question
let number1 = prompt("Enter a number:");
let number2 = prompt("Enter a number:");
if(number1>number2){
    alert(number1)
}
else{
    alert(number2)
}
//Fifth Question
let colors =['red', 'blue', 'green', 'yellow', 'purple'];
alert("First color: " +colors[0] +"\nLast color: " + colors[colors.length - 1]); 
//Sixth Question
let fruits =['apple', 'mango', 'Strawberry'];
fruits.push('orange')
console.log(fruits);
//Seventh Question
let cities = ["Karachi", "Islamabad","Lahore","Peshawar"];
cities.shift()
console.log(cities)
//Eighth Question
let numbers = [10, 20, 30, 40, 50];
numbers.splice(2, 1)
console.log(numbers)
//Ninth Question
let numbers2 = [100, 200, 300, 400, 500];
console.log(numbers2.slice(1, 4));
//Tenth Question
let marks = [];
marks.push(Number(prompt("Enter marks of Subject 1:")));
marks.push(Number(prompt("Enter marks of Subject 2:")));
marks.push(Number(prompt("Enter marks of Subject 3:")));

let total = marks[0] + marks[1] + marks[2];
let average = total / 3;

alert("Total = " + total + ", Average = " + average);
//Eleventh Question
let month = Number(prompt("Enter month number (1-12):"));
if (month === 12 || month === 1 || month === 2) {
  alert("Winter");
} else if (month >= 3 && month <= 5) {
  alert("Spring");
} else if (month >= 6 && month <= 8) {
  alert("Summer");
} else if (month >= 9 && month <= 11) {
  alert("Autumn");
} else {
  alert("Invalid month");
}
//Tewelfth Question
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
  }
  //Thirteenth Question
  let names = ["Ali", "Sara", "Ahmed", "Ayesha"];
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}
//Fourtheenth Question
let NumberFortable = Number(prompt("Enter a number for table:"));
for (let i = 1; i <= 10; i++) {
  console.log(NumberFortable + " x " + i + " = " + (NumberFortable * i));
}
//Fiftheenth Question
let numbers3 = [2,4,6,8,10];
let sum = 0;
for (let i = 0; i < numbers3.length; i++) {
  sum += numbers3[i];
}
console.log("Sum = " + sum);
//Sixtheenth Question
let username = prompt("Enter your name:");
if (username === "Alice" || username === "Bob") {
  alert("Welcome!");
} else {
  alert("You are not authorized.");
}
//Seventheenth Question
let numberTocheck = Number(prompt("Enter a number:"));
if (numberTocheck > 0) {
  if (numberTocheck % 2 === 0) {
    alert("Positive Even");
  } else {
    alert("Positive Odd");
  }
} else {
  alert("Negative number");
}
//Eighteenth Question
let fruits2 = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
fruits2.splice(2, 0, "Mango");
console.log(fruits2);