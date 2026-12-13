let name = "Raghav";
let emptyName = "";
let age = 0;
let value = null;
let isStudent = false;

console.log(Boolean(name));
console.log(Boolean(emptyName));
console.log(Boolean(age));
console.log(Boolean(value));
console.log(Boolean(isStudent));

if (name) {
    console.log("Name is available");
} else {
    console.log("Name is empty");
}

if (age) {
    console.log("Age is available");
} else {
    console.log("Age is zero");
}
