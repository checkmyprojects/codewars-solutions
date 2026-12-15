// https://www.codewars.com/kata/5729fa716c7d26dc84000040

// Create a function to lowercase all strings in an array. Non-string items should remain unchanged.
// Example

// ["Red", "Green"] --> ["red", "green"]
// [1, "Green"] --> [1, "green"]

function arrayLowerCase(arr) {
    return arr.map(x => typeof x == "string" ? x.toLowerCase() : x);
}