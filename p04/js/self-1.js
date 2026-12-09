// 1. Класс Product
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    static fromJSON(obj) {
        const data = typeof obj === 'string' ? JSON.parse(obj) : obj;
        return new Product(data.name, data.price);
    }

    toJSON() {
        return { name: this.name, price: this.price };
    }

    describe() {
        return `${this.name}: ${this.price} ₽`;
    }
}

const keyboard = new Product('Клавиатура', 1250);
const json = JSON.stringify(keyboard);
console.log(json);

const restored = Product.fromJSON(JSON.parse(json));
console.log(restored.describe());

console.log('instanceof:', restored instanceof Product);
console.log('прототип:', Object.getPrototypeOf(restored) === Product.prototype);
console.log('методы в прототипе:', Object.getOwnPropertyNames(Product.prototype));
console.log('метод общий:', keyboard.describe === restored.describe);