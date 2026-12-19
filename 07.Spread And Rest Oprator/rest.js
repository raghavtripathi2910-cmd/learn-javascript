let mobile={
    "Brand":"Vivo",
    "Model":"Y99",
    "Price":32999,
}
let{Brand,...rest}=mobile;
console.log(Brand,rest)

console.log("\nProgram Using ...rest")
function sumOfNum(...all){
    sum=0;
    all.forEach((val)=>sum+=val)
    return sum 
}
let result=sumOfNum(1,2,3,4)
console.log(result)