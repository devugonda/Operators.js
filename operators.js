//section 1
//q1
console.log("9" > "100");      
console.log(9 > "100");        
console.log("5" == 5 && "5" === 5);
console.log(null == 0);        
console.log(undefined == null);
//output
true//both sides are strings javascripts compares alphabetically character by character by their unicode values rather than numbers

false//when comparing string and number javascript converts string into a number so 9>100 is false
false//first one is loosely equality so it is true,then next one is strictly equality so it becomes false so(true&&false=false)
false//in javascript (==) nupl is not converted to a number ,null only loosely equals to null or undefined so it becomes false
true//Under loose equality (==), JavaScript explicitly treats undefined and null as equal to each other.
//q2
Both perform addition
a =+ b subtracts b
a =+ b assigns positive b to a
Both are invalid
//output
+= b : Adds the value of b to a and updates a with the new sum (equivalent to a = a + b).
=+ b  There is no =+ operator in JavaScript. Instead, the engine reads this as a = (+b). The + acts as a unary plus operator, which converts b into a positive number (or keeps its numeric sign if it is already a number) and assigns that value directly to a, overwriting whatever a used to hold.
//q3
let a = 5;
console.log(a == "5");
//output
here the string is converted into a number and the condition is loosely equality 5==5 so the condition becomes true
//section 2 
//q1
console.log(0 && "hello");
console.log("world" || 0);
console.log(null || undefined && "JS");
console.log(" " && 55 && [] && "done");
//output
0
"world"
undefined
"done"

//q2
console.log(true && false);
//output=>true

//section 3
//q1
//output
let x = 10;
x += 5;
x -= 3;
x *= 2;

//q2
let p = 7; 
let q = 12; 
let r = 5;    

p = p & r;   
q = q | r;                                  
r = r ^ p;                                  

console.log(p, q, r);
//output
5 
13
0

//q3
let a = 4, b = "6", c = 2;
console.log(a + b * c);
//output
16

//q4
let a = 4, b = "6", c = 2;
console.log((a + b) * c);
//output
92

//q5
let a = 4, b = "6", c = 2;
console.log(a++ + --c + b);
//output
"56"



