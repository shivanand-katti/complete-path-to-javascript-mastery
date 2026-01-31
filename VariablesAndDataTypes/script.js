let mutable = 'This can change';
console.log(mutable);

const immutable = "This cannot change";
// let immutable = "test";
console.log(immutable);

/**
 * Data types
 * primitives and reference
 */
//1. numbers
const stars = 1000000;
const pi = 3.14;

// strings

const message = 'Hello World!';

// 3. boolean

const isBaked = false;
const isBurnt = false;

// 4. null
const reservation = null;

//5. undefined

let myNote;
console.log(mutable);

// complex data types

// objects

const person = {
    name: 'John',
    age: 4,
    car: {
       make: 'January',
       model: 'March',
       year: '2021',
    },
};

/// arrays are (special type of objects)

const movies = ['movies', 'movies'];
console.log(movies[1]);

// typeof

console.log(typeof 43);
console.log(typeof "Hello")
console.log(typeof true);

// console.log(person.car[make]); // undefined
// console.log(person.car.make); // January
console.log(person);

// statically vs dynamically typed languages
// statically typed languages - variable type is known at compile time
// dynamically typed languages - variable type is known at runtime

// operators in javaScript introduction
// Arithmetic operators
let a = 10;
let b = 5;
// == === -- != !== > < >= <= + - * / % ++ --

// Assignment operators
// = += -= *= /= %=

// Comparison operators
// == === != !== > < >= <=

// logical operators
// && || !

// type operators
// typeof instanceof
// bitwise operators
// & | ^ ~ << >> >>>

// condtional (ternary) operator
// condition ? expr1 : expr2    

// ternary operator example
let age = 18;
let canVote = (age >= 18) ? 'Yes' : 'No';
console.log(canVote);

// operator precedence
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence

// Arithmetic operator precedence
let result = 3 + 5 * 2; 
console.log('truthy' && 0 && 'test' && 999); // output: 0
console.log('falsy' || '' || null || 'hello'); // output: hello


// What does the expression evaluate to in JavaScript? !!0 


// What will be the output of the switch statement when is 'Black Widow'?


// for and while loops

for (let i = 0; i < 5; i++) {
    console.log('for loop iteration:', i);
}

for (let movie of movies) {
    console.log('movie:', movie);
}

for (let index in movies) {
    console.log('movie index:', index);
}

let count = 0;
while (count < 5) {
    console.log('while loop count:', count);
    count++;
}

// do while loop
while (false) {
    console.log('This will not be printed');
}
do {    
} while (false); // This will be executed once

// break and continue

// break example
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break;
    }
    console.log('break example i:', i);
}

// continue example
for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {

        continue;
    }
    console.log('continue example i:', i);
}

// functions

function greet(name) {
    return `Hello, ${name}!`;
}

// arrow function
const add = (x, y) => x + y;

// function expression
const multiply = function(x, y) {
    return x * y;
};

// IIFE - Immediately Invoked Function Expression
(function() {
    console.log('This is an IIFE');
})();

// function calls
console.log(greet('Alice'));
console.log(add(2, 3));
console.log(multiply(4, 5));

// scope in JavaScript
// global scope
let globalVar = 'I am global';

// function scope
function functionScope() {
    let functionVar = 'I am local to the function';
    console.log(functionVar);
}

function square(number) {
  return number * number;
}
const result1 = square(5); // 

// Declaring and invoking the function
// function declaration

function name(params){};

// function expression
let name = function(params){};

// arrow function expression
const name = (params) => {};

// Immediately Invoked Function Expression (IIFE)
(function(){})();

// examples

function addNumbers(a, b) {
    return a + b;
}

// function call
const sum = addNumbers(3, 4);
console.log('Sum:', sum);

// arrow function example
const subtractNumbers = (a, b) => a - b;
const difference = subtractNumbers(10, 5);
console.log('Difference:', difference);

// IIFE example
const sayHi = (name) => {
    console.log(`Hi, ${name}!`);
}

const greeting = sayHi('Bob');
console.log(greeting);

// scope examples

// function return

const addition = (a, b) => {
    return a + b;
}

const sum1 = addition(2, 3);
console.log('Addition Result:', sum1);

const returnBoolean = () => {
    return true; // returns true
    return false; // unreachable code
}

const boolResult = returnBoolean(); 
console.log('Boolean Result:', boolResult);