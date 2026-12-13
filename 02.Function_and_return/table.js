console.log("This program is used to print table and help to understood about fuction work with prameter and argument");
function printTable(n,till=10){
    console.log(`\nWe are printing the table of ${n}`);
    for(let i=1;i<=till;i++){
        console.log(`${n}*${i} = ${n*i}`);
    }
}
printTable(2)
printTable(3)
printTable(4)