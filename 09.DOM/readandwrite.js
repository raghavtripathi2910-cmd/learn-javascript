const h1=document.querySelector("h1");
console.log("Read\n")
const h=h1.innerHTML;
const h2=h1.textContent;
console.log(h);
console.log(h2);

console.log("Write");
h1.innerHTML="<div>hello ji kaise ho ap</div>";
h1.textContent = "Hello friends";
console.log(h1.innerHTML);
console.log(h1.textContent);