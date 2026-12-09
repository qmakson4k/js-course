'use strict';
// 6. price через defineProperty с сеттером и геттер formattedPrice
function Product(name, price) {
    this.name = name;
    let _price = 0;

    Object.defineProperty(this, 'price', {
        enumerable: true,
        get() { return _price; },
        set(value) {
            if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
                throw new RangeError(`Некорректная цена: ${value}`);
            }
            _price = value;
        },
    });

    Object.defineProperty(this, 'formattedPrice', {
        get() { return _price.toFixed(2).replace('.', ',') + ' ₽'; },
    });

    this.price = price;   // проходит через сеттер
}

const mouse = new Product('Мышь', 790);
console.log(mouse.price, mouse.formattedPrice);

mouse.price = 690;
console.log(mouse.price, mouse.formattedPrice);

try {
    mouse.price = -5;
} catch (e) {
    console.log(e.name + ': ' + e.message);
}
console.log('цена осталась:', mouse.price);