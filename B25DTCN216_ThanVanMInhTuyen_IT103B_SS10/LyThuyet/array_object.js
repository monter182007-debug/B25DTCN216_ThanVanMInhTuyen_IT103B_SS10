const products = [
  {
    id: 1,
    productName: "Cam",
    price: 1000000,
  },

  {
    id: 2,
    productName: "Xoai",
    price: 20000000,
  },
];
// JS docs
/**
 * Ham format định dạng tiền tệ
 * @param {*} price Giá tiền cân định dạng
 * @returns Giá tiền cần định dạng
 */
const formatCurrency = (price) => {
  return price.toLocaleString("it-IT", { style: "currency", currency: "VND" });
};
// Doc du kieu
console.info("Danh sach san pham");

products.forEach((product) => {
  console.log(product);
  // Ten san pham: Xoai - Gia: 10000000
  console.log(
    `Ten san pham: ${product.productName} - Gia :${formatCurrency(product.price)}`,
  );
});

// THem du lieu vao mang
// Tao doi tuong moi

const newProduct = {
  id: 2,
  productName: "Dua hau",
  price: 20000000,
};
products.push(newProduct);

console.info("Danh sach san pham sau khi them: ");
products.forEach((product) => {
  console.log(
    `Ten san pham: ${product.productName} - Gia :${formatCurrency(product.price)}`,
  );
});

// Cap nhat du lieu
products[0].price = 123456;
console.info("Danh sach san pham sau khi cap nhap: ");
products.forEach((product) => {
  console.log(
    `Ten san pham: ${product.productName} - Gia :${formatCurrency(product.price)}`,
  );
});

// Xoa du lieu
products.splice(0, 1);
console.info("Danh sach san pham sau khi xoa: ");
products.forEach((product) => {
  console.log(
    `Ten san pham: ${product.productName} - Gia :${formatCurrency(product.price)}`,
  );
});
console.table(products);
