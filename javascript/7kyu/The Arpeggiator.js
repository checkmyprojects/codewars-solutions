// https://www.codewars.com/kata/563c823393305ec84e000048

// In music, a scale is made up of seven different values (A through G inclusive) with the ROOT value occuring twice forming the scale's first and eighth (last) note.

// So if the root = B, the scale looks like this:

//   B C D E F G A B
  

// and if the root = F, the scale looks like this:

//   F G A B C D E F
  

// Each scale has an arpeggio made up of it's first, third, fifth and eighth notes.

// So the arpeggio for scale root B looks like this:

//  B D F B
 

// and the arpeggio for scale root F looks like this:

//  F A C F
 

// Write a programme that takes any possible root note and returns its arpeggio in an array. If the object input isn't a root note, return an empty value in your language (for example undefined / Nothing / None). Watch for capitalization!

// Example:

// arpeggio("A") == ["A", "C", "E", "A"]
// arpeggio("E") == ["E", "G", "B", "E"]
// arpeggio("Z") == undefined
// arpeggio("a") == undefined

function arpeggio(root) {
  const scale = 'ABCDEFGABCDEFG';
  const i = scale.indexOf(root);
  if (i !== -1) {
    return [root, scale[i + 2], scale[i + 4], root];
  }
}