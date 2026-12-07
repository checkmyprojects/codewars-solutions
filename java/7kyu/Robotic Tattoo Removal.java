// https://www.codewars.com/kata/57658f3dedc6f7a751000e7b

// Sometimes people get tattoos, sometimes they wish they hadn't, sometimes the tattoos must go. Lets create a robot that can remove tattoos.

// Your robot function accepts one array argument called skinScan or skin_scan. I have supplied an example array below.

// [
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ','X','X',' ',' ',' ','X','X',' ',' '],
// [' ','X',' ',' ','X',' ','X',' ',' ','X',' '],
// [' ','X',' ',' ',' ','X',' ',' ',' ','X',' '],
// [' ','X',' ',' ',' ','X',' ',' ',' ','X',' '],
// [' ','X',' ',' ',' ',' ',' ',' ',' ','X',' '],
// [' ','X',' ',' ',' ',' ',' ',' ',' ','X',' '],
// [' ','X',' ',' ',' ',' ',' ',' ',' ','X',' '],
// [' ',' ','X',' ',' ',' ',' ',' ','X',' ',' '],
// [' ',' ',' ','X',' ',' ',' ','X',' ',' ',' '],
// [' ',' ',' ',' ','X',' ','X',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ','X',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ','X',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' ']
// ]

// Your task is to create a function for the robot function that will zap away the Xs and replace them with *s. Any array values that are not Xs must be left alone. Below is what skinScan or skin_scan should look like after the tattoo has been removed.

// [
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ','*','*',' ',' ',' ','*','*',' ',' '],
// [' ','*',' ',' ','*',' ','*',' ',' ','*',' '],
// [' ','*',' ',' ',' ','*',' ',' ',' ','*',' '],
// [' ','*',' ',' ',' ','*',' ',' ',' ','*',' '],
// [' ','*',' ',' ',' ',' ',' ',' ',' ','*',' '],
// [' ','*',' ',' ',' ',' ',' ',' ',' ','*',' '],
// [' ','*',' ',' ',' ',' ',' ',' ',' ','*',' '],
// [' ',' ','*',' ',' ',' ',' ',' ','*',' ',' '],
// [' ',' ',' ','*',' ',' ',' ','*',' ',' ',' '],
// [' ',' ',' ',' ','*',' ','*',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ','*',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ','*',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' ']
// ]

import java.util.Arrays;

public class RoboticTattooRemoval {
    public static String[][] robot(String[][] skinScan) {
        return Arrays
              .stream(skinScan)
              .map(x -> Arrays.stream(x).map(y -> y.equals("X") ? "*" : y).toArray(i -> new String[i]))
              .toArray(i -> new String[i][i]);
    };
}