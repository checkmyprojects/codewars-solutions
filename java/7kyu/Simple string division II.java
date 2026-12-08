// https://www.codewars.com/kata/5b8be3ae36332f341e00015e

// Consider the string "1 2 36 4 8". Lets take pairs of these numbers, concatenate each pair and determine how many of them of divisible by k.

// If k = 3, we get following numbers ['12', '18', '21', '24', '42', '48', '81', '84'], all divisible by 3.   
// Note:
// -- 21 and 12 are different pairs. 
// -- Elements must be from different indices, so '3636` is not a valid. 

// Given a string of numbers and an integer k, return the number of pairs that when concatenated, are divisible by k.

// solve("1 2 36 4 8", 3) = 8, because they are ['12', '18', '21', '24', '42', '48', '81', '84']
// solve("1 3 6 3", 3) = 6. They are ['36', '33', '63', '63', '33', '36']

import java.util.Arrays;
import java.util.stream.IntStream;

public class SimpleStringDivision {
  public static int solve(String s, int k) {
    String[] items = s.split(" ");
    int[] allCombinations = IntStream.range(0, items.length).flatMap(i -> otherRanges(items, i)).toArray();
    return (int)Arrays.stream(allCombinations).filter(i -> i % k == 0).count();
  }
  
  private static IntStream otherRanges(String[] items, int index) {
    return IntStream.range(0, items.length).filter(i -> i != index).mapToObj(i -> items[index] + items[i]).mapToInt(Integer::parseInt);
  }
}