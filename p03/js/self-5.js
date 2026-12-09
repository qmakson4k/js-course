'use strict';
// 5. Конструктор Product и наследник PhysicalProduct
function Product(name, price) {
    this.name = name;
    this.price = price;
}
Product.prototype.withDiscount = function (p) {
    return this.price - this.price * p / 100;
};

function PhysicalProduct(name, price, weight) {
    Product.call(this, name, price);
    this.weight = weight;
}
PhysicalProduct.prototype = Object.create(Product.prototype);
PhysicalProduct.prototype.constructor = PhysicalProduct;
PhysicalProduct.prototype.shippingCost = function () {
    return 100 + this.weight * 50;   // 100 ₽ + 50 ₽ за кг
};

const keyboard = new PhysicalProduct('Клавиатура', 1250, 0.8);
console.log(keyboard);
console.log('со скидкой 10%:', keyboard.withDiscount(10));
console.log('доставка:', keyboard.shippingCost());
console.log(keyboard instanceof PhysicalProduct, keyboard instanceof Product);