// Print Numbers from 1 to 12
/*for (let i = 0; i<=12; i++) {
    console.log(i);
}*/

// Print Even numbers
/*for (let i = 0; i<=10; i++) {
    if(i%2===0) {
        console.log(i)
    }
    i++;
}*/
// Print Odd numbers
/*for (i = 0; i<=10;i++) {
    if (i%2 !== 0) {
        console.log(i)
    }
}*/

// Sum of numbers
/*let sum = 0;
for (i = 1; i <= 10; i++) {
    sum = sum + i
}
console.log("sum =", sum );
*/

// Multiplication of numbers
/*let num = 9;
for (i = 1; i <= 10; i++) {
    // console.log(num + "x" + i + "=" + num * i);
    console.log(num * i);
}*/

// Factorial of Numbers
/*let num = 5;
let fact = 1
for (i = 1; i <= num; i++) {
    fact = fact * i
}
console.log("Factorial of ", + num + " is " + fact);
console.log("Factorial =", fact);*/

// Reverse Counting
/*for (let i = 10; i >=1; i--) {
    console.log(i)
}*/

// Star Pattern
/*let n = 5
for (i = 0; i <= n; i++) {
    console.log("*".repeat(i))
}*/

// Check if a Number is Prime
let num = 4;
let isPrime = true;

if (num <= 0) {
    isPrime = false;
} else {
    for ( let i = 2; i <= Math.sqrt(num); i++) {
        isPrime = false;
        break
    }
    if (isPrime) {
        console.log(num + "is a Prime number");
    } else {
        console.log(num + "is not a prime number")
    }
}