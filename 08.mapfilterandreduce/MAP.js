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

//map 
const result = stu.map((value) => {
    console.log(value);
});

const result1=stu.map(({name,marks})=>
{
    console.log(name.toUpperCase());
}
);
const result3=stu.map(({name,marks})=>{

      if(marks>85){
       return {name,marks,Result:"Pass"}
    }
    return {name,marks,Result:"Fail"}

}
);
console.log(result3)