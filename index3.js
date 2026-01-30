/*
Electricity Bill :
- First 100 kwh at 0.75 rest at 1.20
- Optional Service fee 5 EGP
- Add 14% VAT
*/

let totalKWH = +prompt(`Enter Total of kwh : `),
  first = 100,
  firstKwh = 0.75,
  rest = 1.2,
  optionalService = 5,
  totalPrice = 0;

console.log(`Total kwh = ${totalKWH}`);

if (totalKWH > first){
    totalPrice = first * firstKwh;
    totalKWH -= first;
    console.log(`First 100 kwh Price = ${totalPrice}`);
    let restPrice = totalKWH * rest;
    totalPrice += restPrice;
    console.log(`Rest kwh Price = ${restPrice}`);
} else if (totalKWH > 0 && totalKWH <= 100){
    totalPrice = totalKWH * firstKwh;
    console.log(`Total kwh Price = ${totalPrice}`);
}

let q_Optional = confirm(`Do you want Optional Service ?`);
if (q_Optional){
    console.log(`Optional Service Price = ${optionalService}`);
    totalPrice += optionalService;
}

let vat = (14 / 100) * totalPrice;
totalPrice += vat;
console.log(`VAT = ${vat}
Total kwh Price = ${totalPrice}`);