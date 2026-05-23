export const INITIAL_PRODUCTS = [
  { 
    id: 101, 
    name: 'Aether Lounge Chair', 
    price: 1250, 
    category: 'Furniture',
    description: 'A masterpiece of ergonomic design and aesthetic minimalism. Crafted with premium materials for ultimate comfort.',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: 102, 
    name: 'Obsidian Side Table', 
    price: 450, 
    category: 'Furniture',
    description: 'Sleek, dark, and perfectly proportioned. This side table adds a touch of modern sophistication to any room.',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: 103, 
    name: 'Luminary Floor Lamp', 
    price: 890, 
    category: 'Lighting',
    description: 'Cast a warm, ambient glow with this sculptural lighting piece. A perfect blend of form and function.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600'
  },
  { 
    id: 104, 
    name: 'Prism Glass Vase', 
    price: 120, 
    category: 'Decor',
    description: 'Geometric elegance captured in hand-blown glass. Ideal for displaying minimal floral arrangements.',
    image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 105,
    name: 'Zenith Wall Mirror',
    price: 670,
    category: 'Decor',
    description: 'A circular statement piece that expands space and light. Minimalist frame with antique brass finish.',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 106,
    name: 'Terra Ceramic Set',
    price: 280,
    category: 'Kitchen',
    description: 'Hand-thrown stoneware with a matte basalt glaze. Set of 4 plates and bowls.',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600'
  }
];

export const INITIAL_USERS = [
  { name: 'Sarah Jenkins', email: 'sarah@example.com', password: 'user123', role: 'user' },
  { name: 'Michael Chen', email: 'michael@example.com', password: 'user123', role: 'user' },
  { name: 'Elena Rodriguez', email: 'elena@example.com', password: 'user123', role: 'user' }
];

export const INITIAL_ORDERS = [
  {
    id: 1001,
    email: 'sarah@example.com',
    total: 1700,
    date: '5/12/2026',
    status: 'Completed',
    items: [
      { id: 101, name: 'Aether Lounge Chair', price: 1250, image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=600' },
      { id: 102, name: 'Obsidian Side Table', price: 450, image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600' }
    ]
  },
  {
    id: 1002,
    email: 'michael@example.com',
    total: 890,
    date: '5/18/2026',
    status: 'Processing',
    items: [
      { id: 103, name: 'Luminary Floor Lamp', price: 890, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600' }
    ]
  },
  {
    id: 1003,
    email: 'elena@example.com',
    total: 1070,
    date: '5/20/2026',
    status: 'Processing',
    items: [
      { id: 105, name: 'Zenith Wall Mirror', price: 670, image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=600' },
      { id: 106, name: 'Terra Ceramic Set', price: 400, image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600' }
    ]
  }
];

export const initStorage = () => {
  const products = localStorage.getItem('products');
  if (!products || JSON.parse(products).length === 0) {
    localStorage.setItem('products', JSON.stringify(INITIAL_PRODUCTS));
  }

  const users = localStorage.getItem('users');
  if (!users || JSON.parse(users).length === 0) {
    localStorage.setItem('users', JSON.stringify(INITIAL_USERS));
  }

  if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
  }

  const orders = localStorage.getItem('orders');
  if (!orders || JSON.parse(orders).length === 0) {
    localStorage.setItem('orders', JSON.stringify(INITIAL_ORDERS));
  }
};

export const getProducts = () => JSON.parse(localStorage.getItem('products') || '[]');
export const setProducts = (products) => localStorage.setItem('products', JSON.stringify(products));

export const getUsers = () => JSON.parse(localStorage.getItem('users') || '[]');
export const setUsers = (users) => localStorage.setItem('users', JSON.stringify(users));

export const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
export const setCart = (cart) => localStorage.setItem('cart', JSON.stringify(cart));

export const getOrders = () => JSON.parse(localStorage.getItem('orders') || '[]');
export const addOrder = (order) => {
  const orders = getOrders();
  orders.push({ ...order, id: Date.now(), date: new Date().toLocaleDateString() });
  localStorage.setItem('orders', JSON.stringify(orders));
};

export const getCurrentUser = () => JSON.parse(localStorage.getItem('currentUser') || 'null');
export const setCurrentUser = (user) => localStorage.setItem('currentUser', JSON.stringify(user));

export const logout = () => {
  localStorage.removeItem('currentUser');
};

export const loginUser = (email, password) => {
  const users = getUsers();
  return users.find(u => u.email === email && u.password === password) || null;
};

export const signupUser = (userData) => {
  const users = getUsers();
  if (users.find(u => u.email === userData.email)) return null;
  users.push(userData);
  setUsers(users);
  return userData;
};
