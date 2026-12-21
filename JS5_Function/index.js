// function nice(name) {
//     console.log("Hey " + name +  " you are nice!")
//     console.log("Hey " + name +  " you are good!")
//     console.log("Hey " + name +  " you are auosome!")
//     console.log("Hey " + name +  " you are very good person")
//     console.log("Hey " + name +  " you are nice guy!")
// }

// nice("Rohan") Call ay name of the person

//  function sum(a, b) {
//     console.log( a+ b)
//  }

//  sum(2, 3)

//  using return and default parameter

function sum(a, b, c=2) {
    
    return a + b + c
}

result1 = sum(3,5)
result2 = sum(13,5)
result3 = sum(3,25)

console.log("The sum of two number is: ", result1)
console.log("The sum of two number is: ", result2)
console.log("The sum of two number is: ", result3)

// Arrow Function

const func1 = (x)=>{
    console.log("I am an arrow function", x)
}
func1(34);
func1(83);
func1(55);


