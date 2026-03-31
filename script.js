// Question-1

const { QueriesObserver } = require("@tanstack/react-query");

// var a = 12;
// var b = 23;
// console.log(a+b);

// Question-2
// var a = 24;
// var b = 39;
// console.log("sum of", a,"&", b,"=", a+b);

// Question-3

// var a = Number(prompt("Enter num 1"));
// var b = Number(prompt("Enter num 2"));
// // console.log(a+b);
// console.log("sum of", a ,"&", b, "=", a+b);

// Question-4

// var a = prompt("Enter your name");
// var b = Number(prompt("enter your age"));
// console.log("hello", a,"you are",b, "year old");


// Question-5

// var a = 12;
// a++;
// var b = 33;
// b--;

// var a = 12;
// var b = a++;
// let c = b


// console.log(a, b,c);     

// Question-6

// var a = 10;
// var b = 20;
// var tem = a;
// a = b ;
// b = tem;
// console.log("value of a & b", "a", "=" , a ,"&", "b" ,"=", b );

// Question-7

// var a = 50;
// var b = 100;
//   a = a+b;
//   b = a-b;
//   a= a-b;
//   console.log(a,b);

// Question-8

// var p = Number(prompt("Enter your principal"));
// var r = Number(prompt("Enter your rate"))/100;
// var t = Number(prompt("Enter time"));
// var n = Number(prompt("Enter  compounded how many time per year"));

// let amount = p*Math.pow((1+r/n), n*t);

// let CI = amount-p;
// console.log("Total amount :", amount, " and compound interest",CI )

// Question-9

// var a = Number(prompt("Enter first side of Triangle"));
// var b = Number(prompt("Enter second side of Triangle"));
// var c = Number(prompt("Enter third side of Triangle"));

// let s = (a+b+c)/2;
//  let area = Math.sqrt(s*(s-a)*(s-b)*(s-c));
//  console.log("Area od triangle = ", area);

// Question-10

// var r = Number(prompt("Enter radius of sphere"));

// let area = 4*Math.PI*(r*r);
// console.log("Area of sphere =", area);

// Question-11

// Circumference formula = 2PIr or circle = PIrsquare

// let r = Number(prompt("Enter radius"));

// let Circumference = 2*Math.PI*r;
// let circle = Math.PI*(r*r);

// console.log("Circumference =",Circumference," and Area of circle = ", circle);

// Question-12

// var a = Number(prompt("Enter first number"));
// var b = Number(prompt("Enter second number"));
// if(a>b){
//     console.log("greatest number" , a);


// }else{
//     console.log("greatest number" , b )
// }
// Question-13
// var gender = prompt("Enter your gender girl sor boys");
// if(){

// }

// Question-16
// var age = Number(prompt("Enter your age"));
// var name = prompt("Enter your age");

// function validforVote(name, age){
//     if(age>18){
//         console.log(("elegible for vote"));
//     }
//     else{
//         console.log("you are not elegible for vote");
//     }
// };
// validforVote(name, age);

// Question-17
 
//  var days = Number(prompt("Enter days")) ;
// function wday(day){
//     if(1===day){
//         console.log("Mon");
        
//     }
//      else if(2===day){
//         console.log("Tus");
        
//     }
//        else if(3===day){
//         console.log("Wed");
        
//     }
//        else if(4===day){
//         console.log("Thur");
        
//     }
//      else if(5===day){
//         console.log("Fri");
        
//     }
//        else if(6===day){
//         console.log("Sat");
        
//     }
//      else if(7===day){
//         console.log("Sun");
        
//     }else{
//         console.log("nothing day");
//     }

// }
// wday(days)







// Question-15

// let num = parseInt(prompt("Enter an integer:"));

// if (num % 2 === 0) {
//     console.log("Even number");
// } else {
//     console.log("Odd number");
// }

// Question-18

// var num1 = Number(prompt("enter 1st number"));
// var num2 = Number(prompt("enter second number"));
// var num3 = Number(prompt("enter third  number"));

// function greatest(no1,no2,no3){
//     if(no1>no2){
//         console.log("no1 greater than no2");

//     }
//     else if(no2>no1){
//         console.log("no2 greater than no1 ");


//     }
//      else if(no2>no3){
//         console.log("no2 greater than no3 ");


//     }
//      else if(no3>no2){
//         console.log("no3 greater than no2 ");


//     }
//      else if(no1>no3){
//         console.log("no1 greater than no3 ");


//     }
//     else{
//         console.log(("no its not "))
//     }

// }
//  greatest(num1, num2, num3);

// Question-19

// let year = parseInt(prompt("Enter a year:"));
// if((year % 4 === 0 && year % 100 !==0)|| (year % 400 === 0)){
//     console.log("leap year");
// }else{
//     console.log("Not a leap year");
// }
//  Question - 20

// Flow_chart----
// Start
//   ↓
// User se amount lo
//   ↓
// amount >= 5000 ?
//   ↓ yes → 20% discount
//   ↓ no
// amount >= 3000 ?
//   ↓ yes → 15% discount
//   ↓ no
// amount >= 1000 ?
//   ↓ yes → 10% discount
//   ↓ no → no discount
//   ↓
// Final amount = amount - discount
//   ↓
// Print result
//   ↓
// End

// let amount = Number(prompt("Enter purchase amount:"));
// let discount = 0;

// if (amount >= 5000) {
//     discount = amount * 0.20;
// } else if (amount >= 3000) {
//     discount = amount * 0.15;
// } else if (amount >= 1000) {
//     discount = amount * 0.10;
// } else {
//     discount = 0;
// }

// let finalAmount = amount - discount;

// console.log("Original Amount: " + amount);
// console.log("Discount: " + discount);
// console.log("Final Amount to Pay: " + finalAmount);

// Question-21

// let units = Number(prompt("Enter electricity units:"));
// let bill = 0;

// if (units <= 100) {
//     bill = units * 5;
// } else if (units <= 200) {
//     bill = units * 7;
// } else if (units <= 300) {
//     bill = units * 10;
// } else {
//     bill = units * 12;
// }

// console.log("Total Units: " + units);
// console.log("Electricity Bill: ₹" + bill);

// Question-22

// var char = prompt("Enter an english alphabet");
// if(char === 'a' || char === 'e' || char === 'i' || char === 'o'|| char === 'u'){
//     console.log("it is vowel");

// }
// else{
//     console.log("it is consonent");
// }

// Question- 23

// let a = Number(prompt("Enter a number"));
// for(var i = 1; i<= a; i++){
//     console.log("hello world");
// }

// Question- 24

// var n = Number(prompt("Enter a number"));
// for(i= 1; i<=n; i++){
//     console.log(i);
// }

// Question-25

// var n = Number(prompt("enter a number"));
// for(i=n; i>=1; i--){
//     console.log(i);
// }

// Question - 26
// var num = Number(prompt("Enter a number for multiplication"));
// for( let i = 1; i<=10; i++){
    

// }
// 

// Question-27

// let sum = prompt("enter sum of n terms");
// let a = 0;
// for(let i=1; i<=sum; i++){
//     a = a+i;


// }
//     console.log(a);


// Question-28

// let fac = prompt("enter a number");
// let a=1;
// for(let i=1;i<=fac;i++){
//     a= a*i

// }
// console.log(a)

// Question-29

// let e = prompt("enter even number");
//     let a = 0;
//     let b =0;

// for(let i =1;i<=e;i++){
//     if(i%2===0){
//         a = a+i

//     }else{
//         b= b+i

//     }


// }
//         console.log("even",a)
//         console.log("odd",b)

// Question-30

// let sum = prompt("enter a number");
// for(let i =1;i<=sum;i++){
//     if(sum%i===0){
//         console.log(i)
//     }else{

//     }

// }

// Question-31

// let sum = prompt("enter a number");
// let temp =0;
// for(let i =1;i<=sum;i++){
//     if(sum%i===0){
//     temp = temp+i

//         console.log(i)
//     }else{

//     }

// }
// console.log( "sum of all factor =" ,temp)

// Question-32

//  let num = Number(prompt("Enter a number"));

// if (num <= 1) {
//   console.log("Not prime");
// } else {
//   let isPrime = true;

//   for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       break; 
//     }
//   }

//   if (isPrime) {
//     console.log("Prime");
//   } else {
//     console.log("Not prime");
//   }
// }
 
// Question-33

// let a = Number(prompt("enter a number"));
// let b = Number(prompt("Enter b number"));

// let result = 1;

// for(i=1;i<=b;i++){
//   result = result * a
// }

// console.log(result);

// Question-34

// let n = Number(prompt("enter a number"));
// while(n>0){
//   digit = n % 10;
//   console.log(digit);
//   n = Math.floor(n/10);
  
// }

// Question-35


// let n = Number(prompt("enter a number"));
// while(n>0){
//   digit = n % 10;
//   console.log(digit);
  

//   n = Math.floor(n/10);
  
// }


// Questin-36


// let n = Number(prompt("enter a number"));
// let sum = 0;
// while(n>0){
//   digit = n % 10;

  
//   sum = sum + digit
//   n = Math.floor(n/10);
  
// }
// console.log(sum)

// Question-38


// let num = 145;
// let temp = num;
// let sum = 0;

// while (num > 0) {
//     let digit = num % 10; 

    
//     let fact = 1;
//     for (let i = 1; i <= digit; i++) {
//         fact = fact * i;
//     }

//     sum = sum + fact;  
//     num = Math.floor(num / 10);  
// }


// if (sum === temp) {
//     console.log("Strong Number");
// } else {
//     console.log("Not Strong Number");
// }

// Question-39

// let num = parseInt(prompt("Enter a number:"));
// let temp = num;
// let square = num * num;


// let count = 0;
// while (temp > 0) {
//     count++;
//     temp = Math.floor(temp / 10);
// }


// let lastDigits = square % (10 ** count);


// if (lastDigits === num) {
//     console.log("Automorphic Number");
// } else {
//     console.log("Not Automorphic Number");
// }


// Question- 40

// let input;

// do {
//     console.log("\\hello\\");  
    
//     input = prompt("Enter YES to continue:");
    
// } while (input === "YES");

// console.log("Wrong input, loop stopped");

// Question-41

// let choice;

// do {
//     console.log("---- Calculator ----");
//     console.log("1. Addition");
//     console.log("2. Subtraction");
//     console.log("3. Multiplication");
//     console.log("4. Division");
//     console.log("5. Exit");

//     choice = parseInt(prompt("Enter your choice:"));

//     if (choice >= 1 && choice <= 4) {
//         let a = parseFloat(prompt("Enter first number:"));
//         let b = parseFloat(prompt("Enter second number:"));

//         switch (choice) {
//             case 1:
//                 console.log("Result:", a + b);
//                 break;

//             case 2:
//                 console.log("Result:", a - b);
//                 break;

//             case 3:
//                 console.log("Result:", a * b);
//                 break;

//             case 4:
//                 if (b !== 0) {
//                     console.log("Result:", a / b);
//                 } else {
//                     console.log("Cannot divide by zero");
//                 }
//                 break;
//         }
//     } else if (choice !== 5) {
//         console.log("Invalid Choice");
//     }

// } while (choice !== 5);

// console.log("Calculator Closed");

// Question-42

// let choice;

// do {
//     let day = parseInt(prompt("Enter day number (1-7):"));

//     switch (day) {
//         case 1:
//             console.log("Monday");
//             break;
//         case 2:
//             console.log("Tuesday");
//             break;
//         case 3:
//             console.log("Wednesday");
//             break;
//         case 4:
//             console.log("Thursday");
//             break;
//         case 5:
//             console.log("Friday");
//             break;
//         case 6:
//             console.log("Saturday");
//             break;
//         case 7:
//             console.log("Sunday");
//             break;
//         default:
//             console.log("Invalid input");
//     }

//     choice = prompt("Do you want to continue? (yes/no)");

// } while (choice === "yes");

// console.log("Program Ended");

// Question-45

// let choice;
// let totalBill = 0;

// do {
//     console.log("------ Restaurant Menu ------");
//     console.log("1. Pizza - 200");
//     console.log("2. Burger - 100");
//     console.log("3. Pasta - 150");
//     console.log("4. Cold Drink - 50");
//     console.log("5. Exit");

//     choice = parseInt(prompt("Enter your choice:"));

//     let qty, price = 0;

//     switch (choice) {
//         case 1:
//             qty = parseInt(prompt("Enter quantity:"));
//             price = 200 * qty;
//             console.log("Pizza added, Cost:", price);
//             totalBill += price;
//             break;

//         case 2:
//             qty = parseInt(prompt("Enter quantity:"));
//             price = 100 * qty;
//             console.log("Burger added, Cost:", price);
//             totalBill += price;
//             break;

//         case 3:
//             qty = parseInt(prompt("Enter quantity:"));
//             price = 150 * qty;
//             console.log("Pasta added, Cost:", price);
//             totalBill += price;
//             break;

//         case 4:
//             qty = parseInt(prompt("Enter quantity:"));
//             price = 50 * qty;
//             console.log("Cold Drink added, Cost:", price);
//             totalBill += price;
//             break;

//         case 5:
//             console.log("Generating Bill...");
//             break;

//         default:
//             console.log("Invalid Choice");
//     }

// } while (choice !== 5);

// console.log("Total Bill =", totalBill);
// console.log("Thank You Visit Again ");

// Question-46

// let n = parseInt(prompt("Enter number of rows:"));

// for (let i = 1; i <= n; i++) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += "*";
//     }

//     console.log(row);
// }

// Question-47

// let n = parseInt(prompt("Enter number of rows:"));

// for (let i = 1; i <= n; i++) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += j;
//     }

//     console.log(row);
// }

// Question-48

// let n = parseInt(prompt("Enter number of rows:"));

// for (let i = 1; i <= n; i++) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += String.fromCharCode(64 + j); 
//     }

//     console.log(row);
// }

// Question-49

// let n = parseInt(prompt("Enter number of rows:"));

// for (let i = n; i >= 1; i--) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += "*";
//     }

//     console.log(row);
// }

// Question-50
// let n = parseInt(prompt("Enter number of rows:"));

// for (let i = 1; i <= n; i++) {
//     let row = "";

    
//     for (let j = 1; j <= n - i; j++) {
//         row += " ";
//     }

    
//     for (let k = 1; k <= i; k++) {
//         row += "*";
//     }

//     console.log(row);
// }

// Question-51
// let n = parseInt(prompt("Enter number of rows:"));

// for (let i = 1; i <= n; i++) {
//     let row = "";

    
//     for (let j = 1; j <= n - i; j++) {
//         row += " ";
//     }


//     for (let k = 1; k <= (2 * i - 1); k++) {
//         row += "*";
//     }

//     console.log(row);
// }

// Question-52

// let n = parseInt(prompt("Enter height (min 3):"));

// if (n < 3) {
//     console.log("Height should be at least 3");
// } else {
//     for (let i = 1; i <= n; i++) {
//         let row = "";

    
//         for (let j = 1; j < i; j++) {
//             row += " ";
//         }

        
//         row += "*";

        
//         for (let j = 1; j <= (2 * (n - i) - 1); j++) {
//             row += " ";
//         }

        
//         if (i !== n) {
//             row += "*";
//         }

//         console.log(row);
//     }
// }

// Question-53

// let n = parseInt(prompt("Enter size:"));

// for (let i = 1; i <= n; i++) {
//     let row = "";

//     for (let j = 1; j <= n; j++) {
//         if (i === j || i + j === n + 1) {
//             row += "*";
//         } else {
//             row += " ";
//         }
//     }

//     console.log(row);
// }
