let student ={
    "name":"Raghav",
    "course":"B.C.A.(Hon.)",
    "add":"Nagaradang"
}
let {name,course,add:address}=student;
console.log(address)
console.log(name)

for ([key,value] of Object.entries(student)){
    console.log(`${key}=${value}`)
}