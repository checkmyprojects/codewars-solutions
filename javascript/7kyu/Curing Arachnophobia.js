// https://www.codewars.com/kata/5bc73331797b005d18000255

// There is no single treatment that works for every phobia, but some people cure it by being gradually exposed to the phobic situation or object. In this kata we will try curing arachnophobia by drawing primitive spiders.

// Our spiders will have legs, body, eyes and a mouth. Here are some examples:

// /\((OOwOO))/\

// /╲(((0000w0000)))╱\

// ^(oWo)^

// You will be given four values:

//     leg size where each value stands for its own leg type: 1 for "^ ^", 2 for "/\ /\", 3 for "/╲ ╱\", 4 for "╱╲ ╱╲"
//     body size where each value stands for its own body type: 1 for "( )", 2 for "(( ))", 3 for "((( )))"
//     mouth representing the spider's mouth
//     eye representing the spider's eye

// Note: the eyes are symmetric, and their total amount is 2 to the power of body size.

// You will also be given only valid data. That's it for the instructions, you can start coding!

function drawSpider(legSize, bodySize, mouth, eye) {
  // 1 for "^ ^", 2 for "/\ /\", 3 for "/╲ ╱\", 4 for "╱╲ ╱╲
  var rc=[];
  rc.push(mouth);
  var x = Math.pow(2,bodySize-1);
  while(x--) {
    rc.push(eye);
    rc.unshift(eye);
  }
  x = bodySize;
  while (x--) {
    rc.push(")");
    rc.unshift("(");
  }
  switch(legSize) {
    case 1: rc.push("^");
            rc.unshift("^");
            break;
    case 2: rc.unshift("/\\");
            rc.push("/\\");
            break;
    case 3: rc.unshift("/╲");
            rc.push("╱\\");
            break;
    case 4: rc.unshift("╱╲");
            rc.push("╱╲");
            break;
    }
  
  
  return rc.join('');
}