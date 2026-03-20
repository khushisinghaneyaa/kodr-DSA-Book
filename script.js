// Question-1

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










