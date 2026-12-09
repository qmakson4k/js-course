// 6. Перебираемая корзина и генератор paginate
const cart = {
    items: [
        { name: 'Мышь', price: 790, qty: 2 },
        { name: 'Коврик', price: 350, qty: 1 },
        { name: 'Кабель', price: 200, qty: 3 },
    ],
    *[Symbol.iterator]() {
        for (const item of this.items) {
            yield `${item.name} x${item.qty} = ${item.price * item.qty} ₽`;
        }
    },
};

for (const line of cart) console.log(line);
console.log([...cart]);

function* paginate(items, size) {
    for (let i = 0; i < items.length; i += size) {
        yield items.slice(i, i + size);
    }
}

const pages = paginate(['Мышь', 'Клавиатура', 'Монитор', 'Коврик', 'Кабель'], 2);
console.log('страница 1:', pages.next().value);
console.log('страница 2:', pages.next().value);
console.log('страница 3:', pages.next().value);
console.log('дальше:', pages.next());