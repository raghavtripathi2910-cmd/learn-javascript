console.log("Adding and removing Methoda. \n");

let days=["Monday","Tuesday","Wednesday",'Thursday',"Friday","Saturday","Sunday"];
// Remove last element 
days.pop()
console.log(days);

days.unshift("Sunday")  // Add element at starting point
console.log(days);

days.shift() // Remove element from the start position
console.log(days);

days.push("Sunday") //Add element at ending position 
console.log(days);


console.log("Other imp methods \n");

console.log(days.slice(0,4));  // immutable 

days.splice(0,3);
console.log(days);
console.log(days.includes("Sunday"));
console.log(days.indexOf("Sunday"));
console.log(days.indexOf("sunday"));



console.log(days.find(day=>day==="Sunday"))
console.log(days.some(day=>day==="Sunday"))
console.log(days.sort())
// console.log(days.sort((a, b) => a - b))  working on number for desanding
console.log(days.sort((a, b) => b.localeCompare(a)))

console.log("\nFlatter.");
let arr=[1,23,[1,2,[3,4]]];
console.log(arr.flat());
console.log(arr.flat(Infinity));
