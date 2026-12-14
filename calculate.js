import { cart } from "./cart.js";
export function totalPrice(cart) {
  const subtotal = document.getElementById("subtotal");
  const discountAmt = 10000;
  const discount = document.getElementById("discount");
  let finalPrice = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );
  let grandTotal = finalPrice - (finalPrice * 0.10);
  const grandTotalContainer = document.getElementById("grand-total")
  subtotal.innerText = finalPrice.toLocaleString();
  discount.innerText =
    finalPrice >= discountAmt
      ? `- ₹${finalPrice * 0.1}`
      : 0;
  grandTotalContainer.innerText = `₹${grandTotal.toLocaleString()}`;
}

const invoiceContainer = document.getElementById("invoice-container");

function priceSummary(totalPrice, cart) {}
