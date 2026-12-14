import {
  cart,
  products,
  productImages,
  addProduct,
  removeProduct,
} from "./cart.js";
import { totalPrice } from "./calculate.js";

let categoryFilter = document.getElementById("category-filter");
let productsContainer = document.getElementById("products-container");

const allProducts = products.map((product) => {
  let match = productImages.find((image) => image.id === product.id);
  return { ...product, ...match };
});
const electronicProducts = allProducts.filter(
  (product) => product.category.toLowerCase() === "electronics",
);
const fashionProducts = allProducts.filter(
  (product) => product.category.toLowerCase() === "fashion",
);

function redenerCard(products) {
  productsContainer.innerHTML = "";
  products.forEach((product) => {
    productsContainer.innerHTML += `
        <div class="max-w-xs bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          <img class="w-full h-48 object-cover" src="${product.link}" alt="${product.name}Img" />
          <div class="p-4 space-y-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">${product.category}</span>
            <h3 class="text-lg font-bold text-gray-900">${product.name}</h3>
            <p class="text-lg font-bold text-blue-600">${product.price}</p>
            <p class="text-sm ${product.stock === 0 ? "text-red" : "text-emerald"}-600">${product.stock === 0 ? "Product Unavailable" : product.stock}</p>
            <button
             class="w-full mt-2 py-2 px-4 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold rounded-lg transition"
             data-id = ${product.id}
              ${product.stock === 0 ? "disabled" : ""}>
              Add to Cart
            </button>
          </div>
        </div>
        `;
  });
}

redenerCard(allProducts);

const sortProducts = document.getElementById("sort-products");

categoryFilter.addEventListener("change", (event) => {
  sortProducts.value = "";
  if (event.target.value.toLowerCase() === "all") {
    redenerCard(allProducts);
  }
  if (event.target.value.toLowerCase() === "electronic") {
    redenerCard(electronicProducts);
  }
  if (event.target.value.toLowerCase() === "fashion") {
    redenerCard(fashionProducts);
  }
});

let productByCategory = {
  allProducts,
  electronicProducts,
  fashionProducts,
};

sortProducts.addEventListener("change", (event) => {
  if (event.target.value.toLowerCase() === "low-high") {
    let lowHigh = productByCategory[
      categoryFilter.value.toLowerCase() + "Products"
    ].toSorted((a, b) => a.price - b.price);
    redenerCard(lowHigh);
  }
  if (event.target.value.toLowerCase() === "high-low") {
    let highLow = productByCategory[
      categoryFilter.value.toLowerCase() + "Products"
    ].toSorted((a, b) => b.price - a.price);
    redenerCard(highLow);
  }
});

const cartContainer = document.getElementById("cart-container");

function displayCart(cart) {
  cartContainer.innerHTML = "";
  document.getElementById("cart-count").innerText = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  document.getElementById("cart-items-count").innerText = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  cart.forEach((product) => {
    cartContainer.innerHTML += `
    <tr class="border-b hover:bg-gray-50">
    <td class="p-4">
    <div class="flex items-center gap-3">
    <span class="font-medium text-gray-800">
    ${product.name}
    </span>
    </div>
    </td>
    <td class="p-4 text-gray-600">₹${product.price}</td>
    <td class="p-4">
    <span class="px-3 py-1 bg-gray-100 rounded-lg"> ${product.quantity} </span>
                  </td>
                  <td class="p-4 font-medium text-gray-800">${product.price * product.quantity}</td>
                  <td class="p-4">
                    <button
                    class="text-red-500 hover:text-red-700 font-medium cursor-pointer"
                    data-id="${product.id}"
                    >
                    Remove
                    </button>
                    </td>
                    </tr>
                    `;
  });
}

const checkoutBtn = document.getElementById("checkout-btn");
const invoiceContainer = document.getElementById("invoice-container");
function generateInvoice(totalPrice, cart) {
  let grandTotal = totalPrice(cart);
  invoiceContainer.innerHTML = invoiceContainer.innerHTML = cart
    .map(
      (product) => `
  <tr class="border-b">
    <td class="py-4 font-medium">${product.name}</td>
    <td class="py-4">${product.quantity}</td>
    <td class="py-4">₹${product.price}</td>
    <td class="py-4 font-semibold">
      ₹${product.price * product.quantity}
    </td>
  </tr>
`,
    )
    .join("");
}

const cheapestProduct = document.getElementById("cheapest-product");
const cheapestPrice = document.getElementById("cheapest-price");
const expensiveProduct = document.getElementById("expensive-product");
const expensivePrice = document.getElementById("expensive-price");
const stockStatus = document.getElementById("stock-status");
function productAnalytics(cart) {
  if (cart.length === 0) {
    cheapestPrice.innerText = "₹0";
    cheapestProduct.innerText = "--";
    expensivePrice.innerText = "₹0";
    expensiveProduct.innerText = "--";
    stockStatus.innerText = "Empty Cart";
    return;
  }

  let cheapPrice = cart.reduce(
    (min, product) => min.price < product.price ? min : product,
    cart[0]
  );

  let maxPrice = cart.reduce(
    (max, product) => max.price > product.price ? max : product,
    cart[0]
  );

  cheapestPrice.innerText = `₹${cheapPrice.price}`;
  cheapestProduct.innerText = cheapPrice.name;

  expensivePrice.innerText = `₹${maxPrice.price}`;
  expensiveProduct.innerText = maxPrice.name;

  stockStatus.innerText = cart.length;
}


const topProducts = document.getElementById("top-products");

function displayTopProducts(products) {
  const topThree = products
    .toSorted((a, b) => b.price - a.price)
    .slice(0, 3);

  topProducts.innerHTML = topThree.map((product, index) => `
    <div class="border rounded-xl p-5">
      <p class="text-sm text-gray-500">Rank #${index + 1}</p>

      <h3 class="text-lg font-bold mt-2">${product.name}</h3>

      <p class="text-blue-600 font-semibold mt-2">
        ₹${product.price}
      </p>

      <p class="text-sm text-gray-500 mt-1">
        Stock: ${product.stock}
      </p>
    </div>
  `).join("");
}

displayTopProducts(products)

checkoutBtn.addEventListener("click", (event) => {
  generateInvoice(totalPrice, cart);
});

productsContainer.addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;
  let clickedId = Number(event.target.dataset.id);
  addProduct(cart, clickedId, 1);
  displayCart(cart);
  totalPrice(cart);
  productAnalytics(cart)
});

cartContainer.addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;
  let clickedId = Number(event.target.dataset.id);
  const index = cart.findIndex((product) => product.id === clickedId);
  if (index !== -1) {
    removeProduct(cart, clickedId);
    displayCart(cart);
    totalPrice(cart);
    productAnalytics(cart)
  }
});



displayCart(cart);
console.log(cart);
console.log(products);
