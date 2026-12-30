// https://www.codewars.com/kata/5ae1dcde9c0e489ae00019fc

// Define a function that will receive a logarithm function, and returns the base of that logarithm.

// guessBase(ln) == e

// Base is a real number (not only integers) guaranteed to be less than 1e6.

determineBase = f => Math.pow(2,1/f(2))