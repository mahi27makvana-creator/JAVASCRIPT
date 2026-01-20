// // var,let and const ---line by line comparison
// // var (ESS)
// var a = "temp";
// var _123 = "hello";
// var $123 = "hello";
// // let
// let temp = "abc";
// // const
// const temp_const = "hello worlds !!"

// // declaration and initialization
// var d; // declare
// var d = 12; // declare and intialization for first time
// // var add value into window
// // var is function scoped
// // var can be redeclared and reassinged
// d = 24; // reassign
// var d = "hello" // redeclare
// // temp_const = "hello";

// //scop (global.....block........functional)
// // let e = 23; //global
// // console.log(e)
// // {
// //     let e = 25; //block
// // }
// // function abc() {
// //     let e = 30; //functional
// //     console.log("functional scope " + e);
// // }
// // abc();
// // console.log(e);

// // var
// // var f = 10; //global
// // console.log("global scope " + f);
// // {
// //     var f = 20; //block
// //     console.log("block scope " + f);
// // }
// // function aab() {
// //     var f = 30; //functional
// //     console.log("functional scope " + f);
// // }
// // aab();
// // console.log(f);

// // Temoral Dead Zone (TDZ)
// // TDZ not working on var
// console.log(temp_b);
// var temp_b = 30; // on var there is no TDZ

// let j = 15;
// console.log(j);

// //Hoisting Imapact
// // Hoisting ---> when your create a variable into js that break into two part first is declare part that go to up and there initialization part thaat go down
// var temp_d = 12;
// // var temp_d; -->undefined; -->that go to up
// //temp_d = 12; --> that go to to down (means stuck into line 60)
// // if you use console.log before initialization that give undefined;
// let temp_d_let = 24;
// //let variable not use before initialization 
// //if you use console.log before initialization that give you error; 
// //Hoisting Impace on var, lety, count
// /*
// var --> hoist --> undefined
// let --> hoist --> error
// const --> hoist --> error
// */



//EXAMPLE 1
let nm = "name";
console.log(nm);
// Error : Cannot access 'nm' before initialization
// Solution  : you can access 'nm' after initialization

//EXAMPLE 2
console.log(b);
var b = "username";

// Error : undefined
// Solution  : you can access 'b' after initialization

//EXAMPLE 3
var x = 1;
{
    var x = 2;
}
console.log(x);
// Answer : 2

//EXAMPLE 
let a = 10;
{
    let a = 20;
    console.log("inside:", a);
}
console.log("outside:", a);
/* Answer : inside: 20 
            outside: 10 
*/

//EXAMPLE 5
const person = { name: "demo" };
person.name = "user";
person = {};

on


