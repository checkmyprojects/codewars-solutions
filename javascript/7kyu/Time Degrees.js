// https://www.codewars.com/kata/5782a87d9fb2a5e623000158

// Time, time, time. Your task is to write a function that will return the degrees on a analog clock from a digital time that is passed in as parameter. The digital time is of type string and will be in the format 00:00.

// Discrete hour hand movement is required - snapping to each hour position and also coterminal angles are not allowed.

// You also need to return the degrees on the analog clock in type string and format 360:360 . Remember to round off the degrees. Remember the basic time rules and format like 24:00 = 00:00 and 12:60 = 13:00.

// Create your own validation that should return "Check your time !" in any case the time is incorrect or the format is wrong , remember this includes passing in negatives times like "-01:-10".
// Examples

// "00:00" --> "360:360"
// "01:01" --> "30:6"
// "00:01" --> "360:6"
// "01:00" --> "30:360"
// "01:30" --> "30:180"
// "24:00" --> "Check your time !"
// "13:60" --> "Check your time !"

function clockDegree(s){
  let [h,m] = s.split(":").map(Number);
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(s) ? (h%12*30||"360")+":"+(m*6||"360") : "Check your time !"
}