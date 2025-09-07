    //  Chapter 9 to 11
// 1,
// var city = prompt("Enter your city name:");

// if (city === "karachi" || city === "karachi") {
//     document.write("Welcome to city of lights");
// } else {
//     document.write("Welcome to " + city);
// }
// 2,
// var gender = prompt("Enter your gender (Male/Female):");

// if (gender === " Male" || gender === "male") {
//     document.write("Good Morning Sir");
// }
// else if (gender === " Female" || gender === "female") {
//     document.write("Good Morning Maam");
// }
// else {
//     document.write("Invalid input. Please enter Male or Female.");
// }
// 3,
// var color = prompt("Enter traffic signal color (Red,Yellow,Green):");

// if (color === "Red" || color === "red") {
//     document.write("Signal color: Red <br>Message: Must stop");
// }
// else if (color === "Yellow" || color === "yellow") {
//     document.write("Signal color: Yellow <br>Message: Must move");
// }
// else if (color === "Green" || color === "green") {
//     document.write("Signal color: Green <br>Message: Must now");
// }
// else {
//     document.write("Invalid color entered!");
// }
// 4;
// var fuel = prompt("Enter remaining fuel in your car (in litres):");

// fuel = parseFloat(fuel);

// if (fuel < 0.25) {
//     document.write("Please refill the fuel in your car");
// } else {
//     document.write("You have enough fuel:" + fuel + "litres");
// }
// 5,a
// var a = 4;
// if (++a === 5){
//     alert("given condition for variable a is true");
// }
// // b,
// var b = 82;
// if(b++ === 83){
//     alert("given condition for variable b is true");
// }
// // c,
// var c = 12;
// if (c++ ===13){
//     alert("condition 1 is true");
// }
// if (c ===13){
//     alert("condition 2 is true");
// }
// if (c ===14){
//     alert("condition 3 is true");
// }
// if (c ===14){
//     alert("condition 4 is true");
// }
// d,
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
//     alert("The cost equals");
// }
// // e,
// if (true){
//     alert("True");
// }
// if (false){
//     alert("False");
// }
// // f,
// if("car" < "car"){
//     alert("car is smaller than cat");
// }
// 6,
// Total marks of 3 subjects
// var totalMarks = 300;

// Input marks of 3 subjects
// var subject1 = +prompt("Enter marks of Subject 1:");
// var subject2 = +prompt("Enter marks of Subject 2:");
// var subject3 = +prompt("Enter marks of Subject 3:");

// // Calculate obtained marks
// var obtainedMarks = subject1 + subject2 + subject3;

// // Calculate percentage
// var percentage = (obtainedMarks / totalMarks) * 100;

// // Initialize grade and remarks
// var grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// // Show result in browser
// document.write("<h1>Marks Sheet</h1>");
// document.write("Total Marks : " + totalMarks + "<br>");
// document.write("Marks Obtained : " + obtainedMarks + "<br>");
// document.write("Percentage : " + percentage + "%<br>");
// document.write("Grade : " + grade + "<br>");
// document.write("Remarks : " + remarks);
// 7,
// var secretNumber = 7;

// var guess = +prompt("Guess the secret number (1 to 10):");

// if (guess === secretNumber){
//     alert("Bingo! Correct answer");
// }
// else if (guess + 1 ===secretNumber){
//     alert("Close enough to the correct answer");
// }
// else {
//     alert("Wrong guess! Try again");
// }
// 8,
// var number =+prompt("Enter a number to check if it's divisible by 3:");

// if (number % 3 ===0) {
//     alert(number + "is divisible by 3");
// } else {
//     alert(number + "is Not divisible by 3");
// }
// 9,
// var number = +prompt("Enter a number to check if it's even or odd:");

// if (number % 2 === 0 ) {
//     alert(number + "is an Even number ");
// } else {
//     alert(number + "is an Odd number ");
// }
// 10,
// Take temperature input
// var T = +prompt("Enter the temperature:");

// // Check conditions
// if (T > 40) {
//     alert("It is too hot outside.");
// } 
// else if (T > 30) {
//     alert("The Weather today is Normal.");
// } 
// else if (T > 20) {
//     alert("Today’s Weather is cool.");
// } 
// else if (T > 10) {
//     alert("OMG! Today’s weather is so Cool.");
// } 
// else {
//     alert("It's very cold outside!");
// }
// 11,
// Take inputs
// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");
// var operation = prompt("Enter operation (+, -, *, /, %):");

// var result;

// // Check operations
// if (operation === "+") {
//     result = num1 + num2;
// } 
// else if (operation === "-") {
//     result = num1 - num2;
// } 
// else if (operation === "*") {
//     result = num1 * num2;
// } 
// else if (operation === "/") {
//     result = num1 / num2;
// } 
// else if (operation === "%") {
//     result = num1 % num2;
// } 
// else {
//     result = "Invalid operation!";
// }

// // Show result
// alert("Result: " + result);
      
    //  Chapter (12 to 13)\
// 1,
// var char = prompt("Enter a character (number or letter):");

// var ascii = char.charCodeAt(0);

// if (ascii >= 48 && ascii <=57) {
//     alert("The input is a Number.");
// }
// else if (ascii >= 65 && ascii <=90) {
//     alert("The input is a Uppercase Letter.");
// }
// else if (ascii >= 97 && ascii <=122) {
//     alert("The input is a Lowercase Letter.");
// }
// else {
//     alert("The input is not a number or a-z/A-Z letter.");
// }
// 2,
// Take two integers from user
// var num1 = +prompt("Enter the first integer:");
// var num2 = +prompt("Enter the second integer:");

// if (num1 > num2) {
//     alert("The larger number is: " + num1);
// } 
// else if (num2 > num1) {
//     alert("The larger number is: " + num2);
// } 
// else {
//     alert("Both numbers are equal: " + num1);
// }
// 3,
// var number =+prompt("Enter a number:");

// if (number > 0) {
//     alert(number + "is a positive number");
// }
// else if (number < 0) {
//     alert(number + "is a Negative number");
// }
// else {
//     alert("The number is Zero");
// }
// 4,
// var char = prompt("Enter a single character:");

// char = char.toLowerCase();

// if(char === "a" || char === "e" || char ==="i" || char ==="o" || char ==="u") {
//     alert("True -It is a vowel.");
// } else {
//     alert("False - It is not a vowel.")p
// }
// 5,
// // (a) 
// var correctPassword = "mypassword123";

// // (b)
// var userPassword = prompt("Enter your password:");

// // (c) 
// if (!userPassword) {
//     // i.
//     alert("Please enter your password");
// } 
// else if (userPassword === correctPassword) {
//     // ii.
//     alert("Correct! The password you entered matches the original password");
// } 
// else {
//     alert("Incorrect password");
// }
// 6,
// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greetig = "Good evening";
// }

// console.log(greeting);
// 7,
var time = +prompt("Enter time in 24-hour format (e.g. 1900):");

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
} 
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
} 
else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
} 
else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
} 
else {
    alert("Invalid time! Please enter time between 0000 and 2359.");
}
