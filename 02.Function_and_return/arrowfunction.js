console.log("Three types of arrow function \n");

const firstType=name=>{ //without pranthisis single pra
    console.log("Hello",name);
}

const secondType=(name)=>console.log("Hello",name);
    
const thirdType=name=>`hii,${name}`;

firstType("Raghav");
secondType("Raghav");
console.log(thirdType("Raghav"));


