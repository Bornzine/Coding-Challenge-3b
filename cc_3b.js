
let inventory = [
  { sku: "SKU-001", name: "Eco Bottle", price: 19.99, stock: 42 },
  { sku: "SKU-002", name: "Notebook", price: 4.99, stock: 15 },
  { sku: "SKU-003", name: "Desk Lamp", price: 29.99, stock: 8 },
  { sku: "SKU-004", name: "Wireless Mouse", price: 24.99, stock: 5 }
];


console.log("Initial Inventory:");
inventory.forEach(product => {
  console.log(
    `${product.sku} | ${product.name} | $${product.price} | Stock: ${product.stock}`
  );
});



inventory.push({
  sku: "SKU-005",
  name: "USB-C Cable",
  price: 9.99,
  stock: 30
});

let removed = inventory.pop();
console.log(`Removed product: ${removed.name}`);


inventory.forEach(product => {
  if (product.sku === "SKU-001") {
    product.price = product.price * 0.9;
  }
});


inventory.forEach(product => {
  if (product.sku === "SKU-004") {
    product.stock += 10;
  }
});



let orders = [
  {
    orderId: "ORD-1001",
    items: [
      { sku: "SKU-001", qty: 2 },
      { sku: "SKU-002", qty: 5 }
    ]
  },
  {
    orderId: "ORD-1002",
    items: [
      { sku: "SKU-004", qty: 20 }
    ]
  }
];

function processOrder(order) {
  let total = 0;

  
  for (let item of order.items) {
    let product = inventory.find(p => p.sku === item.sku);

    if (!product) {
      return `Order ${order.orderId} failed: Item not found`;
    }

    if (product.stock < item.qty) {
      return `Order ${order.orderId} failed: Not enough stock for ${product.name}`;
    }
  }

  
  order.items.forEach(item => {
    let product = inventory.find(p => p.sku === item.sku);
    product.stock -= item.qty;
    total += product.price * item.qty;
  });

  return `Order ${order.orderId} processed. Total: $${total.toFixed(2)}`;
}


orders.forEach(order => {
  console.log(processOrder(order));
});



let totalInventoryValue = inventory.reduce(
  (sum, product) => sum + product.price * product.stock,
  0
);
console.log(`Total Inventory Value: $${totalInventoryValue.toFixed(2)}`);

let lowStockItems = inventory.filter(product => product.stock <= 5);
console.log("Low Stock Items:", lowStockItems);

let priceList = inventory.map(
  product => `${product.sku} — $${product.price}`
);
console.log("Price List:", priceList);