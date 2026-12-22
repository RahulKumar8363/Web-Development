console.log("Hello I am conditional tutorial")

// 1. Arithematic Operator

// let age = 3;
// let grace = 2;

// console.log(age + grace);
// console.log(age - grace);
// console.log(age * grace);
// console.log(age / grace);
// console.log(age ** grace);
// console.log(age % grace);

// if((age + grace) > 18){
//     console.log("You can vote");
// }
// else{
//     console.log("You can not vote")
// }

// 2 . Assignment Operator

// let a = 10;
// // a += 3;
// // a -= 5;
// // a *= 2;
// // a /=5;
// // a %= 4;
// a **= 2;
// console.log(a)


// 3. Comparison Operator;

// == equal to
// != not equal to
// === equal value and type
// !== not equal value and not type
// > greater than
// < less than
// >= greater than or equal to
// <= less than or equal to


// let age = 18;

// if(age == 18){
//     console.log("You can vote")
// }
// else{
//     console.log("You cannot be drive")
// }

// 4. Logical Operator

// && Logical and 
// || Logical or
// !  Logical not

// let a = true;
// let b= false;

// console.log(a && b)
// console.log(a || b)
// console.log(a != b)

// if Statements

/* let a = 2;
let b = 3;

if(a == b){
    console.log("yes")
}*/

// if- else statements

/* let age = 25;

if( age >= 18 ){
    console.log("You can vote")
}
else{
    console.log("u can nor vote")
} */

//  if else if else (ladder) statements

/* let age = 1;

if(age == 18){
    console.log("yOU Can vote")
}
else if(age == 0){
    console.log("Are you kiding")
}

else if(age == 1){
    console.log("Are you again kiding")
}

else{
    console.log("Y cannot vote")
}*/

// ternariary operator
/*
a = 6;
b = 8;

let c = a > b ? (a-b) : (b - a);

translates to:

if(a > b){
    let c =  a - b;
}
else{
    let c =  b - a;
}

*/
 
// pratices set
// Q1. use logical operator to find whether the age of a person lies betwwn 10 and 20?
 /*
let age = 15;
if( age >= 10 && age <= 20){
    console.log("Age lies between the 10 and the 20")
}
else{
    console.log("Age not lies b/w thw 10 and 20")
}
*/

// Q2. Demonstarte the use of Switch case statements in javascript?
/*
let day = 3;

switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday") ;
        break;
    case 4:
        console.log("Thrusday");
        break;
    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invaild Number");                 
}
*/

// Q3. Write a JS program to find whether a number is divisible by 2 and 3?
 /*
let num = 30;
if( num %2 ==0 && num %3==0){
    console.log("Number is divide by 2 and 3")
}
else{
    console.log("Numbers is not divide by 3 and 2")
}
*/

// Q4. Write a js program to find the wheteher a number is divide by either 2 0r 3
/*
let num = 20;

if (num % 2 === 0 || num % 3 === 0) {
    console.log("Number is divisible by either 2 or 3");
}
else {
    console.log("Number is not divisible by 2 or 3");
}
    */

// Q5. Print "you can drive" or "You cannot drive" based on age being greater than 19 using ternary operator.