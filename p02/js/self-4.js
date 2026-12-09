// 4. Корзина на замыкании
function createCart() {
    const list = [];
    return {
        add(item) { list.push(item); },
        remove(name) {
            const index = list.findIndex((it) => it.name === name);
            if (index !== -1) list.splice(index, 1);
        },
        total() {
            let sum = 0;
            for (const it of list) sum += it.price;
            return sum;
        },
        items() { return [...list]; },   // копия, а не сам массив
    };
}

const cart = createCart();
cart.add({ name: 'Клавиатура', price: 1250 });
cart.add({ name: 'Мышь', price: 790 });
cart.add({ name: 'Кабель', price: 300 });
console.log('сумма:', cart.total());

cart.remove('Мышь');
console.log('после remove:', cart.items(), 'сумма:', cart.total());

// проверка: портим копию, корзина не меняется
const copy = cart.items();
copy.push({ name: 'Взлом', price: 1 });
copy.length = 0;
console.log('копия испорчена, в корзине всё ещё:', cart.items().length, 'товара');