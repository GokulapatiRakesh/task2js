//              SECTION 1 – Basic Arithmetic (1–10)




//(1Q) Print addition, subtraction, multiplication, division of 25 and 4
var a = 25
var b = 4
console.log("Addition",a+b)
console.log("Subtraction",a-b)
console.log("Multiplication",a*b)
console.log("Division",a/b)
// Output:-
        // Addition 29
        // Subtraction 21
        // Multiplication 100
        // Division 6.25

// (2Q) Print 100 % 30
var a = 100
var b = 30
console.log("Modulus :",a%b)
// Output:-
        // Modulus : 10


//(3Q) Print 7 ** 2

var a = 7
var b = 2
console.log("Exponentiation :", a ** b)
// Output:-
        // Exponentiation : 49

//(4Q) Print 2 ** 5
var a = 2
var b = 5
console.log("Exponentiation :", a ** b)
// Output:-
        // Exponentiation : 32

//(5Q) Store 50 in a variable and divide by 5
var a = 50
var b = 5
console.log("Division :", a / b)
// Output:-
        // Division : 10

// (6Q) Find remainder of 45 divided by 6
var a = 45
var b = 6
console.log("Remainder :", a % b)
// Output:-
        // Remainder : 3

// (7Q) Multiply 0.5 * 8
var a = 0.5
var b = 8
console.log("Multiplication :", a * b)
// Output:-
        // Multiplication : 4

// (8Q) Subtract 200 from 75
var a = 75
var b = 200
console.log("Subtraction :", a - b)
// Output:-
        // Subtraction : -125

// (9Q) Add three numbers (10, 20, 30)
var a = 10
var b = 20
var c = 30

console.log("Addition :", a + b + c)
// Output:-
        // Addition : 60

// Find 9 % 2

var a = 9
var b = 2
console.log("Remainder :", a % b)
// Output:-
        // Remainder : 1





//             SECTION 2 – Increment / Decrement (11–25)




// (11Q)
let a = 5
console.log(a++)
console.log(a)

// Output
    // Post Increment : 5
    // Value of a after increment : 6
    
// (12Q)
let a = 5
console.log(++a)
console.log(a)
// Output
    // Pre Increment : 6
    // Value of a : 6

// (13Q)
let a = 10
let b = a++
console.log("Values of a and b :",a, b)
// Output
        // Values of a and b : 11 10
// (14Q)
let a = 1
let b = a++ + a++
console.log("Values of a and b :",a, b)

// Output
        // Values of a and b : 3 3
// (15Q)
let a = 1
let b = ++a + ++a
console.log("Values of a and b",a, b)

// Output
        // Values of a and b : 3 5
// (16Q)
let a = 3
a = a++
console.log("Values of a  :",a)

// Output
        // Values of a  : 3 
// (17Q)
let a = 3
a = ++a
console.log("Values of a  :",a)

// Output
        // Values of a  : 4
// (18Q)
// let x = 5
// let y = --x
// console.log("Values of x and y :",x, y)

// Output
        // Values of x and y : 4 4
// (19Q)
let x = 5
let y = x--
console.log("Values of x and y : ",x, y)

// Output
        // Values of x and y : 4 5
// (20Q)
let a = 2
let b = a++ + ++a + a++
console.log("Values of a and b :" ,a, b)

// Output
        // Values of a and b : 5 10

// (21Q)
let a = 4
let b = --a + a-- + --a
console.log("Values of a and b :",a, b)

// Output
        // Values of a and b : 1 7
// (22Q)
let a = 1
let b = ++a + a++ + ++a
console.log("Values of a and b :",a, b)
// Output
        // Values of a and b : 4 8
// (23Q)
let a = 5
let b = a++ + a++ + a++
console.log("Values of a and b :",a, b)
// Output
        // Values of a and b : 8 18
// (24Q)
let a = 10
a += a++
console.log("Values of a :",a)

// Output
        // Values of a : 20
// (25Q)
let a = 10
let b = ++a
console.log("Values of a and b :",a, b)  
// Output
        // Values of a and b : 1 11




            // SECTION 3 – Assignment Operators (26–35)



// (26Q)
// Use += on 10 with 5
var a = 10
a+=5
console.log("Addition Assignment :", a)
// Output
        // Addition Assignment : 15

// (27Q)

// Use -= on 20 with 8
var a = 20
a -= 8
console.log("Subtraction Assignment :", a)
// Output
        //Subtraction Assignment : 12

// (28Q)

// Use *= on 7 with 3
var a = 3
a *=7
console.log("Multiplication Assignment :", a)
// Output
        //Multiplication Assignment : 21

// (29Q)
// Use /= on 40 with 5
let a = 40
a /= 5
console.log("Division Assignment :", a)
// Output
        //Division Assignment : 8
// (30Q)
// Use %= on 25 with 4
let a = 25
a %= 4
console.log("Modulus Assignment :", a)
// Output
        // Modulus Assignment : 1
// (31Q)
let a = 5
a += 3
a *= 2
console.log("Value of a :", a) 
// Output
        // Value of a : 16
// (32Q)
let a = 10
a -= 2
a /= 4
console.log("Value of a :", a)
// Output
        // Value of a : 2
// (33Q)
let a = 8
a %= 3
console.log("Value of a :", a)
// Output
        // Value of a : 2
// (34Q)
let a = 6
a += a
console.log("Value of a :", a)
// Output
        // Value of a : 12

// (35Q)
let a = 2
a *= a += 3
console.log("Value of a :", a)
// Output
        // Value of a : 10




            // SECTION 4 – Comparison (36–45)



// (36Q)
// 5 == "5"
console.log(5=="5")
// Ouput:
        // True

// (37Q)
// 5 === "5"
console.log(5==="5")
// Output:
    // False

// (38Q)
// 0 == false
console.log(0==fasle)
// output:-
    // True

// (39Q)
// 0 === false
console.log(0===false)
// Output:
    // False

// (40Q)
// null == undefined
console.log(null == undefined)
// output:-
    // True

// (41Q)
// null === undefined
console.log(null === undefined)
// Output:
    // False
// (42Q)
// "10" > 5
console.log("10" > 5)
// output:-
    // True
// (43Q)
// "2" > "10"
console.log("2" > "10")
// output:-
    // True
// (44Q)
// true == 1
console.log(true == 1)
// output:-
    // True
// (45Q)
// true === 1
console.log(true === 1)
// Output:
    // False



                // SECTION 5 – Logical Operators (46–55)
        
// (46Q)
// true && false
console.log(true && false)
// Output:
        // False
// (47Q)
// true || false
console.log(true || false)
// Output:
        // True
// (48Q)
// false || false
console.log(false || false)
// Output:
        // False
// (49Q)
// !true
console.log(!true)
// Output:
        // False
// (50Q)
// !(5 > 2)
console.log(!(5 > 2))
// Output:
        // False
// (51Q)
// 5 > 3 && 10 > 5
console.log(5 > 3 && 10 > 5)
// Output:
        // True
// (52Q)
// 5 > 3 && 10 < 5
console.log(5 > 3 && 10 < 5)
// Output:
        // False
// (53Q)
// 5 < 3 || 10 < 5
console.log(5 < 3 || 10 < 5)
// Output:
        // False
// (54Q)
// 5 < 3 || 10 > 5
console.log(5 < 3 || 10 > 5)
// Output:
        // True
// (55Q)
// (5 > 2 && 3 > 1) || (10 < 2)
console.log((5 > 2 && 3 > 1) || (10 < 2))
// Output:
        // True



                // SECTION 6 – Ternary (56–60)


// (56Q)
// If age >= 18 print "Adult" else "Minor"
var age=Number(prompt("enter the age : "));
if (age>=18){
    console.log("Adult");
}else{
    console.log("Minor");
}
// Output
// enter the age : 18
// Adult

// (57Q)
// If marks >= 50 print "Pass" else "Fail"
var marks= Number(prompt("enter the marks :"));
if (marks>=50){
        console.log("pass")
}else{
        console.log("fail")
}
// Output
        // enter the marks :50
        // pass

// (58Q)
// If number % 2 == 0 print "Even" else "Odd"
var number = Number(prompt("enter the number :"));
if (number%2==0){
        console.log("Even Number")

}else{
        console.log("Odd Number")
}
// Output
        // enter the number :4
        // Even Number

// (59Q)
// Nested ternary for grades
var marks =  Number(prompt("enter the number : "))
if (marks>85){
        console.log("Grade A")
}
else{
        console.log("Grade B")
}
// Output:-
        // enter the number : 80
        // Grade B
// (60Q)
// Check number positive or negative using ternary
var number = Number(prompt("Enter the number: "));

if (number > 0) {
    console.log("Positive Number");
} 
else if (number < 0) {
    console.log("Negative Number");
} 
else {
    console.log("Zero");
}

// Output
        // enter the number : 2
        // Positive Number


        // SECTION 7 – String & Concatenation (61–65)


// (61Q)
// 1. Join "Hello" and "World"
let a = "Hello";
let b = "World";

console.log(a + " " + b);

// Output
        // Hello World
// (62Q)
// 2. Print full name using +
let firstNames = "Rakesh";
let lastNames = "Gokulapati";

console.log(firstNames + " " + lastNames);
// Output
        // Rakesh Gokulapati
// (63Q)
// 3. Print full name using template string
let firstName = "Rakesh";
let lastName = "Gokulapati";

console.log(`My name is ${firstName} ${lastName}`);
// Output
        // My name is Rakesh Gokulapati
// (64Q)
// 4. "10" + 5
console.log("10" + 5);
// Output
        // 105
// 5. 5 + "10"
console.log(5 + "10");
// Output
        // 510


                // SECTION 8 – Implicit Type Conversion (66–70)

// (66Q)
// "5" + 2
console.log("5" + 2);
// Output
        // 52
// (67Q)
// "5" - 2
console.log("5" - 2);
// Output
        // 3
// (68Q)
// "5" * 2
console.log("5" * 2);
// Output
        // 10
// (69Q)
// true + 1
console.log(true + 1);
// Output
        // 2
// (70Q)
// false + "1"
console.log(false + "1");
// Output
        // false1

                // SECTION 9 – Explicit Conversion (71–75)


// (71Q)
// Number("123")
console.log(Number("123"));
// Output
        // 123
// (72Q)
// Number("abc")
console.log(Number("abc"));
// Output
        // NaN
// (73Q)
// Number(true)
console.log(Number(true));
// Output
        // 1
// (74Q)
// Boolean("")
console.log(Boolean(""));
// Output
        // false
// Boolean("hello")
console.log(Boolean("hello"));
// Output
        // true


// 1. Explain difference between == and ===
//  Compares value only (does type conversion).
//  Compares value and type (no type conversion)
//  Example:
//  5 == "5"   // true
//  5 === "5"  // false

// 2. Explain difference between a++ and ++a
// a++ → Post-increment (use value first, then increase)
// ++a → Pre-increment (increase first, then use value)
// Example:
// let a = 5;
// console.log(a++); // 5
// console.log(a);   // 6

// let b = 5;
// console.log(++b); // 6

// 3. List all falsy values
//Falsy values are values that convert to false in Boolean context.
// false
// 0
// ""
// null
// undefined
// NaN

// 4. Explain why "5" - 2 works but "5" + 2 behaves differently
// "5" - 2 → JavaScript converts string to number → 3. 
// (- forces numeric conversion).
// "5" + 2 → + operator does string concatenation → "52".
// (+ can concatenate strings).

// 5. Explain why null == undefined is true
//   == (loose equality), JavaScript treats null and undefined as equal.

//    null === undefined  // false
//     Strict equality checks type, so they are different