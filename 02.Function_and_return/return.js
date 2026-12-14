console.log("This program help us to understood about return ")
function usdToInr(usd) {
    const Inr = usd * 92.40;
    return Inr.toFixed(2);
}
function usdToInrString(usd, rupp) {
    const str = `$${usd}=₹${rupp} `;
    return str;
}
let usd = 13;
let rupp = usdToInr(usd);
let string = usdToInrString(usd, rupp);
console.log(string);