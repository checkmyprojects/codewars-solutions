// https://www.codewars.com/kata/5904d222e1bfd3354e000026

// Write a function that accepts an array of integers, and returns a new array removing all numbers that have duplicates (occuring more than once), in the original order.
// Examples

// [1,2,3,2,4,6,2,6,7] --> [1,3,4,7]
// [1,2,1,2,1,1,2,2]   --> []
// [2,5,6,7,5,2,6]     --> [7]

// In the first example, 2 and 6 are duplicated, so the output will be [1,3,4,7] after removing every 2 and 6.

function removeDuplication(arr) {
    const counts = new Map();
    for (const x of arr)
        counts.set(x, (counts.get(x) || 0) + 1);
    return arr.filter(x => counts.get(x) == 1);
}