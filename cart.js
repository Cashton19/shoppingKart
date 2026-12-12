export let products = [
  { id: 102, name: "Phone", price: 25000, stock: 10, category: "Electronics" },
  { id: 104, name: "Watch", price: 5000, stock: 15, category: "Fashion" },
  { id: 101, name: "Laptop", price: 55000, stock: 5, category: "Electronics" },
  { id: 103, name: "Shoes", price: 3000, stock: 20, category: "Fashion" },
  {
    id: 105,
    name: "Headphones",
    price: 2000,
    stock: 8,
    category: "Electronics",
  },
];

export let productImages = [
  {
    id: 101,
    link: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  }, // Laptop
  {
    id: 102,
    link: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
  }, // Phone
  {
    id: 103,
    link: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  }, // Shoes
  {
    id: 104,
    link: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  }, // Watch
  {
    id: 105,
    link: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  }, // Headphones
];

export let cart = [];

let productToAdd = 101;
/**
 *
 * @param {object} cart - this is the sequence
 * "id: selectedItem.id,
 *  name: selectedItem.name,
 *  category: selectedItem.category,
 *  price: selectedItem.price,
 *  quantity: quantity"
 * @param {number} productToAdd - The Product ID
 * @param {number} quantity - Always an Integer
 * @returns cart object
 */
export function addProduct(cart, productToAdd, quantity) {
  let selectedItem = products.find((product) => product.id === productToAdd);

  if (selectedItem === undefined) return "Product does not exist";
  if (selectedItem.stock === 0) return "Product not Available";
  if (quantity <= 0 || !Number.isInteger(quantity)) return "Invalid Quantity";
  if (selectedItem.stock < quantity)
    return `Only ${selectedItem.stock} items Available`;

  selectedItem.stock -= quantity;

  if (cart.some((product) => product.id === selectedItem.id)) {
    cart.forEach((product) => {
      if (product.id === selectedItem.id) {
        product.quantity += quantity;
      }
    });
  } else {
    cart.push({
      id: selectedItem.id,
      name: selectedItem.name,
      category: selectedItem.category,
      price: selectedItem.price,
      quantity: quantity,
    });
  }
  const emptyCart = document.getElementById("empty-cart");
  if (emptyCart) {
    emptyCart.classList.add("hidden")
  }
}

let productToRemove = 101;
/**
 *
 * @param {object} cart - this is the sequence
 * "id: selectedItem.id,
 *  name: selectedItem.name,
 *  category: selectedItem.category,
 *  price: selectedItem.price,
 *  quantity: selectedItem.quantity"
 * @param {number} productToRemove - The Product ID
 * @returns cart object. Only Use after using .addProduct() else function will return does not exist
 */
export function removeProduct(cart, productToRemove) {
  let selectedItem = cart.find((product) => product.id === productToRemove);

  if (selectedItem === undefined) return "Product does not exist";

  products.forEach((product) =>
    product.id == productToRemove
      ? (product.stock += selectedItem.quantity)
      : null,
  );

  let index = cart.findIndex((product) => product.id === productToRemove);
  cart.splice(index, 1);
  const emptyCart = document.getElementById("empty-cart");
if (cart.length === 0) {
  emptyCart.classList.remove("hidden")
}
  
}

