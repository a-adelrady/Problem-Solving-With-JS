/*
Online Checkout :
- Enter Item Price
- Quantity
- Free Shipping if Subtotal >= 1000 Other 60
- Apply Coupon ...% discount if available
- Add 14% VAT
*/

//calce items and quantity
let itemPrice = +prompt(`Enter Item Price : `),
  quantity = +prompt(`Quantity : `),
  subTotal = itemPrice * quantity;
console.log(`Item Price = ${itemPrice}
Quantity = ${quantity}
Total itme price = ${subTotal}`);

// Free shipping
if (subTotal >= 1000 && subTotal > 0) {
  let shipping = 0;
  console.log(`Shipping = ${shipping}`);
  subTotal += shipping;
} else {
  let shipping = 60;
  console.log(`Shipping = ${shipping}`);
  subTotal += shipping;
}

// Apply coupon
let coupon = confirm(`Do you have a coupon ?`);
if (coupon) {
  let discount = +prompt(`Your Discount is ......%`);
  discount = (discount / 100) * subTotal;
  subTotal -= discount;
  console.log(`Discount = -${discount}`);
}

// Vat
let vat = (14 / 100) * subTotal;
subTotal += vat;
console.log(`VAT = ${vat}
Total Price = ${subTotal}`);
