// https://www.codewars.com/kata/56a75b91688b49ad94000015

// An abundant number or excessive number is a positive integer for which the sum of its proper divisors is greater than the number itself.

// The integer 12 is the first abundant number. Its proper divisors are 1, 2, 3, 4 and 6 for a total of 16 (> 12).

// Given a natural number num, write a function that returns true true if num is abundant, false if not.

function abundantNumber(num) {
  var abundant = 0;
  for(var i = 0; i<num;i++) {
    if (num % i == 0)
      abundant += i;
  }
  return abundant > num;
}