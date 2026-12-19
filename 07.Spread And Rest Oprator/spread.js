let color =["Red","Green","Blue"];
color1=color;
color2=[...color];
color.push("Pink");
console.log(color);
console.log(color1);
console.log(color2);

console.log("\n")
let mobile={
    "Brand":"Vivo",
    "Model":"Y99",
    "Price":32999,
}

mobile.color="pink";

mobile1=mobile;
mobile2={...mobile,Ccolor:"red"};
console.log(mobile);
console.log(mobile1);
console.log(mobile2);