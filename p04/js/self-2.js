// 2. Иерархия и полиморфизм
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    shippingCost() {
        return 0;
    }
}

class PhysicalProduct extends Product {
    constructor(name, price, weightKg) {
        super(name, price);
        this.weightKg = weightKg;
    }
    shippingCost() {
        return 300 + Math.ceil(this.weightKg) * 50;
    }
}

class DigitalProduct extends Product {
    shippingCost() {
        return 0;
    }
}

const products = [
    new PhysicalProduct('Монитор', 15990, 4.2),
    new DigitalProduct('Игра', 2499),
    new PhysicalProduct('Мышь', 790, 0.2),
];

let total = 0;
for (const p of products) {
    total += p.shippingCost();      // без проверок типа
}
console.log('общая доставка:', total);   // 900