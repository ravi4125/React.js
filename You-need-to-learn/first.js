// React JS Essentials- Everything you need to learn

// Array, Objects, Destructuring, import and export
// map, filter, arrow, funcs (implicit return) spread operator

// immutable vs mutable

// var arr = [1, 2, 3];
// var arr2 = arr;

// const ans = arr2.pop();
// console.log(ans); // 3
// console.log(arr); // [1, 2]

// react js mein aapko ek state naam ki cheej milegi us bande ko aap mutate nahi karsakte matlab ki directly uski value nahi hata ya jod sakte

// var state = [1, 2, 3];
// state.pop(); // not possible in react js

// state ko immutable way mein kaise update karein

// var state = [1, 2, 3, 4]
// // state.pop() // not use
// state = [1, 2, 3] // is working

// ==================================== spread operator

// var arr = [1, 2, 3, 4];
// // var arr2 = arr // not use in react js

// var copy = [...arr];
// console.log(copy); // [1, 2, 3, 4]
// copy.pop();
// console.log(copy); // [ 1, 2, 3 ]

// ====================================

// var state = { name: "ravi", age: 21 };
// // state.name = "harshita"; // not use in react js

// var copy = { ...state };
// copy.name = "harshita";
// console.log(copy); // { name: 'harshita', age: 21 }

// state = copy;
// console.log(state); // { name: 'harshita', age: 21 }

// ==================================== Destructuring

// var obj = { name: "ravi", age: 21 };
// obj.age; // not proper
// const { age } = obj;
// console.log(age);

// =========

// var obj = {
//   name: "ravi",
//   social: {
//     facebook: {
//       first: "ravi",
//       sec: "panchal",
//     },
//   },
// };

// const { sec } = obj.social.facebook;
// console.log(sec); // panchal

// ===========

// var obj = [12, function () {}];

// var [first, sec] = obj;
// console.log(first); // 12
// console.log(sec); // function

// var obj = [12, function () {}, 13];

// var [first, , sec] = obj;
// console.log(sec); // 13

// ==================================== import export

// hum log component bannate hai, component matlab page ka hissa, navbar, sidebar, cart, langing, second, ab dikkat ye aati hai ki har hissa alag alag main rakhate hai, to inko last mein jodna bhi padta hai, jodne ke liye use hota hai import and export

// navbar -> export
// sidebar -> export
// cart -> export

// main -> import navbar, sidebar, cart

// function cart() {}
// export default cart;

// export function navbar(){}

// ==================================== Arrow function

// function abcd() {}

// const abcd = () => {
//   console.log("abcd");
// };
// abcd();

// ===========

// const abcd = (val) => {
// const abcd = (val) => { // only ek perameter hoy to () hatay sakay
//   console.log(val);
// };
// abcd("ravi");

// ===========

// const abcd = () => 12;
// console.log(abcd() + 1); // 13

// const hello = () => {
//   return "Ravi";
// };
// console.log("Hello " + hello()); // Hello Ravi

// ===========

// const obj = () => ({
//   name: "ravi",
//   age: 21,
// });
// console.log(obj()); // { name: 'ravi', age: 21 }

// ==================================== map filter

// map filter -> dono hii array pr chalte hai, aur dono kaa kaam hai array pr kuch perform karna and "ek naya array return karna"

// map -> har element pr kuch karo and naye array mein rakho
// foreach k andar aata hai function and function k andar aata hai value

// var arr = [1, 2, 3, 4, 5];
// const ans = arr.map((val) => val * 2);

// arr.map((val) => {
//   return val * 2; // map k andar return krne k wajah se hi elements naye array mein place hote hai
// });

// console.log(ans); // [ 2, 4, 6, 8, 10 ]

// state ek array hai usmein numbers hai and aapko har number ko +1 karna hai

// var state = [1, 2, 3, 4, 5];

// const ans = state.map((elem) => {
//   return elem + 1;
// });
// console.log(ans); // [ 2, 3, 4, 5, 6 ]
// state = ans;
// console.log(state); // [ 2, 3, 4, 5, 6 ]

// ek array hai sare numbers jo ki 5 se bade ho unko 5 jod dena and baki number waise k waise return karo naye array main

// var arr = [11, 12, 5, 4, 8, 5, 6, 95, 20];

// const ans = arr.map((elem) => (elem > 5 ? elem + 5 : elem));
// console.log(ans); // [16, 17, 5, 4, 13, 5, 11, 100, 25]

// map filter mein ek hi farak hai, map saare bande lautata hai matlab ki count kam nai hoga filter bando ko kam kar skta hai

// jab original array ka size kam na karna ho to waha map use hota haii
// jab original array ka size kam karna ho to waha filter use hota haii

// ek array main se saare wo nums hata do jo kii 5 se chhote hai

// var arr = [1, 2, 3, 4, 5, 6];

// const ans = arr.filter((elem) => elem > 4);
// console.log(ans); // [ 5, 6 ]

// ===========

// var obj = [
//   { name: "ravi", gender: "male" },
//   { name: "harshita", gender: "female" },
//   { name: "nidhi", gender: "female" },
// ];

// const ans = obj.filter((elem) => elem.gender == "male");
// console.log(ans); // [ { name: 'ravi', gender: 'male' } ]

// ===========

// var products = [
//   { pro: "iphone", price: 120000 },
//   { pro: "samsung", price: 85000 },
//   { pro: "ipad", price: 45000 },
//   { pro: "munch", price: 5 },
// ];

// const ans = products.filter((elme) => elme.price < 20);
// console.log(ans); // [ { pro: 'munch', price: 5 } ]
