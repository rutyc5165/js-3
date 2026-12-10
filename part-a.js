//`part-a.js` :קובץ
//א1
function capitalize(word) {
const firstword=word.charAt(0).toUpperCase();
const lastword=word.slice(1).toLowerCase();
return firstword+lastword
}

function reverseText(text) {
  let word = "";
  for (const char of text) {
    word = char + word;
  }
  return word;
}
function getUserName(email) {
  const Index = email.indexOf("@");
  return email.slice(0, Index).toLowerCase();
}
console.log(capitalize("hello"));
console.log(reverseText("shalom"));
console.log(getUserName("Rachel.Cohen@mail.com"));

