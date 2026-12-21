const stu = [
    {
        name: "Raghav",
        marks: 89
    },
    {
        name: "Suraj",
        marks: 93
    },
    {
        name: "Riya",
        marks: 82
    }
]
const passStu=stu.filter((value)=>{
    const {name,marks}=value;
    if(marks>85){
        return stu
    }
})
console.log(passStu);