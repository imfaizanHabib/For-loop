// Print Numbers
/*for (i = 0; i <= 15; i++) {
  console.log(i);
}*/

// Print Even Numbers
/*for (i = 0; i <= 15; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
  i++;
}*/

// Print Odd Numbers
/*for (i = 0; i <= 15; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}*/

// Sum of Numbers
let sum = 0;
for (i = 1; i <= 9; i++) {
  sum = sum + i;
}
console.log("sum =", sum);

// Multiplication of Numbers
let num = 4;
for (i = 0; i <= 10; i++) {
  //   console.log(num + "x" + i + "=" + num * i);
  console.log(num * i);
}

// Reverse Counting
for (i = 10; i >= 1; i--) {
  console.log(i);
}

// Star Pattern
let n = 5;
for (i = 0; i <= n; i++) {
  console.log("*".repeat(i));
}
