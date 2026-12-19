let student ={
    "name":"Raghav",
    "course":"B.C.A.(Hon.)",
    "add":"Nagaradang"
}
console.log(student.name);  //Acess value by using dot notatation
console.log(student["add"]) //Printing value using Bracket notation

// function inside obj

student.printname=function(){
    console.log(this.name)
}
student.printname();



console.log("For in loop for printing Student details:\n ")
for (keys in student){
    value =student[keys];
    console.log(`${keys}=${value}`)

}



