// console.log("hey my name is Rahul")

// let a = 5;
// a = a + 1;
// let b =  6;
// let c = "rahul";
// let _a = "harry";

//var 55a ="Rohan"; not allowed

// console.log(a+b+8)
// console.log(typeof a, typeof b, typeof c)

// {
//     let a = 66;
//     console.log(a)
// }

// console.log(a)

// const a1 = 6 ;
// a1 = a1 + 1; Not allowed 



// Data Types

// let x = "Rahul Kumar";
// let y = 22;
// let z = 3.34;
// const p = true;
// let q = undefined;
// let r = null;

// console.log(x,y,z,p,q,r)
// console.log(typeof x,typeof y,typeof z,typeof p,typeof q,typeof r)
 

// Objects

// let o = {
//     name: "rahul",
//     "job code": 4578,
//     "is handsome": true
// }
// console.log(o);
// o.salary = "100crore";
// console.log(o);
// o.salary = "500crore";
// console.log(o);

// let o = {
//     name: "rahul",
//     "job role": "software engineer",
//     "is true": " yes"
// }
// console.log(o)

// Quick Quiz
// Write a javascript program to store name, phone number, and marks of the students using objects
/*
let student ={
    name: "Rahul kumar",
    "Phone NUmber": 356788726827,
    marks: 99.9
}
console.log(student)
 */

// Q1. Create a variable of type string and try to add a number to it?
/*
let a = "10";
 a= a + 19;
console.log(a) 
console.log(typeof a)
*/

// Q2. use type of operator to find the datatypes of the string in last questons?
// let a= 10;
// console.log(typeof a)

// Q3. create a const object in js can you changed it to hold the  number later?

// const student ={
//     name: "Rahul",
//     age: 24
// }
//  student = 100;
//  console.log(student) // Answer: No, you cannot reassign a const object to a number. TypeError: Assignment to constant variable.
 // but i can modify the properties of objects

 /*
const student = {
    name: "Rahul",
    age: 24
};

student.age = 25;

console.log(student); 
*/

// Q4. try to add a new key to the const object in problem 3 where you able to do it?
/*
const student ={
    name: "rahul",
    age:24,
}
student.city="Jharkhand";
console.log(student)
*/

// Write a JS program to create a word meaning dictionary of 5 words?

let word ={
    name: "rahul" ,
    age: 24,
    "phone number": 9876543245,
    city: "jamshedpur",
    hobby: "Play Crickt",
}

console.log(word)
// acces the properties

// console.log(word.name);
// console.log(word.age);
// console.log(word["phone number"]);
// console.log(word.city);
// console.log(word.hobby);
