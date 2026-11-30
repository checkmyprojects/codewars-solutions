// https://www.codewars.com/kata/57785441311a24465e000025

// You are trying to make a checkerboard made up of X's and O's. You've implemented the function before in a different language but it just won't work. The function should create an n by n board of X's and O's.

// For example (Input --> Output)

// # n = 5 should give
// [['X', 'O', 'X', 'O', 'X'],
//  ['O', 'X', 'O', 'X', 'O'],
//  ['X', 'O', 'X', 'O', 'X'],
//  ['O', 'X', 'O', 'X', 'O'],
//  ['X', 'O', 'X', 'O', 'X']]

function makeCheckeredBoard(n){
  let line = Array(n).fill('X');
  let board = Array.from(Array(n), x => line.slice());
  for (let row = 0; row < n; row++){
    for (let col = 0; col < n; col++){
      if ((row + col) % 2)
        board[row][col] = "O";
    }
  }
  return board;
}