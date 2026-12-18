let stu = ["raghav", "Riya", "Ronit", "Ruhan", "janvi"];
console.log(stu);
console.log(stu[1]); //Printing bassed on index 
for (let i = 0; i < stu.length; i++) {
    console.log(stu[i]);
}
// Nested array 
console.log("\nNow ! We are learning about nested array")
let stuWithRoll = [
    ["Raghav", 17],
    ["Ronit", 11,],
    ["Ruhan", 15]
];
for( let i=0;i<stuWithRoll.length;i++){
    let name = stuWithRoll[i][0];
    rollNum = stuWithRoll[i][1];
    console.log(`Roll number of ${name} = ${rollNum}`); 
}
