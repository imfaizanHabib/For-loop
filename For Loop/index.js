// Print Numbers from 1 to 10
/*for(let i = 0; i < 70; i++) {
    console.log(i)
}*/

// Print Even Numbers from 1 to 10
/*for(let i = 1; i <= 10; i++) {
    if(i % 2 == 0) {
        console.log(i)
    }
}*/


// Print Odd Numbers from 1 to 10
/*for(let i =1; i <= 10; i++) {
    if(i  % 2 != 0) {
    console.log(i)
    }
}*/

// Sum of Numbers from 1 to 10
/*let sum = 0
for(let i = 1; i <= 10; i++) {
    sum = sum + i
}
console.log("sum =",sum)
*/
// Multiplication Table of a Number
/*let num = 9
for(let i = 1; i <= 10; i++) {
    console.log(num + "x" + i + "=" + num * i);
}*/

// Factorial of a Number
/*let num = 5
let fact = 1
for(let i =1; i <= num; i++) {
    fact = fact * i;
}
console.log("Factorial of " + num + " is " + fact)*/

// Fibonacci Series up to n Terms
let n = 10
let a = 0, b = 1, nextTerm;
console.log("Fibonacci Series up to " + n + " terms:")
for(let i = 1; i <= n; i++) {
    console.log(a)
    nextTerm = a + b
    a = b
    b = nextTerm
}

// Check if a Number is Prime
/*let num = 22
let isPrime = true
if(num <=1) {
    isPrime = false
} else {
    for(let i = 2; i <= Math.sqrt(num); i++) {
        if(num % i == 0) {
            isPrime = false
            break
        }
    }

    if(isPrime) {
        console.log(num + " is a prime number."
        )
    } else {
        console.log(num + " is not a prime number.")
    }
}*/

// Reverse Counter
/*for(let i = 10; i >= 1; i--) {
    console.log(i)
}*/

// Star Pattern
// let n = 5;
// for(let i = 1; i <= n; i++) {
//     console.log("*".repeat(i));
// }