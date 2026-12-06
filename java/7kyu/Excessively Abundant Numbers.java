// https://www.codewars.com/kata/56a75b91688b49ad94000015

// An abundant number or excessive number is a positive integer for which the sum of its proper divisors is greater than the number itself.

// The integer 12 is the first abundant number. Its proper divisors are 1, 2, 3, 4 and 6 for a total of 16 (> 12).

// Given a natural number num, write a function that returns true true if num is abundant, false if not.

import java.util.stream.IntStream;

public class Kata {
    
    public static boolean abundantNumber(int num) {
        return num < IntStream.rangeClosed(1, num/2).filter(i -> num % i == 0).sum();
    }
    
}