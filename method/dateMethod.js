console.log(Date());
console.log(Date.now());
console.log(new Date());
let today = new Date();

let yesterday = new Date(today.getTime() + 86400000);

console.log(today);
console.log(yesterday);
console.log(new Date().getDate());
console.log(new Date().getDay());
console.log(new Date().getMonth());
console.log(new Date().getMinutes());
console.log(new Date().toLocaleDateString());
console.log(new Date().toDateString());
console.log(new Date().toLocaleTimeString());
