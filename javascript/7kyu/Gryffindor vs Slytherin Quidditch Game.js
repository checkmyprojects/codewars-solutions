// https://www.codewars.com/kata/5840946ea3d4c78e90000068

// It's the most hotly anticipated game of the school year - Gryffindor vs Slytherin! Write a function which returns the winning team.

// You will be given two arrays with two values.

// The first given value is the number of points scored by the team's Chasers and the second a string with a 'yes' or 'no' value if the team caught the golden snitch!

// The team who catches the snitch wins their team an extra 150 points - but doesn't always win them the game.

// gryffindor = [150, "yes"]
// slytherin  = [200,  "no"]
// # Should return "Gryffindor wins!"

// gryffindor = [400,  "no"]
// slytherin  = [350, "yes"]
// # Should return "Slytherin wins!"

// If the score is a tie return "It's a draw!""

// ** The game only ends when someone catches the golden snitch, so one array will always include 'yes' or 'no.' Points scored by Chasers can be any positive integer. 

const gameWinners = (gryffindor, slytherin) => {
  const g = gryffindor[0] + (gryffindor[1] === 'yes' ? 150 : 0);
  const s = slytherin[0] + (slytherin[1] === 'yes' ? 150 : 0);
  return g === s ? 'It\'s a draw!' : `${g > s ? 'Gryffindor' : 'Slytherin'} wins!`
}