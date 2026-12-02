// https://www.codewars.com/kata/5594463eaf1701909c0000d4

// You are given an array of values.

// Sum every number value in the array, and any nested arrays (to any depth).

// Ignore all other types of values.

// If there are no numbers at all in the array, take the empty sum to be zero.

function arraySum(arr) {
  var sum = 0;
  for (var i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      sum += arraySum(arr[i]);
    } else if (typeof arr[i] === 'number') {
      sum += arr[i];
    }
  }
  return sum;
}