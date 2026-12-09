'use strict';
// 1. Товар как объект
const product = {
    name: 'Клавиатура',
    price: 1250,
    dimensions: { width: 44, height: 3, depth: 13 },
    tags: ['usb', 'rgb'],
    describe() {
        return `${this.name} стоит ${this.price} ₽`;
    },
};

console.log(product.describe());

// метод в переменную: this потерялся
const detached = product.describe;
try {
    console.log(detached());
} catch (e) {
    console.log('ошибка:', e.message);
}
/*
 Почему: при вызове detached() слева от скобок нет объекта и точки,
 поэтому в строгом режиме this === undefined, и this.name вызывает ошибку.
*/

// исправление через bind
const fixed = product.describe.bind(product);
console.log(fixed());