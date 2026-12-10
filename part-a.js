//`part-a.js` :קובץ
//א1

// function capitalize(word) {
// const firstword=word.charAt(0).toUpperCase();
// const lastword=word.slice(1).toLowerCase();
// return firstword+lastword
// }

// function reverseText(text) {
//   let word = "";
//   for (const char of text) {
//     word = char + word;
//   }
//   return word;
// }
// function getUserName(email) {
//   const Index = email.indexOf("@");
//   return email.slice(0, Index).toLowerCase();
// }
// console.log(capitalize("hello"));
// console.log(reverseText("shalom"));
// console.log(getUserName("Rachel.Cohen@mail.com"));

//א2

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
let max = 0;
let min = 7;
let sum = 0;

for (let i = 1; i <= 5; i++) {
  const roll = randomBetween(1, 6);
  console.log("הטלה " + i + ":", roll);

  max = Math.max(max, roll);
  min = Math.min(min, roll);
  sum += roll;
}
const avg = Math.round((sum / 5) * 100) / 100;
console.log(`הגבוה ביותר: ${max}, הנמוך ביותר: ${min} ו- ממוצע: ${avg}`);