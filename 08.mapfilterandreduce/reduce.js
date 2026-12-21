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

const total =stu.reduce((acc,curval)=>{
    return acc+curval.marks;
},0);
console.log(total)