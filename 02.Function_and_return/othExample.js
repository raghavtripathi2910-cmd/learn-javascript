function calculateTP(price,quanitity){
    return total=price*quanitity
}
TP=calculateTP(100,3)
console.log("TOtal price =",TP);


let multiplactionON =  n => {
    for (let i=1;i<=10;i++){
        n*=i;
    }
    return n;
}
let multi=multiplactionON(3)
console.log(multi);


