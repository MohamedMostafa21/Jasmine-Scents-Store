// ===========================
// LocalStorage Utilities
// ===========================

const STORAGE_KEYS = {
  USERS: "yasmin_users",
  CURRENT_USER: "yasmin_current_user",
  CART: "yasmin_cart",
};

// --- Users ---
const getUsers = () => {
  const data = localStorage.getItem(STORAGE_KEYS.USERS);
  return data ? JSON.parse(data) : [];
};

const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

const findUser = (email) => {
  const users = getUsers();
  return users.find((u) => u.email === email);
};

// --- Current User (Session) ---
const getCurrentUser = () => {
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
};

const setCurrentUser = (user) => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
};

const logoutUser = () => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

// --- Cart ---
const getCart = () => {
  const data = localStorage.getItem(STORAGE_KEYS.CART);
  return data ? JSON.parse(data) : [];
};

const saveCart = (cart) => {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
};

const addToCart = (product, quantity = 1) => {
  const cart = getCart();
  const existingIndex = cart.findIndex((item) => item.id === product.id);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: product.size,
      quantity,
    });
  }

  saveCart(cart);
  return cart;
};

const removeFromCart = (productId) => {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
  return cart;
};

const updateCartQuantity = (productId, quantity) => {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
  }
  return cart;
};

const getCartCount = () => {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
};

const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

const clearCart = () => {
  localStorage.removeItem(STORAGE_KEYS.CART);
};

export {
  getUsers,
  saveUser,
  findUser,
  getCurrentUser,
  setCurrentUser,
  logoutUser,
  getCart,
  saveCart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  getCartCount,
  getCartTotal,
  clearCart,
};
