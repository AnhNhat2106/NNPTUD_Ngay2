// Constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Getter cho name
Object.defineProperty(Product.prototype, 'getName', {
  value: function() {
    return this.name;
  }
});

// Getter cho price
Object.defineProperty(Product.prototype, 'getPrice', {
  value: function() {
    return this.price;
  }
});

// Tạo 6 sản phẩm
const products = [
  new Product(1, 'Laptop Dell XPS 13', 35000000, 5, 'Electronics', true),
  new Product(2, 'USB-C Cable', 500000, 50, 'Accessories', true),
  new Product(3, 'Wireless Mouse', 2000000, 30, 'Accessories', true),
  new Product(4, 'Monitor LG 27"', 8000000, 0, 'Electronics', false),
  new Product(5, 'Keyboard Mechanical', 3500000, 12, 'Accessories', true),
  new Product(6, 'Phone Case', 800000, 100, 'Accessories', false)
];

console.log('=== BÀI TẬP QUẢN LÝ SẢN PHẨM ===\n');

// Câu 1: Constructor đã được tạo ở trên
console.log('Câu 1: Constructor function Product đã được khởi tạo ✓');

// Câu 2: Khối lượng products - 6 sản phẩm
console.log('\nCâu 2: Khối lượng sản phẩm:', products.length);
console.log('Chi tiết:', products.map(p => p.name).join(', '));

// Câu 3: Tạo getter cho name, price
console.log('\nCâu 3: Getter name, price của mỗi sản phẩm:');
products.forEach(p => {
  console.log(`  - ${p.getName()} | Giá: ${p.getPrice().toLocaleString('vi-VN')} VNĐ`);
});

// Câu 4: Lọc các sản phẩm có hàng (quantity > 0)
const productsInStock = products.filter(p => p.quantity > 0);
console.log('\nCâu 4: Sản phẩm có hàng (quantity > 0):', productsInStock.length);
console.log('Chi tiết:', productsInStock.map(p => `${p.name} (SL: ${p.quantity})`).join(', '));

// Câu 5: Kiểm tra có sản phẩm giá >= 30,000,000
const expensiveProducts = products.filter(p => p.price >= 30000000);
console.log('\nCâu 5: Có sản phẩm giá >= 30,000,000:', expensiveProducts.length > 0 ? 'Có ✓' : 'Không');
if (expensiveProducts.length > 0) {
  console.log('Chi tiết:', expensiveProducts.map(p => `${p.name} - ${p.price.toLocaleString('vi-VN')} VNĐ`).join(', '));
}

// Câu 6: Kiểm tra TẤT CẢ sản phẩm "Accessories" có isAvailable = true
const allAccessoriesAvailable = products
  .filter(p => p.category === 'Accessories')
  .every(p => p.isAvailable === true);
console.log('\nCâu 6: TẤT CẢ sản phẩm "Accessories" đều có isAvailable = true:', allAccessoriesAvailable ? 'Có ✓' : 'Không ✗');
const accessories = products.filter(p => p.category === 'Accessories');
console.log('Chi tiết Accessories:', accessories.map(p => `${p.name} (Sẵn: ${p.isAvailable})`).join(', '));

// Câu 7: Tính giá trị kho (price * quantity)
console.log('\nCâu 7: Giá trị kho hàng:');
products.forEach(p => {
  const stockValue = p.price * p.quantity;
  console.log(`  ${p.name}: ${p.price.toLocaleString('vi-VN')} × ${p.quantity} = ${stockValue.toLocaleString('vi-VN')} VNĐ`);
});
const totalStockValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
console.log(`  📊 Tổng giá trị kho: ${totalStockValue.toLocaleString('vi-VN')} VNĐ`);

// Câu 8: Dùng for...of loop để in ra tên và danh mục
console.log('\nCâu 8: In ra name và category bằng for...of:');
for (const product of products) {
  console.log(`  - ${product.name} - Danh mục: ${product.category}`);
}

// Câu 9: Dùng for...in loop để in ra tên thuộc tính và giá trị
console.log('\nCâu 9: In ra tên thuộc tính và giá trị bằng for...in (sản phẩm đầu tiên):');
for (const key in products[0]) {
  console.log(`  ${key}: ${products[0][key]}`);
}

// Câu 10: Lấy danh sách sản phẩm đang bán (isAvailable=true) và còn hàng (quantity>0)
console.log('\nCâu 10: Danh sách sản phẩm đang bán và còn hàng:');
const availableInStock = products.filter(p => p.isAvailable === true && p.quantity > 0);
const productNames = availableInStock.map(p => p.name);
console.log('Chi tiết:', productNames.join(', '));
console.log('Tổng số:', availableInStock.length, 'sản phẩm');
