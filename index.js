// -month 350
// - number of month ?
// -Discount +6 month (10%) +12 month (15%)
// -Add Personal training ? => 200 egb
// -Add VAT 14%

let finalPrice = 0,
  monthly = 350,
  months = +prompt(`Enter Number Of Month : `),
  totalMonths = months * monthly,
  personalTraining = 200;

// Number of month
console.log(`Monthly = ${monthly}.
Your Months = ${months} * ${monthly} = ${totalMonths}.`);
finalPrice += totalMonths;

// Discount
if (months >= 6 && months < 12) {
  let dis = (10 / 100) * finalPrice;
  finalPrice -= dis;
  console.log(`Have a Discount = -${dis}.`);
} else if (months >= 12) {
  let dis = (15 / 100) * finalPrice;
  finalPrice -= dis;
  console.log(`Have a Discount = -${dis}.`);
} else {
  console.log(`You are not a member.`);
}

// Personal Training
let q_PersonalTraining = confirm(`Do You Want Add a Personal Training ?`);
if (q_PersonalTraining){
    finalPrice += personalTraining;
    console.log(`Personal Training = ${personalTraining}.`);
}

// Vat
let vat = (14 / 100) * finalPrice;
finalPrice += vat;
console.log(`VAT = ${vat}.`);

// Total Price
console.log(`Total = ${finalPrice}.`);